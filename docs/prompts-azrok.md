# Prompts d'Azrok, le chasseur infernal des Drakko

Azrok est le septième Drakko : un **démon rouge au fusil à pompe à double canon**, cigare au bec, Chasseur. Sa fiche
(Aura protectrice, Braise au bec, Recul, Coup de crosse, Double détente, Gueule de l'enfer) et son image sont dans le
jeu. Restent à générer : ses poses de combat, son animation de sélection, ses animations de compétence et ses icônes.

Slug des fichiers : `drakko/azrok`. Taille voulue : **grand et large d'épaules**, de la carrure de Kalha, le manteau
ouvert qui l'élargit encore.

À joindre, dans cet ordre, en reprenant les phrases entre guillemets :

1. Ton dessin du démon rouge au manteau noir : « main reference for the character: keep his design, proportions,
   outfit, colors and attitude; redraw him in the art style described below ».
2. Ton dessin du spectre vert : « reference only for the black ink shapes of the cloak (long torn ribbons that flow
   like spilled ink): use this look for the wings; ignore the character, the skull and the green color ».
3. [kalha-se.png](../src/assets/heroes/drakko/kalha-se.png) et
   [flink-se.png](../src/assets/heroes/drakko/flink-se.png) : « reference for the art style and the faction look, not
   to copy these characters ».

Fond magenta, comme pour les autres héros : aucun Drakko ne porte de rose.

## 1. Azrok — Drakko, Chasseur <a id="azrok"></a>

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/drakko azrok-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from head to feet, nothing cropped, in a 3/4 view seen from slightly above, body and face turned toward the
bottom-right of the image. Image format: square 1:1.

Art style, to follow exactly (same as the attached style references): flat 2D vector illustration in a low-poly
faceted style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no
line art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone,
a darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork,
no glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon
proportions, a simple bold readable silhouette with few large shapes; torn cloth drawn as jagged triangular shards;
eyes as bright flat shapes; muted slightly desaturated palette, plus one saturated accent.

Faction look (Drakko, winged dragonkin): every character has a pair of large wings growing from the back, held raised
and half-folded upward so they stay within the character's own space; palette of charcoal black, ash grey, worn iron
and brick red; tiny glowing yellow eyes; fire (ember orange and bright yellow) as the saturated accent.

Azrok, the hell hunter: follow the attached main reference closely, feature for feature. A tall, heavy, broad-chested
demon standing upright, feet wide apart, chin raised, looking down at the viewer with calm contempt. Deep red skin
all over. A square brutal face with a heavy jaw, a short black beard and thick black eyebrows, small glowing yellow
eyes, and two tall sharp red horns rising straight up from the forehead, like a devil. A thick cigar clamped in the
corner of his mouth, its tip a bright ember orange, with one small angular puff of grey smoke.
He wears a long, heavy, charcoal black coat with a huge upturned jagged collar, hanging open on his bare red chest
and belly; the coat is burnt and eaten away, full of large ragged holes, with ember-red glowing edges around some of
the holes, and its long tails spread wide on both sides down to his ankles, ending in sharp torn points. A dull
gold chain on one shoulder. Bare muscular red chest with a faint orange glow in the middle of it, like a furnace
inside. A wide black belt with two big pale metal buckles, a row of pale bone fangs across the stomach, and a small
pale skull hanging at the hip. Dark charcoal trousers and heavy armored boots with pointed iron toes.
His forearms and hands are huge, covered in rough dark red plates like cooled lava, with jagged spikes at the elbows
and thick claws.
He holds, low across his hips in both hands, an enormous double-barrel pump-action shotgun, longer than his arm
span: two thick side-by-side barrels, heated to glowing orange at the muzzles, a sliding pump grip under the
barrels, a heavy dark iron body, and a very large, wide, blade-shaped dark wooden stock.
Added to the reference, his Drakko wings: two large wings growing from his back, above the coat, made of living
black ink instead of leather: no bones, no membranes, each wing a mass of long, flat, pitch-black torn ribbons and
tatters that flow, curl and drip like ink spilled in water, with long thin trailing ends and a few loose black
droplets and shreds floating off them (same ink look as the black cloak in the attached ink reference). The wings
are flat black, with only a thin ember-red edge on a few tatters; no green, no teal.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no logo, no signature, no watermark, no frame.
```

## 2. Poses de combat (5 poses) <a id="poses"></a>

Joindre à chaque planche de cette page : [azrok-se.png](../src/assets/heroes/drakko/azrok-se.png), jamais une planche
de faction. Azrok n'a pas d'attaque au corps à corps : ses deux poses d'attaque sont un **tir**.

```bash
python3 scripts/pose-sheet.py --sans-rose <planche> drakko azrok
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Azrok, a tall, heavy, broad-chested red demon: deep red skin, a square brutal face with a short black beard, thick
black eyebrows and small glowing yellow eyes, two tall sharp red horns rising from his forehead, and a thick cigar
with a glowing orange tip clamped in the corner of his mouth. A long charcoal black coat with a huge jagged upturned
collar, open on his bare red chest (a small orange glow in the middle of the chest), burnt full of ragged holes with
ember-orange edges, its long torn tails down to his ankles; a gold chain on one shoulder; a wide brown belt with two
big pale buckles, a row of pale fangs and a small pale skull at the hip; dark trousers and heavy iron-toed boots.
Huge dark red forearms and hands like cooled lava, with pale spikes at the elbows. On his back, two large wings made
of living black ink: long flat pitch-black torn ribbons that curl and drip, with a few loose black droplets. He
carries an enormous double-barrel pump-action shotgun: two side-by-side barrels glowing orange at the muzzles, a
ribbed brown pump grip, a dark iron body and a big brown wooden stock.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: he racks the pump grip back with his front hand, the shotgun raised to his hip and pointed toward
   the bottom-right, his chin lowered, his eyes narrowed, the cigar clenched in his teeth.
3) Attack release: he fires from the hip toward the bottom-right, the shotgun kicked upward by the recoil, his
   shoulders thrown back, his back foot sliding, his coat tails and ink wings blown backward.
4) Hurt: pushed half a step backward toward the upper-left, his head turned away and one eye shut, the shotgun
   lowered in one hand, the other arm raised in front of his chest, the cigar still in his mouth.
5) Knocked out: fallen on his back and side, his horns on the ground, his coat spread flat around him, his ink wings
   limp and flattened, the shotgun dropped beside him, the cigar fallen from his mouth next to his head.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same shotgun, wings and accessories as the reference, nothing added, nothing removed. Same
art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones
per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even a wing ribbon,
a coat tail or the shotgun. All five poses drawn at exactly the same scale, resting on the same invisible horizontal
ground line, the standing poses filling most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no muzzle flash, no sparks, no smoke (not even from the cigar), no blood splashes, no
motion lines, no speed streaks, no impact stars, no dust, no floating symbols (effects are added later by the game
engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

## 3. Animation de sélection (5 images) <a id="selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> drakko azrok --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Azrok, a tall, heavy, broad-chested red demon: deep red skin, a square brutal face with a short black beard, thick
black eyebrows and small glowing yellow eyes, two tall sharp red horns rising from his forehead, and a thick cigar
with a glowing orange tip clamped in the corner of his mouth. A long charcoal black coat with a huge jagged upturned
collar, open on his bare red chest (a small orange glow in the middle of the chest), burnt full of ragged holes with
ember-orange edges, its long torn tails down to his ankles; a gold chain on one shoulder; a wide brown belt with two
big pale buckles, a row of pale fangs and a small pale skull at the hip; dark trousers and heavy iron-toed boots.
Huge dark red forearms and hands like cooled lava, with pale spikes at the elbows. On his back, two large wings made
of living black ink: long flat pitch-black torn ribbons that curl and drip, with a few loose black droplets. He
carries an enormous double-barrel pump-action shotgun: two side-by-side barrels glowing orange at the muzzles, a
ribbed brown pump grip, a dark iron body and a big brown wooden stock. Draw this same character five times, as the five keyframes of a short "pump and puff" animation, from left to
right:
1) Exactly the pose of the reference image, unchanged.
2) He lifts the shotgun upright against his shoulder with one hand, barrels pointing at the sky, and takes the cigar
   between two fingers of the other hand, his chin raised.
3) Climax: with a sharp jerk of one arm he racks the pump of the upright shotgun, his ink wings flaring wide open
   behind him, his head tilted back, the cigar back between his teeth, its tip at its brightest.
4) He brings the shotgun back down across his hips in both hands, the wings folding halfway, a mean half-smile.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same shotgun, wings and accessories as the attached reference, nothing added,
nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left. Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a wing ribbon, a coat tail or the shotgun; all five drawn at exactly the same scale
and as large as possible; all of them resting on the same invisible horizontal ground line; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen
from slightly above, the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no muzzle flash, no fire, no smoke, no dust,
no floating symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## 4. Compétences (5 lignes × 5 colonnes) <a id="competences"></a>

Ordre des lignes : Braise au bec · Recul · Coup de crosse · Double détente · Gueule de l'enfer. L'Aura protectrice,
commune aux Drakko, n'a pas d'animation.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> drakko "azrok:Braise au bec" "azrok:Recul" "azrok:Coup de crosse" "azrok:Double détente" "azrok:Gueule de l'enfer"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Azrok, using his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the
character in every frame.

Azrok, a tall, heavy, broad-chested red demon: deep red skin, a square brutal face with a short black beard, thick
black eyebrows and small glowing yellow eyes, two tall sharp red horns rising from his forehead, and a thick cigar
with a glowing orange tip clamped in the corner of his mouth. A long charcoal black coat with a huge jagged upturned
collar, open on his bare red chest (a small orange glow in the middle of the chest), burnt full of ragged holes with
ember-orange edges, its long torn tails down to his ankles; a gold chain on one shoulder; a wide brown belt with two
big pale buckles, a row of pale fangs and a small pale skull at the hip; dark trousers and heavy iron-toed boots.
Huge dark red forearms and hands like cooled lava, with pale spikes at the elbows. On his back, two large wings made
of living black ink: long flat pitch-black torn ribbons that curl and drip, with a few loose black droplets. He
carries an enormous double-barrel pump-action shotgun: two side-by-side barrels glowing orange at the muzzles, a
ribbed brown pump grip, a dark iron body and a big brown wooden stock. He is heavy, calm and contemptuous in every frame.

ROW 1, skill "Ember on the lip": his point-blank shots set the enemy on fire.
1) Idle pose of the reference.
2) He leans forward, the shotgun pushed out at arm's length toward the bottom-right, and draws on his cigar, its tip
   swelling into a bright orange ember.
3) Peak: he fires at point-blank range; a short, wide, jagged orange and yellow muzzle blast bursts from both
   barrels, and a spray of small burning ember shards flies from the cigar into the blast.
4) The blast shrinks to a few orange shards, two small flames left burning on the ground just in front of the
   muzzles.
5) Idle pose, the cigar tip still bright, one small flame dying at his feet.

ROW 2, skill "Recoil": he fires at the ground and the kick throws him two squares away.
1) Idle pose of the reference.
2) He points both barrels straight down at the ground between his feet, knees bent, wings half open.
3) Peak: he fires into the ground; a jagged orange blast and grey faceted smoke shards burst under him and he is
   thrown up and backward, both feet off the ground, his body tilted back, his coat and ink wings streaming forward.
4) Still in the air but coming down, legs reaching for the ground, the shotgun held high in one hand, a few grey
   smoke shards below him.
5) Landed in a low crouch, one hand on the ground, the shotgun across his knee, the cigar still in his mouth.

ROW 3, skill "Stock blow": he clubs an enemy next to him with the stock and knocks it back.
1) Idle pose of the reference.
2) He flips the shotgun around and grips it by the barrels with both hands, the big wooden stock raised behind his
   shoulder like a club.
3) Peak: he swings the stock in a wide horizontal arc toward the bottom-right, his whole body twisted into the blow;
   one bold pale yellow impact star, a flat jagged shape, at the end of the stock.
4) The follow-through: the shotgun past his body on the other side, his weight on the front foot, the impact star
   reduced to three small shards.
5) Idle pose, the shotgun turned back the right way round.

ROW 4, skill "Double trigger": both barrels, one after the other, two separate shots.
1) Idle pose of the reference.
2) He shoulders the shotgun, cheek against the stock, one eye closed, aiming toward the bottom-right.
3) Peak: the first barrel fires: one long jagged orange and yellow muzzle blast from the upper barrel only, the gun
   kicking up slightly.
4) Second shot: the other barrel fires: a second muzzle blast, shorter and redder, from the lower barrel, his
   shoulder pushed back; one small grey smoke shard left over the first barrel.
5) Idle pose, he racks the pump, two small spent shells, flat red shapes, falling beside him.

ROW 5, skill "Mouth of hell": both barrels at once, a fan of hellfire that throws everyone back.
1) Idle pose of the reference.
2) He plants his feet wide and lowers the shotgun to his hip, wings spread wide open, the glow in his chest and the
   muzzles brighter, his teeth bared around the cigar.
3) Peak: both barrels fire together: a huge fan-shaped blast of red, orange and yellow faceted flames opens wide in
   front of the muzzles, shaped like the gaping jaws of a horned demon skull with jagged teeth; the recoil drives
   him backward, his heels digging in, his coat and wings blown back.
4) He has slid one step backward, leaning into the recoil; the fiery jaws broken into scattered flame shards and a
   few black ink droplets.
5) Idle pose, shoulders heaving, two small flames on the ground in front of him and a thin grey smoke shard at each
   muzzle.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same face, same body proportions
and size, same outfit, same colors, same shotgun, wings and accessories as the attached reference image, nothing
added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left.

The skill effects ARE drawn, in the same faceted style: every muzzle blast, flame, ember, smoke shard or impact star
is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur,
no transparency, no gradient. The effects stay attached to the character (shotgun, cigar, the ground right under and
in front of the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio,
highest resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the
five moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five (except the
two airborne frames of row 2). Size the character so that its standing frames fill most of the height of a row. Every
figure entirely visible with a margin, nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Icônes des compétences (6 icônes) <a id="icones"></a>

Joindre quelques icônes Drakko existantes comme référence de style (par exemple
[kalha-2.png](../src/assets/icons/drakko/kalha-2.png) et [mouza-3.png](../src/assets/icons/drakko/mouza-3.png)).
Les six icônes sont ses compétences, dans l'ordre du jeu.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/drakko azrok-1 azrok-2 azrok-3 azrok-4 azrok-5 azrok-6
```

```bash
sips -Z 160 src/assets/icons/drakko/azrok-*.png
```

```text
Game ability icon sheet: exactly 6 square icons arranged in a grid of 3 columns and 2 rows, read left to right and
top to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.
Image format: landscape 3:2.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges, a soft glow only on magical or burning parts; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

Shared palette for this sheet (a red horned demon hunter from hell): deep red skin, charcoal black cloth, dark iron,
brown wood, pale bone, with ember orange and bright yellow fire as the accent.

1) Azrok – Aura protectrice (passive, Drakko: no critical hit against him): a red horned demon head silhouette inside a ring that breaks a six-sided die; charcoal slate background with a thin gold frame.
2) Azrok – Braise au bec (passive: an enemy wounded by his shot at close range catches fire): a thick cigar seen in profile, its tip a bright glowing ember, with a small flame and three ember sparks jumping from the tip; charcoal slate background with a thin gold frame.
3) Azrok – Recul (he fires at the ground and the recoil throws him two squares away): a double-barrel shotgun pointing straight down, an orange blast bursting on the ground under the muzzles, and a bold curved arrow leaping up and away from the blast; deep teal background.
4) Azrok – Coup de crosse (he clubs an adjacent enemy with the stock and knocks it back two squares): the big wooden stock of a shotgun swung like a club, a pale jagged impact star at its end and two short arrows pushing away from the impact; dark brown-red background.
5) Azrok – Double détente (two separate shots, one barrel after the other): the two round muzzles of a double-barrel shotgun seen from the front, side by side, the first one firing a large orange blast and the second a smaller one, with two red shells below; deep crimson background.
6) Azrok – Gueule de l'enfer (a fan of hellfire that burns and throws back everyone in front of him): a wide fan of red and yellow flames opening from two small muzzles at the bottom, shaped like the gaping jaws of a horned demon skull with jagged teeth; dark blood-red background.
```

## 6. Icône du défaut « Fusil au poing » (1 icône) <a id="inne"></a>

Son trait inné : pas d'attaque au corps à corps, il n'attaque qu'au tir. Joindre deux de ses icônes déjà en jeu
([azrok-3.png](../src/assets/icons/drakko/azrok-3.png) et [azrok-5.png](../src/assets/icons/drakko/azrok-5.png)) :
« same icon style, same shotgun ».

```bash
python3 scripts/slice-sheet.py --opaque <image> src/assets/icons/drakko azrok-sansArme
```

```bash
sips -Z 160 src/assets/icons/drakko/azrok-sansArme.png
```

```text
One single square game ability icon, filling the whole image, format 1:1.

Icon style (same as the attached icons): modern flat vector game UI icon, a square with a solid rich colored
background with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges; one
single bold, simple, centered symbol with a strong readable silhouette; flat low-poly faceted shapes with 2 or 3
tones and crisp edges; light, bright symbol on a darker background; readable even when shrunk to 48 pixels; no text,
no letters, no numbers, no words. A thin gold frame around the square, like the other passive icons.

Symbol (a flaw: this hunter never fights hand to hand, he only shoots): a huge dark red clawed demon fist, with pale
spikes on the knuckles, gripping the ribbed brown pump of a double-barrel shotgun seen in three-quarter view, the two
iron barrels pointing toward the upper right with a faint orange glow at the muzzles; behind them, small and dull, a
broken sword snapped in two, its two grey pieces crossed out by one bold diagonal red bar. The shotgun and the fist
are the main subject, large and bright; the broken sword is secondary.

Charcoal slate background (same as the attached passive icons), with a thin gold frame. No pink, no purple.
```

## À faire ensuite

L'animation de marche et de course se fait par faction, voir
[prompts-animations-course.md](prompts-animations-course.md) : Azrok est à ajouter à la planche des Drakko.
