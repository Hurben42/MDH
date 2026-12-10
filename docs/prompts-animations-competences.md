# Planches d'animation des compétences (deux compétences signature par héros)

Les poses de `prompts-personnages.md` § 6 animent les gestes communs (repos, préparation, frappe, coup reçu, K.O.), et
les effets au sol du § 7 montrent ce qui touche la zone. Il manque **le héros en train de lancer sa compétence** :
Oka qui grave son verdict, Flink dont la lame boit la vie, Alfred qui tire les fils de sa marionnette. Ce document
choisit **deux compétences par héros** (les plus représentatives, aucune n'ayant d'animation du héros aujourd'hui) et
donne, pour chaque faction, **deux prompts de planche** : une ligne par héros, cinq images par compétence.

## Ce qu'il faut joindre

Une planche de référence par faction, déjà prête dans `docs/references-animations/` : les cinq héros côte à côte,
numérotés et nommés. Chaque prompt dit « héros n° X de la planche jointe ».

| Faction | Référence à joindre |
| --- | --- |
| Scribs | `docs/references-animations/scribs.png` |
| Nalga | `docs/references-animations/nalga.png` |
| Nains | `docs/references-animations/nain.png` |
| Kawap | `docs/references-animations/kawap.png` |
| Gnomes | `docs/references-animations/gnome.png` |
| Elfes | `docs/references-animations/elfe.png` |
| Drakko | `docs/references-animations/drakko.png` |
| Dévian | `docs/references-animations/devian.png` |
| Nécro | `docs/references-animations/necro.png` |
| Hexapoda | `docs/references-animations/hexapoda.png` |

Les planches se refont après un changement d'illustration :
`swift scripts/hero-board.swift <sortie.png> "<titre>" "<image-se.png>|<Nom> — <Rôle>" …` (une entrée par héros).

## Le format d'une planche

- **5 lignes × 5 colonnes**, format **3:2**, résolution maximale. Une ligne = un héros qui lance une compétence ;
  les colonnes sont les cinq temps de l'animation : **1) départ** (presque la pose de repos), **2) préparation**,
  **3) apogée** (le geste et l'effet au plus fort), **4) relâchement**, **5) retour au calme** (quelques traces).
- **Le héros garde sa vue de la référence** (trois quarts, tourné vers le bas à droite) et sa taille d'une image à
  l'autre ; chaque ligne a sa propre échelle.
- **L'effet de la compétence est dessiné**, contrairement aux poses du § 6 : c'est ce qui rend l'animation lisible. Il
  reste **collé au héros** (arme, mains, corps, sol sous ses pieds) et ne déborde pas dans les cases voisines : ce qui
  part au loin (projectile, onde sur la zone) est joué par le jeu avec les effets au sol du § 7.
- Mêmes règles d'effets que le § 7 : aplats facettés, **ni flou, ni halo, ni transparence**, et **ni rose ni violet
  dans les effets** (ils seraient effacés avec le fond magenta). Les couleurs violettes qui font partie d'un héros
  (cape d'Alfred, robes de Philipp, ailes de Shinzu) restent : le détourage ne retire que le fond relié au bord.

Le prompt = **le bloc de la planche** suivi du **bloc commun**, collés l'un sous l'autre sans rien modifier.

## Les compétences choisies

| Héros | Planche A | Planche B |
| --- | --- | --- |
| Sukel | Chemin de croix | Tempête de l'ombre |
| Kujom | Vol plané | Oeil du faucon |
| Koav | Nid de vipères | Eclaboussure |
| Blac | Biffure | Point final |
| Oka | Verdict gravé | Vol silencieux |
| Aata | Saccageur | Hurlements anciens |
| Hunapo | Saut brutal | Bain de sang |
| Marama | Tapi dans l'ombre | Griffes acérées |
| Kraama | Danse des abysses | Bombe d'encre |
| Vanatü | Donnant donnant | Lame de fond |
| Faria | Oracle de l'Ours | Traquenard |
| Baldur | Pétarade | Combustion |
| Thorak | Cri barbare | Frisson |
| Frym | Souffle du balrog | Cornes du balrog |
| Merlo | Tournée générale | Grand cru |
| Gramdah | Colère des dieux | Vent violent |
| Kaliana | Planté totémique | Rayon brûlant |
| Bawal | Court-jus | Charge électrique |
| Krimah | Posture guerrière | Brise-armure |
| Séí | Ensevelissement | Tempête de sable |
| Muryn | Pluie explosive | Déluge |
| Berim | Grappin | Tremblements |
| Duna | Droit dans les yeux | Casse genoux |
| Brumin | Salve rotative | Ancrage |
| Groum | Flaque gluante | Bottes à ressort |
| Malfuri | Métamorphose | Enraciner |
| Nerdaël | Eau de source | Reflet lunaire |
| Galmir | Tir multiple | Flèche mortelle |
| Wyrn | Dédoublement | Essaim de papillons |
| Elowen | Lâcher le loup | Appel de la meute |
| Trakna | Souffle aveuglant | Feu de joie |
| Jikh | Bombardement | Cri intimidant |
| Brakkar | Enfumage | Piège de feu |
| Kalha | Éruption | Coup de massue |
| Flink | Lame ensorcelée | Tourbillon de colère |
| Hönur | Porte étendard | Hurlement barbare |
| Virgil | Bond dévastateur | Balafre |
| Frigg | Chant envoutant | Mauvais présage |
| Ulf | L'heure du gel | Uppercut givré |
| Stig | Fauchaison | Mort blanche |
| Alfred | Marionnette | Pluie nécrotique |
| Herni | Ventre spectral | Croc de chaîne |
| Slam | Tourbillon rouillé | Exécution |
| Philipp | Clouage d'âme | Essaim d'aiguillons |
| Oktav | Fosse | Mise en terre |
| Akito | Yorikiri | Rempart |
| Shinzu | Sasumata | Vol stationnaire |
| Jindo | Moulinet | Plein cœur |
| Wagu | Nodachi | Fumigène |
| Sono | Danse de la lune | Poussière dorée |

Pourquoi celles-là : la planche A prend le **geste le plus spectaculaire** du héros (son arme ou son pouvoir propre :
le verdict gravé à la plume d'Oka, la marionnette d'Alfred, le canon rotatif de Brumin), la planche B une compétence
**qui raconte son caractère** (le vin de Merlo, la montre d'Ulf, le loup d'Elowen, la forme d'ours de Malfuri). Les
compétences purement chiffrées (+1 MOUV, +1 DMG sans geste particulier) sont laissées aux effets génériques.

## Bloc commun (à coller sous chaque bloc de planche)

```text
Rules for the whole sheet. Within a row it must be exactly the same character in all five frames: same face, same
body proportions, same outfit, same colors, same weapon and accessories as its reference on the attached board,
nothing added, nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D
vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard
straight edges, no gradients, no texture, soft light from the upper left.

The skill effects ARE drawn in this sheet, in the same faceted style: every flame, spark, wave, smoke puff, rune or
spirit is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no
transparency, no gradient. The effects stay attached to the character (weapon, hands, body, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects; the purple
parts that belong to a character's own outfit stay as in the reference.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, not a
wide banner. Each row is one character casting one skill; the five columns are the five moments of the same animation,
from left to right: 1) start, almost the idle pose of the reference, 2) wind-up, 3) peak, the gesture and the effect
at full strength, 4) release, the effect dying down, 5) back to calm, only small traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell, not a weapon, a wing, a tail, a spark or a puff of smoke. Within a row, the five frames
are drawn at exactly the same scale and rest on the same invisible horizontal ground line, the character's feet (or
tail, or base) at the same height in all five; a character who leaps comes back down to that line in frame 5. Each
row has its own scale: size each character so that its standing frames fill most of the height of its row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

---

## Scribs

### Scribs — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are small, bony creatures with grey-green skin, black ink markings and carved bone bird-skull masks; they
stay scrawny in every frame, never muscular.

ROW 1, Sukel (character 1, white feather war-bonnet, staff topped with a black quill, open scroll), skill "Way of the
cross": he writes a burning path of glyphs around himself and speeds up.
1) Idle pose of the reference, the staff planted, the scroll held up; three small yellow-green glyphs hover above it.
2) He sweeps the quill of the staff across the open scroll; a ribbon of yellow-green glyphs with small orange flames
   unrolls from the scroll and starts to coil around his legs.
3) Peak: one long stride toward the bottom-right, the staff thrust forward; the burning glyph ribbon spirals around
   his whole body from feet to bonnet, small orange flames along its edge.
4) Still striding, the ribbon loosening into separate burning glyphs trailing behind him at waist height.
5) Back in his idle stance, two small glyphs fading at his feet.

ROW 2, Kujom (character 2, brown feather mane, bow, white eagle on a gloved fist), skill "Gliding strike": his eagle
dives on a distant target.
1) Idle pose of the reference, the eagle perched on the gloved fist.
2) He swings the gloved arm back, the eagle crouching and opening its wings.
3) Peak: the gloved arm fully thrust toward the bottom-right, the eagle just leaving the fist, wings spread wide,
   talons forward, two white feathers whirling off.
4) The empty glove still stretched out; the eagle, smaller, flying away toward the upper-right corner of the cell.
5) The eagle back on the fist, folding its wings; one white feather drifting down.

ROW 3, Koav (character 3, black jagged feathers, snake coiled on his forearm, two green vials), skill "Viper nest": he
calls a swarm of vipers out of the ground.
1) Idle crouch of the reference.
2) He slams both clawed hands flat on the ground; three small black snake heads poke out of the ground around his
   hands.
3) Peak: crouched low, his snake rearing on his arm; five black vipers with acid green eyes and open fangs coil up
   from the ground all around him, a few green poison drops flying from their fangs.
4) The vipers sinking back into the ground, only their tails and two heads still visible.
5) Idle crouch, two small green drops on the ground.

ROW 4, Blac (character 4, black feathers, a huge bundle of rolled scrolls on his back, open book and black quill),
skill "Strike-through": he crosses out an enemy's name in his book.
1) Idle pose of the reference, reading the open book, the quill raised.
2) He lifts the quill high above the book, beak open, glaring toward the bottom-right.
3) Peak: he slashes the quill across the page; a thick black ink stroke flies out of the book as a long jagged
   horizontal slash in front of him, black ink drops scattering.
4) The ink slash breaking into black shards falling toward the ground.
5) Idle pose, the book closed on one claw, one black drop under the quill.

ROW 5, Oka (character 5, pale owl mask, cloak of long cream feathers, slender sword), skill "Engraved verdict": the
oracle engraves her judgement into the blade before a decisive strike.
1) Idle pose of the reference, one finger raised.
2) The raised finger traces a pale amber rune in the air; the same amber runes light up one by one along the blade
   of the sword.
3) Peak: a huge lunge toward the bottom-right, the sword thrust forward fully covered in carved amber runes, the
   feather cloak spread wide like owl wings behind her, a few cream feathers flying.
4) The blade lowered, the runes cracking into small amber shards falling from it, the cloak settling.
5) Idle pose, two cream feathers drifting to the ground.
```

### Scribs — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are small, bony creatures with grey-green skin, black ink markings and carved bone bird-skull masks; they
stay scrawny in every frame, never muscular.

ROW 1, Sukel (character 1), skill "Shadow storm": he tears a storm of shadow out of his scroll.
1) Idle pose of the reference.
2) He holds the open scroll high above his head with both hands, the staff tucked under his arm; dark midnight blue
   faceted smoke starts to pour out of the scroll.
3) Peak: the scroll aimed toward the bottom-right, a thick swirling cone of midnight blue and black faceted shadow
   bursting out of it, the feather bonnet blown backward.
4) The shadow thinning into a few dark blue shreds curling around the scroll.
5) Idle pose, one small dark blue wisp at his feet.

ROW 2, Kujom (character 2), skill "Falcon eye": he sharpens his sight before a shot.
1) Idle pose of the reference.
2) The eagle hops onto his shoulder; he raises the bow, one hand shading the eye of his mask.
3) Peak: bow drawn toward the bottom-right, arrow nocked; the eye of his mask and the eye of the eagle both shine
   with a big golden star-shaped glint, three thin golden lines pointing from his mask along the arrow.
4) The bow still drawn, the golden glints shrinking to small sparks.
5) Idle pose, the eagle back on the gloved fist.

ROW 3, Koav (character 3), skill "Splash": he throws a jar of sticky paint.
1) Idle crouch of the reference.
2) Twisted back, a fat clay jar overflowing with thick ochre and teal paint in his clawed hand pulled behind his head.
3) Peak: the throwing arm whipped forward toward the bottom-right, a thick splash of ochre and teal paint flying out
   of the open hand in a fan of drops; the jar is gone.
4) Follow-through, a few paint drops falling near his hand.
5) Idle crouch, two paint drops on his claws.

ROW 4, Blac (character 4), skill "Full stop": he ends an enemy with a single dot of ink.
1) Idle pose of the reference.
2) He raises the black quill straight up like a dagger, the open book held out; a heavy drop of black ink swells at
   the tip of the quill.
3) Peak: he stabs the quill down onto the page; a big round black ink dot bursts above the book in a ring of jagged
   black splashes and two black crow feathers.
4) The splashes falling, the book slowly closing.
5) Idle pose, the book closed, a last black drop dripping from the quill.

ROW 5, Oka (character 5), skill "Silent flight": she takes off like an owl and lands far away.
1) Idle pose of the reference.
2) Deep crouch, the feather cloak opening wide like two owl wings.
3) Peak: she leaps up off the ground, the cloak fully spread as owl wings, the sword held back along her body, a ring
   of cream feathers bursting under her feet.
4) She lands again on the ground line, wings folding, knees bent, cream feathers drifting around her.
5) Idle pose, two feathers on the ground.
```

## Nalga

### Nalga — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are sea creatures who move on their fish or serpent tail, never on legs.

ROW 1, Aata (character 1, old giant merman, green seaweed beard, iron crown with streaming white sea foam, trident),
skill "Ravager": he smashes the ground and makes it quake.
1) Idle pose of the reference.
2) He lifts the trident high above his head with both hands, his massive body rising on his tail.
3) Peak: the trident rammed point first into the ground in front of him; the ground under him bursts into jagged
   grey-brown rock slabs thrust up, chunks of stone and white foam splashes flying.
4) The slabs falling back, the trident still planted.
5) Idle pose, a few cracks and pebbles at his tail.

ROW 2, Hunapo (character 2, hammerhead shark-man, iron pauldrons, long trident), skill "Brutal leap": a huge jump that
lands trident first.
1) Idle lunging stance of the reference.
2) Coiled low on his tail, the trident pulled back.
3) Peak: high in the air above the ground line, body arched, the trident held overhead with both hands, the tail
   whipping behind him.
4) Landing on the ground line with the trident stabbed into the ground, a ring of rocks and dust bursting around it.
5) Standing back up, the trident pulled out, small pebbles around him.

ROW 3, Marama (character 3, naga woman, black dreadlocks with gold rings, two pale coral blades), skill "Hiding in the
shadows": she melts into shadow and becomes invisible.
1) Idle pose of the reference.
2) She crosses the two coral blades in front of her face; midnight blue faceted shadow starts to rise from her tail.
3) Peak: half of her body dissolved into a swirl of midnight blue and black faceted smoke, only her face, her yellow
   eyes and the blades still clear.
4) Only her yellow eyes and the tips of the blades visible inside a column of dark blue smoke.
5) Almost nothing: a small dark blue wisp coiled on the ground and two tiny yellow eye glints above it.

ROW 4, Kraama (character 4, red lizard-eel with a crest fin, shell pauldron, spiked bombs on the belt, two big curved
bone blades), skill "Dance of the abyss": he vanishes in ink and strikes again and again.
1) Idle pose of the reference.
2) He spins on his tail, both blades spread; a whirl of dark teal ink surrounds him.
3) Peak: three overlapping afterimages of him in dark teal ink slashing in three directions at once, the real Kraama
   in the middle, his blades crossed in front of him.
4) The afterimages breaking into ink splashes, Kraama alone again, blades lowered.
5) Idle pose, small ink drops on the ground.

ROW 5, Vanatü (character 5, hulking reef colossus covered in barnacles, coral antlers, seaweed hair, shark tail), skill
"Give and take": he pounds the ground with both fists, hurting enemies and healing allies.
1) Idle pose of the reference, knuckles on the ground.
2) Both huge fists raised high above his head, his back arched.
3) Peak: both fists slammed into the ground in front of him; a ring of seawater and stone splashes bursts all around
   him, teal-green healing bubbles rising on one side and grey rock chunks on the other.
4) The water and stone falling back, a few bubbles still rising.
5) Idle pose, a small puddle around his fists.
```

### Nalga — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are sea creatures who move on their fish or serpent tail, never on legs.

ROW 1, Aata (character 1), skill "Ancient howls": he roars and his reef armor grows back.
1) Idle pose of the reference.
2) Head thrown back, fists clenched, the sea foam of his crown surging higher.
3) Peak: roaring toward the bottom-right, chest out, the crown foam shooting up like a white geyser; new pale coral and
   barnacle plates growing over his shoulders and forearms.
4) The foam falling back, the new coral plates in place.
5) Idle pose with the extra coral plates, a few foam drops around his crown.

ROW 2, Hunapo (character 2), skill "Blood bath": he spins into a frenzy, cutting everything around him.
1) Idle lunging stance of the reference.
2) The trident swung back along his body, the tail coiled.
3) Peak: he spins on himself, the trident sweeping a full circle at waist height, a ring of dark red faceted blood
   drops thrown outward.
4) End of the spin, the trident held low, a few red drops falling.
5) Hunched and panting, planted on his tail, the trident resting on the ground.

ROW 3, Marama (character 3), skill "Sharpened claws": her coral blades grow sharper.
1) Idle pose of the reference.
2) She scrapes one coral blade along the other, sparks of pale coral flying.
3) Peak: both blades raised in an X above her head, each one twice longer with new jagged coral spikes grown along
   the edge.
4) She lowers the longer blades into a ready stance.
5) Idle pose holding the longer jagged blades.

ROW 4, Kraama (character 4), skill "Ink bomb": he throws a spiked ink bomb.
1) Idle pose of the reference.
2) He pulls a black spiked bomb off his belt, a dark teal ink drop leaking from it, arm cocked behind his head.
3) Peak: the throwing arm fully extended toward the bottom-right, the hand open and empty: the bomb has just left and
   is not drawn; a short spray of dark teal ink drops follows the hand.
4) Follow-through, ink drops falling.
5) Idle pose, one bomb missing from his belt.

ROW 5, Vanatü (character 5), skill "Undertow": he raises a wave around him.
1) Idle pose of the reference.
2) Both arms sweeping low across the ground; seawater rising around his tail.
3) Peak: arms flung wide open; a curling teal and white faceted wave encircles him at chest height, foam crests on top.
4) The wave crashing down and spreading flat on the ground around him.
5) Idle pose, a shallow puddle and two shells at his tail.
```

## Nains

### Nains — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are stout, broad dwarves; they keep their short, heavy proportions in every frame.

ROW 1, Faria (character 1, dwarf woman under a brown bear pelt, ivory armor, square stone warhammer with a teal rune,
golden scepter), skill "Oracle of the Bear": she takes the shape of the bear and moves unseen.
1) Idle pose of the reference.
2) She pulls the bear head of her pelt down over her face, crouching.
3) Peak: hunched on all fours under the pelt, she looks like a big brown bear; the bear head snarls, the teal rune of
   the hammer glowing at her side.
4) Still under the pelt, rising halfway.
5) Idle pose, the bear head back on her shoulder.

ROW 2, Baldur (character 2, round iron helmet with goggles, braided brown beard, big brass hand cannon, black bombs),
skill "Firecracker": his cannon fires an explosive shell.
1) Idle pose of the reference, the cannon held at the hip.
2) He braces his feet, the cannon raised to the shoulder and aimed toward the bottom-right.
3) Peak: a big orange and yellow faceted muzzle blast bursting out of the cannon, the recoil pushing him back on one
   heel, his beard blown sideways.
4) Thick grey smoke puffs rolling out of the muzzle.
5) Idle pose, a thin grey smoke wisp from the muzzle.

ROW 3, Thorak (character 3, bare tattooed chest, huge orange braided beard, giant cleaver axe on the shoulder), skill
"Barbarian cry": a war cry that drives enemies back.
1) Idle pose of the reference.
2) He fills his chest, head lowered, fists clenched, the axe still on his shoulder.
3) Peak: roaring toward the bottom-right, mouth wide open, beard braids flying back, a cone of cream-white and pale
   sand faceted shockwave shards blasting out of his mouth.
4) The shockwave shards breaking up, his mouth closing.
5) Idle pose, a little dust at his feet.

ROW 4, Frym (character 4, grey-skinned dwarf with two huge flaming bull horns, double axe with orange runes, red eye
medallion), skill "Balrog's breath": his horns spit fire.
1) Idle pose of the reference.
2) He lowers his head like a bull, the horns pointing forward, flames on the horns growing taller.
3) Peak: two thick jets of orange and yellow faceted fire shooting from the tips of the horns toward the bottom-right.
4) The jets shrinking into short flames and embers.
5) Idle pose, small flames back on the horn tips.

ROW 5, Merlo (character 5, bald dwarf with a teal braided beard, wine barrels on his back, iron hook hand), skill
"Round on the house": he pours wine for his allies.
1) Idle pose of the reference.
2) He swings the big barrel off his shoulder and tips it forward, the brass tap turned open.
3) Peak: a thick arc of dark red wine pouring from the tap, splashing into three wooden tankards that float in a
   circle around him, foam overflowing.
4) The barrel back up, the tankards full, a few red drops falling.
5) Idle pose, the barrel on his shoulder, one drop under the tap.
```

### Nains — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are stout, broad dwarves; they keep their short, heavy proportions in every frame.

ROW 1, Faria (character 1), skill "Ambush": she plants a poisoned trap.
1) Idle pose of the reference.
2) She raises the stone warhammer high, a handful of iron caltrops in the other fist.
3) Peak: she slams the hammer down; iron caltrops scatter on the ground around her, acid green poison dripping from
   their spikes.
4) The hammer resting on the ground, green drops still falling.
5) Idle pose, a few iron caltrops at her feet.

ROW 2, Baldur (character 2), skill "Combustion": he loads a fire shell.
1) Idle pose of the reference.
2) He pulls a black bomb with a lit sparking fuse off his bandolier.
3) Peak: he rams the bomb into the muzzle of the cannon; the teal runes of the barrel flare orange, flames licking
   out of the muzzle.
4) He shoulders the loaded cannon, small flames at the muzzle.
5) Idle pose, a few embers at the muzzle.

ROW 3, Thorak (character 3), skill "Shiver": he rallies his allies.
1) Idle pose of the reference.
2) He swings the giant axe off his shoulder.
3) Peak: the axe raised high above his head with one hand, the other fist on his chest, mouth open in a shout; golden
   faceted sparks bursting from the blade.
4) The axe lowered, a few golden sparks falling.
5) Idle pose, the axe back on his shoulder.

ROW 4, Frym (character 4), skill "Balrog's horns": he charges horns first.
1) Idle pose of the reference.
2) Head down, one foot scraping the ground like a bull.
3) Peak: lunging forward toward the bottom-right, horns first and blazing, the double axe swung behind him, a trail of
   flames along the horns.
4) Planted after the charge, the axe swung through in front of him.
5) Idle pose, small flames on the horn tips.

ROW 5, Merlo (character 5), skill "Grand cru": he drains a bleeding enemy to refill his cup.
1) Idle pose of the reference.
2) He raises the iron hook, a small glass bottle in the other hand.
3) Peak: the hook thrust forward toward the bottom-right with a stream of dark red wine-blood flowing from the hook
   into the open bottle.
4) He drinks from the bottle, head tilted back.
5) Idle pose, the bottle full on his belt, a red drop on his beard.
```

## Kawap

### Kawap — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are sandy yellow reptiles with turquoise markings; their tails stay coiled close to the body so they never
touch the next cell.

ROW 1, Gramdah (character 1, hunched old cobra witch, bundle of skulls and horns on her back, crooked staff with brass
bells), skill "Wrath of the gods": she calls lightning down.
1) Idle pose of the reference.
2) She lifts the staff above her head with both hands, the bells swinging.
3) Peak: a thick white and cyan faceted lightning bolt strikes the top of her staff from above, branches crawling down
   the staff, sparks around the bells.
4) Small cyan arcs left on the staff and the bells.
5) Idle pose, one tiny spark on a bell.

ROW 2, Kaliana (character 2, slender cobra shaman, feather shoulder pads, turquoise gems, long purple skirt), skill
"Totem planting": she plants a carved totem.
1) Idle pose of the reference.
2) A small carved wooden totem pole with a turquoise gem appears in her raised hand.
3) Peak: she drives the totem into the ground beside her; it grows to her waist, its gem shining with a turquoise
   star-shaped glint, a ring of turquoise sparks bursting at its base.
4) The totem standing beside her, the sparks falling.
5) Idle pose next to the planted totem.

ROW 3, Bawal (character 3, wiry lizard with turquoise fins, crouched, two round steel chakram blades), skill "Short
circuit": he dashes wrapped in lightning.
1) Idle crouch of the reference, sparks on the chakrams.
2) Coiled very low, both chakrams crackling with white and cyan lightning arcs.
3) Peak: dashing forward toward the bottom-right, body almost horizontal, both chakrams thrust forward, a trail of
   jagged cyan lightning behind him.
4) Skidding to a stop, small arcs on the chakrams.
5) Idle crouch.

ROW 4, Krimah (character 4, tall lizard warrior with a skull headdress and red feathers, serrated greatsword), skill
"Warrior stance": he plants his sword and becomes a wall.
1) Idle pose of the reference.
2) He lifts the serrated greatsword with both hands.
3) Peak: the greatsword plunged point first into the ground in front of him, both hands on the pommel, feet wide; a
   faceted shell of turquoise armor plates grows over his shoulders and chest.
4) Holding the stance, the turquoise plates in place.
5) Same stance, steady, the plates still there.

ROW 5, Séí (character 5, golem of sand with a horned mask and turquoise gem bracers, sand swirl for legs), skill
"Burial": he brings both fists down.
1) Idle pose of the reference.
2) Both enormous fists joined high above his head, sand pouring off his arms.
3) Peak: both fists slammed down on the ground in front of him, a burst of sand and rock chunks thrown up around them.
4) A heap of sand piling around his fists.
5) Idle pose, a small sand heap in front of him.
```

### Kawap — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are sandy yellow reptiles with turquoise markings; their tails stay coiled close to the body so they never
touch the next cell.

ROW 1, Gramdah (character 1), skill "Violent wind": a whirlwind carries her.
1) Idle pose of the reference.
2) She spins the staff over her head, cyan wind ribbons starting around her feet.
3) Peak: a whirlwind of pale cyan faceted wind ribbons and dust spirals around her whole body, her rags flying.
4) The whirlwind unwinding into two ribbons.
5) Idle pose, one small ribbon at her feet.

ROW 2, Kaliana (character 2), skill "Burning ray": an aura of fire around her.
1) Idle pose of the reference, turquoise flame wisp above her hand.
2) Both hands raised, turquoise and orange flames starting at her feet.
3) Peak: a ring of tall orange and turquoise faceted flames burning around her on the ground, her hood flared.
4) The flames lower, flickering.
5) Idle pose, embers around her feet.

ROW 3, Bawal (character 3), skill "Electric charge": he charges his blades.
1) Idle crouch of the reference.
2) He clashes the two chakrams together above his head.
3) Peak: a burst of white and cyan lightning arcs between the two chakrams, his fins standing straight up.
4) Arms lowered, small arcs crawling on the chakrams.
5) Idle crouch, chakrams crackling slightly.

ROW 4, Krimah (character 4), skill "Armor breaker": a smashing blow that strips armor.
1) Idle pose of the reference.
2) The serrated greatsword raised high over his shoulder with both hands.
3) Peak: the greatsword smashed down in front of him toward the bottom-right, iron armor plate fragments and sparks
   exploding at the blade.
4) The blade resting on the ground, iron shards falling.
5) Idle pose.

ROW 5, Séí (character 5), skill "Sandstorm": he blows a storm of sand around him.
1) Idle pose of the reference.
2) Arms spread wide, his sand legs starting to spin.
3) Peak: a thick ring of swirling ochre sand and small stones turning around his body, his mask eyes shining
   turquoise.
4) The ring of sand breaking into drifting sand streams.
5) Idle pose, a little sand settling.
```

## Gnomes

### Gnomes — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are small gnome engineers with long noses and brass and gunmetal gear; they keep their small size in every
frame.

ROW 1, Muryn (character 1, purple hat with a brass gear, white beard, blue monocle, heavy rifle-launcher with a blue
muzzle), skill "Explosive rain": he fires a volley of shells into the sky.
1) Idle pose of the reference.
2) He props the launcher on his shoulder and tilts it up toward the sky, legs braced.
3) Peak: a big blue and orange muzzle blast from the launcher pointing up-right, three round shells with orange fuses
   just leaving the muzzle, the recoil pushing him down on his knees.
4) Grey smoke rolling from the muzzle.
5) Idle pose, a thin smoke wisp.

ROW 2, Berim (character 2, taller half-gnome, iron helm, wooden shield carved like a stag head, chain with a grappling
hook), skill "Grapple": he throws his hook and pulls.
1) Idle pose of the reference.
2) He whirls the chain hook above his head, the shield held in front.
3) Peak: the hook thrown toward the bottom-right, the chain stretched out straight from his fist across the cell.
4) He hauls the chain back with both hands, leaning backward.
5) Idle pose, the chain coiled in his hand.

ROW 3, Duna (character 3, old gnome with a very long white beard, tall bent hat with brass goggles and a telescope
lens, steel staff with a mechanical claw and a blue crystal), skill "Straight in the eye": his glare freezes an enemy.
1) Idle pose of the reference.
2) He pulls the brass goggles down over his eyes and leans forward, squinting.
3) Peak: two straight blue beams shoot from the goggle lenses toward the bottom-right, the blue crystal of the staff
   flaring with a star-shaped glint, the mechanical claw snapping shut.
4) The beams shortening, the claw slowly reopening.
5) Idle pose, the goggles pushed back up on the hat.

ROW 4, Brumin (character 4, tiny gnome inside a huge armored mech with a rotary gatling gun arm and a big steel fist),
skill "Rotary salvo": his gatling gun sprays bullets.
1) Idle pose of the reference.
2) The six barrels of the gatling start spinning (curved speed marks on the barrels), steam puffing from the chimneys.
3) Peak: the gatling aimed toward the bottom-right, a wide flickering orange and yellow muzzle flash at the barrels,
   brass shell casings flying out of the side of the mech.
4) The barrels slowing, grey smoke from the muzzle, casings falling to the ground.
5) Idle pose, a few brass casings on the ground.

ROW 5, Groum (character 5, wild white hair, goggles, a big tank of green slime on his back, a slime sprayer gun), skill
"Sticky puddle": he sprays green glue.
1) Idle pose of the reference.
2) He pumps the tank, green bubbles rising in it.
3) Peak: a thick jet of bright lime-green slime shooting from the funnel of the sprayer toward the bottom-right,
   blobs flying off it.
4) The jet dying into dripping blobs.
5) Idle pose, a green drop hanging from the funnel.
```

### Gnomes — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are small gnome engineers with long noses and brass and gunmetal gear; they keep their small size in every
frame.

ROW 1, Muryn (character 1), skill "Deluge": he loads serrated shells.
1) Idle pose of the reference.
2) He opens the breech of the launcher.
3) Peak: he slams a glowing orange shell covered with steel spikes into the breech, the blue crystal on his chest
   flaring, sparks jumping from the breech.
4) He snaps the launcher shut and shoulders it.
5) Idle pose.

ROW 2, Berim (character 2), skill "Tremors": he slams his shield into the ground.
1) Idle pose of the reference.
2) He lifts the stag shield high with both arms.
3) Peak: the shield slammed edge first into the ground in front of him, the stag eyes glowing orange, cracks and rock
   chunks bursting from the ground around it.
4) Crouched behind the planted shield, dust settling.
5) Idle pose.

ROW 3, Duna (character 3), skill "Knee breaker": he charges and strikes the legs.
1) Idle pose of the reference.
2) He grips the staff with both hands like a club, leaning forward.
3) Peak: a fast low sweep toward the bottom-right, the mechanical claw of the staff swinging at knee height, a curved
   steel-grey slash arc behind it.
4) Follow-through, the staff low in front of him.
5) Idle pose, leaning on the staff.

ROW 4, Brumin (character 4), skill "Anchoring": his mech anchors itself to the ground.
1) Idle pose of the reference.
2) Steel spikes slide out of the mech's feet, steam venting from the chimneys.
3) Peak: the mech crouched low, the spikes driven deep into the ground with cracks around them, the steel fist raised
   as a guard, gears on the shoulders turning.
4) Holding the crouch, steam puffing.
5) Same anchored stance, steady.

ROW 5, Groum (character 5), skill "Spring boots": he bounces away.
1) Idle pose of the reference.
2) Squatting down, the springs of his boots compressed.
3) Peak: launched high in the air, the springs fully stretched under his boots, arms and hair flying, a puff of dust
   below.
4) Landing, the springs squashed again.
5) Idle pose, the springs wobbling.
```

## Elfes

### Elfes — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are forest beings made of fur, leaves, bark and vines.

ROW 1, Malfuri (character 1, huge bear druid, cream fur with moss and leaves, bear skull face, green crystal claws),
skill "Metamorphosis": he becomes a raging bear.
1) Idle pose of the reference.
2) He hunches forward, leaves and moss falling from his shoulders.
3) Peak: dropped on all fours, a bigger, wilder bear, fur bristling, claws dug into the ground, roaring with his mouth
   wide open, green crystal shards growing on his back.
4) Rising onto his hind legs, still bristling.
5) Idle pose, slightly larger crystal claws.

ROW 2, Nerdaël (character 2, slender plant woman with red leaf hair, leaf cloak, staff with a water drop), skill
"Spring water": she frees an ally with pure water.
1) Idle pose of the reference.
2) She lifts the staff; the water drop at its top swells.
3) Peak: the staff pointed toward the bottom-right, a curling stream of clear blue faceted water spiraling out of the
   drop, small blue droplets around it.
4) The stream falling as a short splash.
5) Idle pose, a few drops at her feet.

ROW 3, Galmir (character 3, deer centaur archer with antlers and a long bow), skill "Multishot": a volley of arrows
into the sky.
1) Idle pose of the reference.
2) He rears on his hind legs, three arrows nocked at once, the bow aimed up.
3) Peak: the three arrows just released upward, the bowstring straight; the arrows are not drawn; he rears high.
4) Front hooves coming down.
5) Idle pose, a new arrow in his hand.

ROW 4, Wyrn (character 4, round leafy moth creature, green hood with glowing green eyes, wings with eye patterns),
skill "Split self": a double of Wyrn appears beside him.
1) Idle pose of the reference.
2) He spreads his moth wings wide; green leaves start whirling around him.
3) Peak: a whirlwind of green and red leaves hides him almost entirely, two pairs of glowing green eyes visible
   inside it.
4) The leaves falling; two identical Wyrns standing side by side, the second one slightly behind on the left.
5) The two Wyrns, idle, side by side within the same cell.

ROW 5, Elowen (character 5, hooded hunter in leaves, antlers, crossbow, a white wolf beside her), skill "Release the
wolf": her wolf leaps at a target.
1) Idle pose of the reference, the wolf at her side.
2) She points the crossbow forward; the wolf crouches, fur bristling.
3) Peak: the wolf leaping forward toward the bottom-right, jaws wide open, front paws out, its body in the air.
4) The wolf landing just in front of her.
5) Idle pose, the wolf back at her side.
```

### Elfes — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are forest beings made of fur, leaves, bark and vines.

ROW 1, Malfuri (character 1), skill "Rooting": he binds an enemy with roots.
1) Idle pose of the reference.
2) He raises one crystal claw high.
3) Peak: he drives the claw into the ground; thick brown roots with small green leaves burst out of the ground in
   front of him, twisting upward.
4) The roots sinking back.
5) Idle pose, small roots at his feet.

ROW 2, Nerdaël (character 2), skill "Moon reflection": the moon blesses her.
1) Idle pose of the reference.
2) She lifts the staff high; a thin pale silver crescent appears above it.
3) Peak: a big silver-white faceted crescent moon floating above her staff, silver light shards falling around her,
   her leaf hair lifted.
4) The crescent shrinking.
5) Idle pose, a tiny crescent on top of the staff.

ROW 3, Galmir (character 3), skill "Deadly arrow": a poisoned shot.
1) Idle pose of the reference.
2) He dips the arrowhead into a small green vial at his belt; the tip turns acid green.
3) Peak: bow fully drawn toward the bottom-right, the arrowhead dripping acid green poison.
4) The arrow just released, not drawn; green drops falling from the bow.
5) Idle pose.

ROW 4, Wyrn (character 4), skill "Butterfly swarm": a cloud of butterflies attacks.
1) Idle pose of the reference.
2) He opens his wings; small butterflies with green eye patterns start fluttering out of them.
3) Peak: a swarm of green and orange faceted butterflies bursting all around him.
4) The butterflies returning into his wings.
5) Idle pose, two butterflies on his hood.

ROW 5, Elowen (character 5), skill "Call of the pack": her wolf howls for the pack.
1) Idle pose of the reference, the wolf at her side.
2) The wolf sits and raises its head; she raises one hand.
3) Peak: the wolf howling to the sky, head thrown back; a ring of pale green faceted spirit-wolf heads rises around
   them.
4) The spirit heads fading upward.
5) Idle pose.
```

## Drakko

### Drakko — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are winged dragonkin; their wings stay close to their bodies unless the frame says otherwise, so that they
never touch the next cell.

ROW 1, Trakna (character 1, dragon woman with flaming yellow hair, ram horns, burning wings, red dress), skill
"Blinding breath": she breathes fire.
1) Idle pose of the reference.
2) She leans back, chest swelling, fire glowing in her open mouth.
3) Peak: a wide cone of yellow and orange faceted fire blasting from her mouth toward the bottom-right.
4) The cone shrinking into smoke and embers.
5) Idle pose, a small flame at her lips.

ROW 2, Jikh (character 2, lean dragon woman with charcoal head, green tattered skirt, harness of bombs), skill
"Bombing": she throws bombs one after the other.
1) Idle pose of the reference, leaping.
2) Twisted back in mid-air, a bomb with a sparking fuse in each hand.
3) Peak: both arms flung forward toward the bottom-right, the hands open and empty, two bombs just leaving and not
   drawn; sparks trailing from her hands.
4) She grabs a third bomb from her harness.
5) Landing back on the ground line in her idle pose.

ROW 3, Brakkar (character 3, hulking dragon with a skull helm, purple coat, curved bone cleaver, smoke on the
shoulders), skill "Smoke screen": he vents thick smoke.
1) Idle pose of the reference.
2) He spreads his wings and hunches, smoke pouring from his shoulders.
3) Peak: thick dark grey faceted smoke puffs billowing from his shoulders and his maw, rolling around his body, his
   yellow eyes shining through.
4) The smoke thinning.
5) Idle pose, two smoke wisps on his shoulders.

ROW 4, Kalha (character 4, round red dragon ogre with a big dragon-head mace), skill "Eruption": lava bursts all
around her.
1) Idle pose of the reference.
2) She raises the mace high with both hands, the dragon head of the mace roaring.
3) Peak: the mace smashed on the ground; jets of orange lava and black rock burst from cracks all around her.
4) The lava falling back into glowing cracks.
5) Idle pose, glowing cracks at her feet.

ROW 5, Flink (character 5, slender red winged devil with a flaming horn, long red rune sword, fire in his hand),
skill "Bewitched blade": his sword drinks the life of his victim.
1) Idle pose of the reference.
2) He passes his burning hand along the blade; the red runes of the sword light up one by one.
3) Peak: a huge diagonal slash toward the bottom-right, the blade blazing with dark red and black faceted fire, a
   crimson stream of life flowing back from the tip of the sword into his body.
4) He holds the sword up, the crimson stream entering his chest.
5) Idle pose, the runes still faintly lit.
```

### Drakko — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are winged dragonkin; their wings stay close to their bodies unless the frame says otherwise, so that they
never touch the next cell.

ROW 1, Trakna (character 1), skill "Bonfire": she sets herself ablaze to inspire her allies.
1) Idle pose of the reference.
2) Arms spread, flames growing on her hands and wings.
3) Peak: her whole body engulfed in a tall column of yellow and orange faceted flames, wings wide open, only her
   silhouette and her eyes visible.
4) The column dropping, her body still burning.
5) Idle pose, small flames on her hands.

ROW 2, Jikh (character 2), skill "Intimidating screech": she shrieks at her enemies.
1) Idle pose of the reference.
2) Landed and crouched, wings half open.
3) Peak: wings fully spread, head thrust forward, beak-snout wide open in a shriek, a cone of cream and sand faceted
   sound shards bursting toward the bottom-right.
4) Closing her mouth, the shards breaking up.
5) Idle pose.

ROW 3, Brakkar (character 3), skill "Fire trap": he drags his blade to set the ground on fire.
1) Idle pose of the reference.
2) He scrapes the curved cleaver along the ground, sparks flying.
3) Peak: the blade dragged in a half circle in front of him, a line of orange flames rising from the ground behind it.
4) Low flames left on the ground in front of him.
5) Idle pose, embers on the ground.

ROW 4, Kalha (character 4), skill "Club blow": a smashing blow that throws the enemy back.
1) Idle pose of the reference.
2) The mace pulled back over her shoulder, her body twisted.
3) Peak: a huge horizontal swing toward the bottom-right, the dragon head of the mace roaring, rock fragments
   bursting at the impact point in front of her.
4) Follow-through, the mace behind her other shoulder.
5) Idle pose.

ROW 5, Flink (character 5), skill "Whirlwind of wrath": he summons a black and blood-red whirlwind.
1) Idle pose of the reference.
2) He raises the burning hand; black and blood-red smoke starts to spiral around it.
3) Peak: a whirlwind of black and blood-red faceted smoke and embers rising from his raised hand, his wings spread.
4) The whirlwind shrinking into his hand.
5) Idle pose, the flame back in his hand.
```

## Dévian

### Dévian — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are warriors of the frozen North, with fur, iron and ice.

ROW 1, Hönur (character 1, colossal grey giant in white wolf fur, iron helm with a glowing T visor, war banner on his
back), skill "Standard bearer": he raises his banner and rallies his allies.
1) Idle pose of the reference.
2) He pulls the banner pole off his back with both hands.
3) Peak: he plants the banner pole in the ground beside him; the blue banner with its glowing spiral unfurls wide, a
   burst of golden faceted sparks rising from it, his free fist raised.
4) The banner standing, the sparks falling.
5) Idle pose with the banner planted beside him.

ROW 2, Virgil (character 2, red-haired viking with a scarred face and a rune stone hammer), skill "Devastating leap":
he jumps and smashes down.
1) Idle pose of the reference.
2) Crouched low, the hammer pulled back behind him.
3) Peak: high in the air, the hammer raised over his head with both hands, the rune glowing cyan.
4) Landing on the ground line, the hammer smashed into the ground, ice shards and rocks bursting around it.
5) Standing up again, the hammer on the ground.

ROW 3, Frigg (character 3, blond seeress with a blue war-paint band, staff topped with a bird skull, cyan runes),
skill "Bewitching chant": she sings and takes control of an enemy.
1) Idle pose of the reference, singing.
2) She raises the staff; floating cyan runes start to circle around her.
3) Peak: singing with her mouth wide open, a spiral of cyan faceted runes and thin cyan threads stretching from her
   open hand toward the bottom-right.
4) The threads loosening, the runes slowing down.
5) Idle pose, two runes floating above her hand.

ROW 4, Ulf (character 4, grey werewolf with an ox skull pauldron, icy fists, a monocle and a pocket watch), skill
"Hour of frost": he stops time.
1) Idle pose of the reference.
2) He lifts the pocket watch on its chain in front of his face, the lid opening.
3) Peak: the watch held up high, its face shining cyan, the hands frozen; a ring of cyan faceted ice crystals and clock
   numerals frozen in the air around him.
4) The crystals falling, the watch closing.
5) Idle pose, the watch back on his belt.

ROW 5, Stig (character 5, tall antlered rider in a fur cloak with an iron helm and a huge ice scythe), skill "Reaping":
a sweeping scythe blow.
1) Idle pose of the reference.
2) The scythe pulled far back behind him with both hands.
3) Peak: a full horizontal sweep around him, the ice blade cutting a wide cyan and white frost arc at waist height,
   snowflakes bursting from it.
4) End of the sweep, the scythe held low on the other side.
5) Idle pose, a little frost on the ground.
```

### Dévian — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are warriors of the frozen North, with fur, iron and ice.

ROW 1, Hönur (character 1), skill "Barbarian howl": he howls like a wolf.
1) Idle pose of the reference.
2) He spreads his huge arms.
3) Peak: head thrown back, howling toward the sky, ice shards bursting from his forearm plates, frost breath rising
   from his visor.
4) Lowering his head, fists clenched.
5) Idle pose, small ice shards on his arms.

ROW 2, Virgil (character 2), skill "Scar": he cuts himself to fight harder.
1) Idle pose of the reference.
2) He draws a short knife from his belt and slides it along his forearm.
3) Peak: a few dark red faceted blood drops from the cut, his cyan eyes blazing, the hammer raised with the other hand
   in a war cry.
4) He grips the hammer with both hands, ready.
5) Idle pose, a fresh scar on his forearm.

ROW 3, Frigg (character 3), skill "Bad omen": she sends crows at an enemy.
1) Idle pose of the reference.
2) She points the staff forward; dark shapes gather around the bird skull.
3) Peak: three black faceted crows bursting out of the bird skull of the staff and flying toward the bottom-right,
   wings spread.
4) One crow flying away, black feathers falling.
5) Idle pose, one black feather on the ground.

ROW 4, Ulf (character 4), skill "Frosted uppercut": a rising punch of ice.
1) Idle pose of the reference.
2) Crouched low, one fist pulled down to the ground, ice growing over it.
3) Peak: a rising uppercut toward the bottom-right, the fist encased in a big jagged block of cyan ice, ice shards
   flying upward.
4) The arm up high, ice shards falling.
5) Idle pose.

ROW 5, Stig (character 5), skill "White death": a deadly strike that ignores armor.
1) Idle pose of the reference.
2) He lifts the scythe high above his head, frost spreading along the blade.
3) Peak: the scythe brought down diagonally toward the bottom-right, the blade covered in thick white frost, a swirl
   of snow behind it.
4) The blade low, snow drifting down.
5) Idle pose.
```

## Nécro

### Nécro — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are undead; their magic is cyan-teal ectoplasm, never purple.

ROW 1, Alfred (character 1, four-armed lich with a red hood and horns, floating on a teal ectoplasm column, staff with a
crystal, bell, red crystal dagger), skill "Puppet": necromantic threads seize an enemy and move it.
1) Idle pose of the reference.
2) He spreads his four hands, fingers curled like a puppeteer; thin cyan threads appear at each fingertip.
3) Peak: his four hands raised high pulling the threads, a bundle of taut cyan threads stretching from his fingers
   toward the bottom-right, a small wooden puppet cross floating above his hands.
4) He jerks the threads to the side.
5) Idle pose, the threads gone.

ROW 2, Herni (character 2, bloated zombie with a gaping belly full of spectral teal arms, cleaver, chain with a hook),
skill "Spectral belly": tentacles from his belly drag enemies in.
1) Idle pose of the reference.
2) He spreads his arms; the teal spectral arms reach out of his belly.
3) Peak: six long teal ectoplasm tentacles with grasping hands shooting out of his belly in all directions.
4) The tentacles pulling back toward his belly.
5) Idle pose, two spectral hands still at the edge of his belly.

ROW 3, Slam (character 3, tall skeleton knight with a purple hood and a huge rusty greatsword), skill "Rusty
whirlwind": he spins with his greatsword.
1) Idle pose of the reference, the greatsword on his shoulder.
2) The greatsword swung low behind him with both hands.
3) Peak: spinning on himself, the greatsword horizontal, a circular rusty orange and grey slash ring around him at
   waist height, rust flakes flying.
4) End of the spin, the greatsword low in front of him.
5) Idle pose, the greatsword back on his shoulder.

ROW 4, Philipp (character 4, robed specter with a pale mask and a flaming teal ghost head, gloved hands, potions),
skill "Soul nail": he nails an enemy's shadow.
1) Idle pose of the reference, small ghosts around his hand.
2) He gathers the small ghosts into one long teal spectral nail in his raised hand.
3) Peak: he hurls the spectral nail down toward the bottom-right, a streak of teal ectoplasm following it.
4) His arm down, teal wisps around his hand.
5) Idle pose.

ROW 5, Oktav (character 5, gravedigger with a tombstone on his back, lantern, shovel, a small ghost on his head), skill
"Pit": he digs open graves.
1) Idle pose of the reference.
2) He drives the shovel into the ground with his foot.
3) Peak: he throws a big shovelful of dark earth and pebbles over his shoulder, a dark open pit in the ground in front
   of him.
4) He leans on the shovel next to the pit.
5) Idle pose, a small heap of earth beside him.
```

### Nécro — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are undead; their magic is cyan-teal ectoplasm, never purple.

ROW 1, Alfred (character 1), skill "Necrotic rain": he summons three fire and air spirits.
1) Idle pose of the reference.
2) He rings the bell with one hand and raises the staff with another.
3) Peak: three small round spirits appearing around him: two of orange fire with angry faces, one of pale cyan swirling
   air, each one a small faceted ball with tiny flames or wind ribbons.
4) The spirits starting to drift away.
5) Idle pose.

ROW 2, Herni (character 2), skill "Chain fang": he throws his chain and pulls an enemy.
1) Idle pose of the reference.
2) He whirls the chain with the hook above his head.
3) Peak: the chain thrown toward the bottom-right, stretched straight out of his fist, the hook at the end.
4) He hauls the chain back with both hands.
5) Idle pose, the chain hanging from his hand.

ROW 3, Slam (character 3), skill "Execution": an overhead finishing blow.
1) Idle pose of the reference.
2) The greatsword raised straight above his head with both hands.
3) Peak: the greatsword brought down vertically in front of him, a jagged rusty orange slash, the ground cracking at
   the tip.
4) The blade planted in the ground.
5) Idle pose.

ROW 4, Philipp (character 4), skill "Needle swarm": a swarm of spectral needles.
1) Idle pose of the reference.
2) Both hands raised; many tiny teal ghosts gather above them.
3) Peak: a fan of teal spectral needles shooting from his hands toward the upper-right, each one a small sharp ghost.
4) Last needles leaving his hands.
5) Idle pose.

ROW 5, Oktav (character 5), skill "Burial": he pushes an enemy into a pit.
1) Idle pose of the reference.
2) He grips the shovel like a ram.
3) Peak: he thrusts the shovel forward toward the bottom-right, a spray of dark earth flying from it.
4) He pats the earth flat with the back of the shovel.
5) Idle pose, a small mound of earth with a little wooden cross beside him.
```

## Hexapoda

### Hexapoda — planche A

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are insect samurai in brown, rust and amber colors.

ROW 1, Akito (character 1, massive stag beetle sumo wrestler with huge mandible horns and a rope belt), skill
"Yorikiri": a sumo push.
1) Idle pose of the reference.
2) Crouched low in the sumo starting stance, fists on the ground.
3) Peak: lunging forward toward the bottom-right, both arms shoved forward, a cloud of dust thrown up behind his feet.
4) Standing tall after the push, arms still out.
5) Idle pose.

ROW 2, Shinzu (character 2, wasp warrior woman with big amber eyes, translucent wings, long pole fork), skill
"Sasumata": she pins an enemy with her fork.
1) Idle pose of the reference, the fork on her shoulder.
2) She lowers the fork, both hands on the pole, wings buzzing.
3) Peak: a long lunge toward the bottom-right, the crescent fork thrust forward at arm's length, wings spread.
4) The fork pressed down to the ground in front of her.
5) Idle pose.

ROW 3, Jindo (character 3, mantis swordsman with two curved katanas), skill "Windmill": his two katanas spin.
1) Idle pose of the reference.
2) Both katanas raised, crossed.
3) Peak: both katanas spinning in front of him as two golden circles of slash arcs.
4) The katanas slowing down, held in front of him.
5) Idle pose.

ROW 4, Wagu (character 4, centipede ninja with several arms, a long nodachi sword, kunai and a bomb), skill "Nodachi":
a long sweeping cut.
1) Idle pose of the reference.
2) The nodachi pulled back over his shoulder with two hands, his body coiled.
3) Peak: a wide horizontal cut toward the bottom-right, a long amber slash arc in front of him.
4) Follow-through, the blade low on the other side.
5) Idle pose.

ROW 5, Sono (character 5, moth mage with feathered antennae, amber wing cloak with eye patterns, staff with a paper
lantern), skill "Moon dance": a dance that exhausts enemies.
1) Idle pose of the reference.
2) She raises the lantern staff and opens her wing cloak.
3) Peak: spinning on one foot, the wing cloak fully spread, a ring of pale gold and silver faceted moon scales swirling
   around her, the lantern glowing amber.
4) Slowing down, the scales falling.
5) Idle pose.
```

### Hexapoda — planche B

```text
Skill animation sheet for a fantasy tactics video game: five characters, one skill each, five frames per skill, 25
figures in total. The attached board shows the five characters, numbered from left to right; use it as the exact
reference for every row. Row 1 = character 1, row 2 = character 2, and so on.

All five are insect samurai in brown, rust and amber colors.

ROW 1, Akito (character 1), skill "Rampart": he protects an ally.
1) Idle pose of the reference.
2) He stamps one foot down like a sumo wrestler.
3) Peak: both arms raised as a guard, a big faceted amber shell-shaped shield shimmering in front of him.
4) Holding the guard.
5) Idle pose.

ROW 2, Shinzu (character 2), skill "Hovering": she flies over everything.
1) Idle pose of the reference.
2) Her wings start to buzz (curved motion marks at the wings), her feet leaving the ground.
3) Peak: hovering well above the ground line, wings blurred into wide fans, the fork on her shoulder.
4) Coming down.
5) Idle pose on the ground line.

ROW 3, Jindo (character 3), skill "Right through the heart": a single fatal thrust.
1) Idle pose of the reference.
2) He sheathes one katana and holds the other low, perfectly still, eyes narrowed.
3) Peak: a lightning-fast thrust toward the bottom-right, the katana fully extended, a thin golden line along the
   blade.
4) He stands still, the blade extended.
5) Idle pose.

ROW 4, Wagu (character 4), skill "Smoke bomb": he vanishes in smoke.
1) Idle pose of the reference.
2) He throws the round bomb down at his feet.
3) Peak: a cloud of grey faceted smoke puffs bursting all around him, only his eyes visible.
4) The smoke thinning; he reappears, kunai in hand.
5) Idle pose.

ROW 5, Sono (character 5), skill "Golden dust": she scatters golden dust.
1) Idle pose of the reference.
2) She shakes her wing cloak; small gold flakes start falling from it.
3) Peak: a wide cloud of golden faceted dust bursting from her wing cloak toward the bottom-right.
4) Golden dust drifting down.
5) Idle pose.
```

## Troisième compétence (un héros par faction)

Une planche **d'une seule ligne** par héros : cinq images de la même compétence, pour un héros encore peu animé.
Chaque prompt est complet (une seule copie à coller) ; joindre la planche de la faction indiquée. Le découpage est le
même que pour les planches A et B, avec une seule ligne :

```bash
python3 scripts/skill-sheet.py [--sans-rose] <planche> <faction> "<héros>:<compétence>"
```

| Faction | Héros | Compétence | Référence à joindre |
| --- | --- | --- | --- |
| Scribs | Blac | Papyrus volants | `docs/references-animations/scribs.png` (personnage 4) |
| Nalga | Kraama | Lacération | `docs/references-animations/nalga.png` (personnage 4) |
| Nain | Frym | Hache embrasée | `docs/references-animations/nain.png` (personnage 4) |
| Kawap | Bawal | Chef de meute | `docs/references-animations/kawap.png` (personnage 3) |
| Gnome | Groum | Surpression | `docs/references-animations/gnome.png` (personnage 5) |
| Elfe | Malfuri | Rugissement | `docs/references-animations/elfe.png` (personnage 1) |
| Drakko | Trakna | Piège de feu | `docs/references-animations/drakko.png` (personnage 1) |
| Dévian | Frigg | Dormez! | `docs/references-animations/devian.png` (personnage 3) |
| Nécro | Herni | Festin d'âmes | `docs/references-animations/necro.png` (personnage 2) |
| Hexapoda | Sono | Pluie d'écailles | `docs/references-animations/hexapoda.png` (personnage 5) |

### Scribs — Blac, « Papyrus volants »

<img src="../src/assets/heroes/scribs/blac-se.png" alt="Blac" height="220">

Découpe : `python3 scripts/skill-sheet.py --sans-rose <planche> scribs "blac:Papyrus volants"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of his faction, numbered from left to right; use character 4,
Blac, as the exact reference, and ignore the four others.

Blac is a small, bony creature with grey-green skin, black ink markings, black feathers and a carved bone bird-skull
mask, a huge bundle of rolled papyrus scrolls tied on his back, an open book in one claw and a long black quill in the
other. He stays scrawny in every frame, never muscular.

Skill "Flying papyrus": he unleashes a swarm of razor-sharp papyrus sheets that will rain down on his enemies.
1) Idle pose of the reference, reading the open book, the quill raised.
2) Wind-up: he snaps the book shut against his chest and flicks the quill over his shoulder; three scrolls pop out of
   the bundle on his back and start to unroll in the air above his head, cream papyrus with black ink letters.
3) Peak: he thrusts the quill toward the upper-right like a conductor's baton, beak open; a swirling column of a dozen
   unrolled papyrus sheets spins around him from his feet to high above his head, each sheet sharp-edged like a
   blade, cream and pale ochre with black ink letters, all of them streaming toward the upper-right.
4) Release: the swarm has left; only four sheets still flutter above him, flying off toward the upper-right corner of
   the frame, the quill still pointing after them.
5) Back to calm: idle pose again, the book open, one small torn scrap of papyrus drifting down at his feet.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same outfit, same
colors, same book, quill and scroll bundle as character 4 on the attached board, nothing added, nothing removed.
Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat
tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every papyrus sheet is a solid opaque faceted shape with sharp
edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no gradient. The effect
stays close to the character (around his body and just above his head) and never reaches into the next frame.
Never use pink, magenta, violet or purple anywhere.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not a sheet of papyrus, not the quill. Image
format: wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly the same
scale, as large as possible, resting on the same invisible horizontal ground line, his feet at the same height in all
five. Every figure and every papyrus sheet entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

### Nalga — Kraama, « Lacération »

<img src="../src/assets/heroes/nalga/kraama-se.png" alt="Kraama" height="220">

Découpe : `python3 scripts/skill-sheet.py <planche> nalga "kraama:Lacération"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of his faction, numbered from left to right; use character 4,
Kraama, as the exact reference, and ignore the four others.

Kraama is a red lizard-eel sea creature with a crest fin, a shell pauldron, spiked bombs on his belt and two big curved
bone blades. He moves on his eel tail, never on legs, in every frame.

Skill "Laceration": a vicious double slash at close range that leaves the enemy bleeding.
1) Idle pose of the reference, both bone blades held low.
2) Wind-up: he coils his tail and twists his whole body back, both blades crossed high behind his head, crest fin
   raised, mouth open on sharp teeth.
3) Peak: he lunges forward toward the bottom-right on his uncoiling tail and rips both blades outward in a wide X; two
   long jagged slash trails in pale bone white cut the air in front of him, with a spray of deep crimson blood drops
   flying from the tips of the blades.
4) Release: the blades swept wide apart at the end of the motion, a few crimson drops dripping from their edges, the
   slash trails breaking into small white shards.
5) Back to calm: idle pose again, blades lowered, two small crimson drops on the ground under the blades.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same outfit, same
colors, same blades, pauldron and bombs as character 4 on the attached board, nothing added, nothing removed. Same art
style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every slash trail and blood drop is a solid opaque faceted shape
with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no gradient. The
effect stays close to the character (blades and the space right in front of him) and never reaches into the next
frame. The blood is deep crimson red, never pink; never use pink, magenta, violet or purple anywhere.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not a blade, not the tail, not a drop. Image
format: wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly the same
scale, as large as possible, resting on the same invisible horizontal ground line, the bottom of his tail at the same
height in all five. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

### Nain — Frym, « Hache embrasée »

<img src="../src/assets/heroes/nain/frym-se.png" alt="Frym" height="220">

Découpe : `python3 scripts/skill-sheet.py <planche> nain "frym:Hache embrasée"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of his faction, numbered from left to right; use character 4,
Frym, as the exact reference, and ignore the four others.

Frym is a stout, broad grey-skinned dwarf with two huge flaming bull horns, a double axe with orange runes and a red
eye medallion. He keeps his short, heavy proportions in every frame.

Skill "Blazing axe": he sets his double axe on fire before his next blow.
1) Idle pose of the reference, the double axe held across his body.
2) Wind-up: he raises the axe high in both hands and presses its double blade between his flaming horns; the orange
   runes of the blade light up one by one and the first tongues of fire catch on the edges.
3) Peak: he swings the axe down and to the side toward the bottom-right, roaring; both blades are wrapped in big
   jagged flames of orange, yellow and deep red, a trail of fire following the arc of the swing, a few embers flying.
4) Release: the axe held ready at his side, still burning but with smaller flames licking the blades, two embers
   falling.
5) Back to calm: idle pose again, the axe across his body, its runes glowing orange and small flames still dancing on
   the edges of the blades.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same outfit, same
colors, same horns, axe and medallion as character 4 on the attached board, nothing added, nothing removed. Same art
style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every flame and ember is a solid opaque faceted shape with sharp
edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no gradient. The effect stays
close to the character (on the axe and along its swing) and never reaches into the next frame. Never use pink,
magenta, violet or purple anywhere.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not the axe, not a horn, not a flame. Image
format: wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly the same
scale, as large as possible, resting on the same invisible horizontal ground line, his feet at the same height in all
five. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

### Kawap — Bawal, « Chef de meute »

<img src="../src/assets/heroes/kawap/bawal-se.png" alt="Bawal" height="220">

Découpe : `python3 scripts/skill-sheet.py <planche> kawap "bawal:Chef de meute"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of his faction, numbered from left to right; use character 3,
Bawal, as the exact reference, and ignore the four others.

Bawal is a wiry sandy yellow lizard with turquoise markings and turquoise fins, crouched, holding two round steel
chakram blades. His tail stays coiled close to his body in every frame.

Skill "Pack leader": a terrifying war cry that blasts every enemy around him backward.
1) Idle crouch of the reference, the chakrams held low.
2) Wind-up: he rears up on his legs, chest puffed, head thrown back, fins flared wide, both chakrams spread out to the
   sides, jaws starting to open.
3) Peak: he roars straight toward the bottom-right with his jaws wide open, fins fully spread, every turquoise marking
   on his body standing out; three concentric jagged shockwave rings of turquoise and pale sand burst out around him
   at ground level, flat and tilted like the floor, with a ring of sand and small pebbles kicked up just around his
   feet.
4) Release: he drops back to a half crouch, jaws closing; the outer ring breaking into sand shards, only a small
   turquoise ring left around his feet.
5) Back to calm: idle crouch again, a few grains of sand falling around his feet.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same colors, same
fins and chakrams as character 3 on the attached board, nothing added, nothing removed. Same art style as the
reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every shockwave ring, sand burst and pebble is a solid opaque
faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no
gradient. The effect stays close to the character (around his body and on the ground right under him) and never
reaches into the next frame. Never use pink, magenta, violet or purple anywhere.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not a chakram, not the tail, not a shockwave
ring. Image format: wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly
the same scale, as large as possible, resting on the same invisible horizontal ground line, his feet at the same
height in all five. Every figure and every ring entirely visible with a margin, nothing cropped by the edges of the
image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

### Gnome — Groum, « Surpression »

<img src="../src/assets/heroes/gnome/groum-se.png" alt="Groum" height="220">

Découpe : `python3 scripts/skill-sheet.py <planche> gnome "groum:Surpression"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of his faction, numbered from left to right; use character 5,
Groum, as the exact reference, and ignore the four others.

Groum is a small gnome engineer with a long nose, wild white hair, goggles, brass and gunmetal gear, a big tank of
green slime on his back and a slime sprayer gun. He keeps his small size in every frame.

Skill "Overpressure": he cranks his tank past its limit and blasts a jet of toxic gas in a straight line.
1) Idle pose of the reference, the sprayer held at his hip.
2) Wind-up: he turns a brass valve on the side of his tank with his free hand; the tank bulges, its gauge needle in
   the red, little white jets of steam whistling out of the rivets and the goggles pushed down over his eyes.
3) Peak: braced on both feet and leaning back against the recoil, he fires the sprayer straight toward the
   bottom-right; a thick, straight jet of sickly yellow-green toxic gas shoots out of the nozzle in faceted puffs, with
   small dark green poison droplets and two white steam jets bursting from the tank.
4) Release: the jet cut off, a last yellow-green puff curling just in front of the nozzle, the tank back to its normal
   shape, a small white steam cloud above it.
5) Back to calm: idle pose again, the goggles back on his forehead, one thin wisp of yellow-green gas rising from the
   nozzle.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same outfit, same
colors, same tank, goggles and sprayer as character 5 on the attached board, nothing added, nothing removed. Same art
style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every gas puff, steam jet and droplet is a solid opaque faceted
shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no
gradient. The jet stays short and close to the character (no longer than his own height in front of the nozzle) and
never reaches into the next frame. Never use pink, magenta, violet or purple anywhere.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not the sprayer, not a gas puff, not a steam
jet. Image format: wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly
the same scale, as large as possible, resting on the same invisible horizontal ground line, his feet at the same
height in all five. Every figure and every puff entirely visible with a margin, nothing cropped by the edges of the
image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

### Elfe — Malfuri, « Rugissement »

<img src="../src/assets/heroes/elfe/malfuri-se.png" alt="Malfuri" height="220">

Découpe : `python3 scripts/skill-sheet.py <planche> elfe "malfuri:Rugissement"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of his faction, numbered from left to right; use character 1,
Malfuri, as the exact reference, and ignore the four others.

Malfuri is a huge bear druid made of cream fur, moss and leaves, with a bear skull face and green crystal claws. He
stays standing upright on his hind legs in every frame: this is not his bear transformation.

Skill "Roar": a deafening roar that wounds and slows every enemy standing next to him.
1) Idle pose of the reference.
2) Wind-up: he fills his chest, shoulders hunched and arms pulled back, crystal claws spread, head lowered, the moss and
   leaves on his back bristling.
3) Peak: standing tall, arms flung wide, he roars straight toward the bottom-right with his jaws wide open; a burst of
   torn green leaves, broken twigs and moss flies out all around him, and a jagged ring of green leaves and earth
   splinters bursts flat on the ground around his feet.
4) Release: his jaws closing, arms coming down; the leaves falling around him, the ground ring breaking into small
   clods of earth.
5) Back to calm: idle pose again, three green leaves drifting down at his feet.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same fur, moss,
leaves and crystal claws as character 1 on the attached board, nothing added, nothing removed. Same art style as the
reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every leaf, twig, moss clump and earth splinter is a solid opaque
faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no
gradient. The effect stays close to the character (around his body and on the ground right under him) and never
reaches into the next frame. Never use pink, magenta, violet or purple anywhere.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not a claw, not a leaf, not the ground ring.
Image format: wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly the
same scale, as large as possible, resting on the same invisible horizontal ground line, his feet at the same height in
all five. Every figure and every leaf entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

### Drakko — Trakna, « Piège de feu »

<img src="../src/assets/heroes/drakko/trakna-se.png" alt="Trakna" height="220">

Découpe : `python3 scripts/skill-sheet.py <planche> drakko "trakna:Piège de feu"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of her faction, numbered from left to right; use character 1,
Trakna, as the exact reference, and ignore the four others.

Trakna is a winged dragonkin woman with flaming yellow hair, ram horns, burning wings and a red dress. Her wings stay
close to her body in every frame, so that they never touch the next frame.

Skill "Fire trap": she seals a burning rune into the ground, a trap that will set the first enemy on fire.
1) Idle pose of the reference.
2) Wind-up: she crouches on one knee, one clawed hand raised high, a small ball of orange fire swelling in her palm,
   her flaming hair flaring up.
3) Peak: she slams the burning palm flat onto the ground in front of her toward the bottom-right; a flat circle of
   jagged fire runes in orange, yellow and deep red flares on the ground around her hand, lying flat like the floor,
   with short flames shooting up from its edge.
4) Release: she rises back up; the rune circle sinking into the ground, only a ring of glowing orange embers and small
   flames left where her hand was.
5) Back to calm: idle pose again, two small embers smouldering on the ground in front of her.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same dress, same
colors, same horns, hair and wings as character 1 on the attached board, nothing added, nothing removed. Same art
style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every flame, rune and ember is a solid opaque faceted shape with
sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no gradient. The
effect stays close to the character (her hand and the ground right in front of her) and never reaches into the next
frame. Never use pink, magenta, violet or purple anywhere.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not a wing, not a horn, not a flame. Image
format: wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly the same
scale, as large as possible, resting on the same invisible horizontal ground line, her feet at the same height in all
five (in frame 2 and 3 her knee rests on that line). Every figure and every flame entirely visible with a margin,
nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

### Dévian — Frigg, « Dormez! »

<img src="../src/assets/heroes/devian/frigg-se.png" alt="Frigg" height="220">

Découpe : `python3 scripts/skill-sheet.py <planche> devian "frigg:Dormez!"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of her faction, numbered from left to right; use character 3,
Frigg, as the exact reference, and ignore the four others.

Frigg is a warrior seeress of the frozen North, blond, with a blue war-paint band across her eyes, fur and iron, a
staff topped with a bird skull and cyan runes.

Skill "Sleep!": a frozen lullaby that puts a distant enemy to sleep, numb and exhausted.
1) Idle pose of the reference.
2) Wind-up: she brings the bird skull of her staff close to her lips and closes her eyes, humming; a few pale cyan
   snowflakes and a small crescent-moon rune start to swirl around the skull.
3) Peak: eyes wide open, she stretches her free hand toward the bottom-right, palm up, and blows across it; a stream
   of pale silver-blue frost dust, small faceted snowflakes and three cyan crescent-moon runes pours out of her palm,
   spiraling gently forward.
4) Release: her hand lowering; the last snowflakes drifting down in front of her, one crescent rune fading into
   shards.
5) Back to calm: idle pose again, two snowflakes falling at her feet, the runes on her staff glowing softly cyan.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same outfit, same
colors, same war paint and staff as character 3 on the attached board, nothing added, nothing removed. Same art style
as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every snowflake, frost-dust grain and rune is a solid opaque
faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no
gradient. The effect stays close to the character (around her staff and her outstretched hand) and never reaches into
the next frame. Never use pink, magenta, violet or purple anywhere: the sleep magic is pale cyan, ice blue and silver.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not the staff, not a snowflake. Image format:
wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly the same scale, as
large as possible, resting on the same invisible horizontal ground line, her feet at the same height in all five.
Every figure and every snowflake entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

### Nécro — Herni, « Festin d'âmes »

<img src="../src/assets/heroes/necro/herni-se.png" alt="Herni" height="220">

Découpe : `python3 scripts/skill-sheet.py <planche> necro "herni:Festin d'âmes"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of his faction, numbered from left to right; use character 2,
Herni, as the exact reference, and ignore the four others.

Herni is an undead bloated zombie with a gaping belly full of spectral teal arms, a cleaver and a chain with a hook.
His magic is cyan-teal ectoplasm, never purple.

Skill "Feast of souls": a cleaver blow that bites straight through armor, and he devours the soul of his victim.
1) Idle pose of the reference, the cleaver held low.
2) Wind-up: he raises the cleaver high above his head with both hands; the blade is wrapped in teal ectoplasm, and his
   belly opens wide, the spectral arms reaching out hungrily.
3) Peak: he brings the cleaver down hard toward the bottom-right; a jagged teal ectoplasm slash trail follows the
   blade, a burst of iron armor shards flies from its edge, and a pale cyan wisp-soul shaped like a small screaming
   face is torn out of the slash.
4) Release: the spectral arms of his belly grab the cyan soul and pull it in; the belly closes on it, a few teal
   ectoplasm drops splashing around.
5) Back to calm: idle pose again, patting his full belly with his free hand, a faint teal glow inside the belly and one
   teal drop on the ground.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same outfit, same
colors, same cleaver, chain and hook as character 2 on the attached board, nothing added, nothing removed. Same art
style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per
material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every ectoplasm trail, armor shard, soul wisp and drop is a solid
opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effect stays close to the character (his cleaver, his belly and the space right in
front of him) and never reaches into the next frame. Never use pink, magenta, violet or purple anywhere.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not the cleaver, not the chain, not a spectral
arm. Image format: wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly
the same scale, as large as possible, resting on the same invisible horizontal ground line, his feet at the same
height in all five. Every figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

### Hexapoda — Sono, « Pluie d'écailles »

<img src="../src/assets/heroes/hexapoda/sono-se.png" alt="Sono" height="220">

Découpe : `python3 scripts/skill-sheet.py <planche> hexapoda "sono:Pluie d'écailles"`

```text
Skill animation strip for a fantasy tactics video game: one character casting one skill, five frames, five figures in
total. The attached board shows the five characters of her faction, numbered from left to right; use character 5,
Sono, as the exact reference, and ignore the four others.

Sono is an insect samurai moth mage in brown, rust and amber colors, with feathered antennae, an amber wing cloak with
eye patterns and a staff with a paper lantern.

Skill "Scale rain": she shakes her wings and sends up a cloud of sharp wing scales that will rain down on an area.
1) Idle pose of the reference, the lantern staff held upright.
2) Wind-up: she raises the lantern staff high and opens her wing cloak wide behind her, her antennae trembling; the
   first amber scales start to lift off the edges of the wings.
3) Peak: she beats her wings in one strong stroke, bending forward toward the bottom-right; a big fan of small sharp
   faceted scales in amber, rust and dark brown bursts up from her wings into the air above her head, the eye
   patterns of the wings standing out.
4) Release: the wing cloak folding back; the scales above her starting to fall in slanted lines, a few already
   scattered around her.
5) Back to calm: idle pose again, the cloak closed, three amber scales lying on the ground at her feet.

Rules. It must be exactly the same character in all five frames: same face, same body proportions, same outfit, same
colors, same antennae, wing cloak and lantern staff as character 5 on the attached board, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

The skill effect IS drawn, in the same faceted style: every scale is a solid opaque faceted shape with sharp edges, 2
or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no transparency, no gradient. The effect stays close
to the character (around her wings and just above her head) and never reaches into the next frame. Never use pink,
magenta, violet or purple anywhere.

Layout: the five frames in a single horizontal row, in the order above from left to right, evenly spaced, with wide
empty magenta gaps between them so that nothing touches or overlaps, not a wing, not the staff, not a scale. Image
format: wide landscape, 3:1 aspect ratio, highest resolution available. All five frames drawn at exactly the same
scale, as large as possible, resting on the same invisible horizontal ground line, her feet at the same height in all
five. Every figure and every scale entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact
shadow, no scenery, no grid lines, no text, no labels, no numbers, no frame, no watermark.
```

## Intégration

Chaque planche se découpe avec `scripts/skill-sheet.py`, une ligne par héros dans l'ordre de la planche :

```bash
python3 scripts/skill-sheet.py <planche> <faction> "<héros>:<compétence>" … (cinq lignes)
```

Ajouter `--sans-rose` pour une faction sans rose ni violet (Scribs), et `--coupe y,x0,x1` quand un effet touche la ligne
du dessus (tornade de Flink sous le coup de massue de Kalha : `--coupe 850,500,960` sur la planche Drakko B). Le script écrit
`src/assets/heroes/<faction>/skills/<héros>-<compétence>-1.png` à `-5.png` et `skills.json` (taille de référence et point
d'appui de chaque image). En jeu, quand le héros lance la compétence, le plateau joue les cinq images à sa place
(`SKILL_STEP_MS` dans `src/ui/heroAnim.js`) ; l'apogée (image 3) tombe sur le départ de l'effet au sol, ou sur le coup
quand la compétence porte une attaque. Un calage raté se corrige dans `skills.json` (`"manual": true` sur l'image, ou
`scale` sur la compétence).
