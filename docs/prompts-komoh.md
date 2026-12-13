# Prompts de Komoh, le tambour de guerre des Kawap

Komoh est le septième Kawap : un **dragon de Komodo** humanoïde, Soutien. Sa fiche (Cadence, Langue fourchue,
Battement de marche, Battement de guerre, Roulement final) est dans le jeu.

Slug des fichiers : `kawap/komoh`. Taille voulue : **le plus large et le plus lourd de la faction**, plus massif que
Krimah.

À joindre comme références : [kaliana-se.png](../src/assets/heroes/kawap/kaliana-se.png) (allure et tenue),
[krimah-se.png](../src/assets/heroes/kawap/krimah-se.png) (carrure) et
[gramdah-se.png](../src/assets/heroes/kawap/gramdah-se.png), en précisant : « use the attached images as a reference
for the art style and the faction look, not to copy these characters ». Joins aussi la photo du Komodo : « reference for the animal's skin colors and head (dark speckled scales, orange
throat, yellow eye ring, forked tongue), not for the style ».

Fond magenta, comme pour les autres héros : aucun Kawap ne porte de rose.

## 1. Komoh — Kawap, Soutien (dragon de Komodo) <a id="komoh"></a>

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/kawap komoh-se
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
a simple bold readable silhouette with few large shapes; feathers and fringes drawn as jagged triangular shards; eyes
as bright flat shapes; muted slightly desaturated palette for the body, with a few saturated accents: turquoise
beads and feathers, red wrappings, the burnt orange throat.

Faction look (Kawap, reptilian shamans of wind and lightning, in a Native American plains style): reptile people
standing upright on two legs like a human, with long tails and clawed hands and feet; their clothes and gear use
sandy yellow and cream white, deep indigo blue cloth, dark brown leather, brass and gold, blood-red
wrappings and pale bone; clothes decorated with bold geometric tribal patterns (rows of triangles, zigzags, diamonds)
in red, turquoise and yellow; feathers, beads, fringes and bone charms; turquoise gems as the saturated accent.
No pink, magenta or purple anywhere.

Komoh, the war drummer of the tribe: a Komodo dragon standing upright like a man, the biggest and heaviest of his
people, a mountain of muscle: enormous shoulders and neck, a huge barrel chest, very thick arms and forearms, a broad
heavy belly, short powerful bowed legs with large clawed feet, and a long, very thick, heavy tail resting on the
ground behind him. He is hunched forward under his own weight, head pushed forward and low on a thick neck.
His skin is the real skin of a Komodo dragon, NOT the sandy yellow of the other Kawap: rough beaded scales, dark
charcoal grey and near-black on the arms, hands, legs, back and tail, speckled with small pale yellow and ochre
scales; the throat, chest and belly a warm burnt orange and amber, mottled with darker scales, fading to dull yellow
on the flanks; the head slate grey-blue with black blotches. Long black claws on hands and feet.
A true Komodo dragon head with a strong character: long, wide and flat, a blunt rounded snout with small nostrils at
the tip, a heavy bony brow that gives him a grim, weary, half-lidded stare, a bright yellow ring of wrinkled skin
around each small dark eye, a wide downturned mouth with a few jagged teeth showing at the corner and a thread of
drool, a thick loose folded dewlap of orange skin hanging under the throat, no horns; a very long, thin, forked
yellow tongue flicking far out of his mouth. An old veteran: a long pale scar across the snout and one eye, a notch
missing from the edge of the jaw, a broken claw. White clay war paint in bold bands and rows of dots across his
snout, arms and chest, standing out sharply on the dark scales.
Strapped in front of his belly by a wide dark leather harness crossing his chest and shoulders, an enormous war
drum, as wide as his torso: a deep round wooden body painted with red and turquoise triangles and zigzags, a pale
hide drumhead laced with crisscross leather cords, hung with feathers and bone charms. In each hand, a huge heavy
drum mallet shaped like a war club: a thick wooden shaft wrapped in red cloth, a big round padded leather head, a
tuft of turquoise and white feathers at the base. One mallet is raised high above his shoulder, about to strike, the
other rests on the drumhead.
He wears an indigo blue loincloth with a fringed edge and a geometric border, a wide beaded belt, a heavy collar of
bone and turquoise beads, brass arm rings, leather wrist wraps, and a short row of white and turquoise feathers tied
at the back of his head. Bare clawed feet. He looks calm, heavy and unstoppable.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 2. Poses (5 images) <a id="poses"></a>

Joindre à chaque planche de cette page : [komoh-se.png](../src/assets/heroes/kawap/komoh-se.png), jamais une planche
de faction.

```bash
python3 scripts/pose-sheet.py <planche> kawap komoh
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Komoh, a huge, heavy Komodo dragon standing upright, hunched forward: rough dark charcoal-grey scales
speckled with pale yellow on his arms, legs, back and thick tail, a burnt orange throat, chest and belly, a long flat
slate-grey head with a scar across one eye, a yellow eye ring and a long forked yellow tongue; white clay bands and
dots painted on his snout and arms; a row of white and turquoise feathers at the back of his head, a collar of bone
claws and turquoise beads, studded leather bracers, an indigo fringed loincloth. A very large painted war drum with a
pale hide drumhead is strapped in front of his belly by a wide leather harness, and he holds a huge round-headed
leather drum mallet in each hand.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: he twists his heavy torso and raises both mallets together high behind his right shoulder, his
   head lowered, his tongue pulled in, the drum swinging slightly on its harness.
3) Attack release: both mallets swung down and forward like war clubs toward the bottom-right, well past the drum,
   his whole weight on the front foot, his thick tail lifted off the ground as a counterweight, jaws open.
4) Hurt: pushed half a step backward toward the upper-left, his head turned away and one eye shut, one arm thrown up
   with its mallet, the other hand gripping the rim of the drum to steady it.
5) Knocked out: collapsed forward and to the side, slumped over his own drum which rests on the ground, his arms
   hanging, both mallets fallen beside him, his tongue lolling out, his tail limp.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same drum, mallets and accessories as the reference, nothing added, nothing removed. Same
art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones
per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another. All five poses drawn at
exactly the same scale, resting on the same invisible horizontal ground line, the standing poses filling most of the
height of the image. Every figure entirely visible, with a margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no blood splashes, no motion lines, no speed
streaks, no impact stars, no dust, no sound waves, no floating symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

## 3. Animation de sélection (5 images) <a id="selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> kawap komoh --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Komoh, a huge, heavy Komodo dragon standing upright, hunched forward: rough dark charcoal-grey scales
speckled with pale yellow on his arms, legs, back and thick tail, a burnt orange throat, chest and belly, a long flat
slate-grey head with a scar across one eye, a yellow eye ring and a long forked yellow tongue; white clay bands and
dots painted on his snout and arms; a row of white and turquoise feathers at the back of his head, a collar of bone
claws and turquoise beads, studded leather bracers, an indigo fringed loincloth. A very large painted war drum with a
pale hide drumhead is strapped in front of his belly by a wide leather harness, and he holds a huge round-headed
leather drum mallet in each hand. Draw this same character five times, as the five keyframes of a short "war drum" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He lifts both mallets high above his head, arms spread, chest out, his tongue flicking upward.
3) Climax: both mallets crash down together on the drumhead, his knees bent under the blow, his head thrown forward,
   jaws open in a roar, the feathers of his headdress and of the drum flung upward.
4) The left mallet bounces up off the drumhead while the right one stays pressed on it, his head coming back up.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same drum, mallets and accessories as the attached reference, nothing added,
nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left. Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a mallet, the tail, the tongue or a feather; all five drawn at exactly the same scale
and as large as possible; all of them resting on the same invisible horizontal ground line; every pose entirely
visible, nothing cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen
from slightly above, the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no sound waves, no floating symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## 4. Compétences (5 lignes × 5 colonnes) <a id="competences"></a>

Ordre des lignes : Cadence · Langue fourchue · Battement de marche · Battement de guerre · Roulement final.

```bash
python3 scripts/skill-sheet.py --sans-rose <planche> kawap "komoh:Cadence" "komoh:Langue fourchue" "komoh:Battement de marche" "komoh:Battement de guerre" "komoh:Roulement final"
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Komoh, casting his five skills, one
skill per row, five frames per skill, 25 figures in total. The attached image is the exact reference for the
character in every frame.

Komoh, a huge, heavy Komodo dragon standing upright, hunched forward: rough dark charcoal-grey scales
speckled with pale yellow on his arms, legs, back and thick tail, a burnt orange throat, chest and belly, a long flat
slate-grey head with a scar across one eye, a yellow eye ring and a long forked yellow tongue; white clay bands and
dots painted on his snout and arms; a row of white and turquoise feathers at the back of his head, a collar of bone
claws and turquoise beads, studded leather bracers, an indigo fringed loincloth. A very large painted war drum with a
pale hide drumhead is strapped in front of his belly by a wide leather harness, and he holds a huge round-headed
leather drum mallet in each hand. He is slow, heavy and planted in every frame.

ROW 1, skill "Cadence": his steady drumbeat, which grows stronger every turn.
1) Idle pose of the reference.
2) He raises the right mallet, eyes half closed, counting the beat.
3) Peak: the right mallet strikes the center of the drumhead; one thick golden ring of sound, a flat faceted hoop,
   lies on the ground around his feet, and a smaller one rises from the drumhead.
4) The left mallet strikes in turn, the golden ring on the ground a little wider and thinner.
5) Idle pose, a last thin golden ring fading at his feet.

ROW 2, skill "Forked tongue": he tastes the air and finds hidden enemies.
1) Idle pose of the reference.
2) He stops drumming, lowers both mallets and stretches his neck forward, nostrils wide.
3) Peak: his forked yellow tongue shoots far out in front of him, its two tips spread wide; three small turquoise
   scent wisps, flat jagged ribbons, curl from the air toward the tips of the tongue.
4) The tongue snaps back halfway, his eye wide open and fixed on one point, his head turned slightly.
5) Idle pose, the tongue flicking once more.

ROW 3, skill "March beat": a fast rolling beat that makes his allies run.
1) Idle pose of the reference.
2) He leans over the drum, both mallets low and close to the drumhead.
3) Peak: a quick roll, one mallet up and one down, the drumhead shaking; three turquoise wind ribbons, flat jagged
   shapes, sweep outward from the drum along the ground, each ending in a small arrowhead.
4) The mallets swap, the turquoise ribbons longer and thinner.
5) Idle pose, one short turquoise ribbon left at his feet.

ROW 4, skill "War beat": a heavy slow beat that makes his allies strike harder.
1) Idle pose of the reference.
2) He rears up, both mallets raised wide apart above his head, jaws open.
3) Peak: both mallets slam down together on the drumhead, his knees bent; a burst of red and orange faceted shards
   shaped like a jagged crown flares up from the drumhead, and a thick red ring of sound lies on the ground around him.
4) He holds the mallets pressed on the drumhead, the red crown shrinking to a few shards.
5) Idle pose, two small red shards falling.

ROW 5, skill "Final roll": he spends all his cadence in one last thunderous roll.
1) Idle pose of the reference.
2) He plants his feet wide, lifts his tail, and raises both mallets as high as he can, head thrown back.
3) Peak: a furious blow of both mallets, the drum tilted by the shock; white-blue lightning bolts, flat jagged
   shapes, crack out of the drumhead in all directions, and three golden rings of sound lie stacked on the ground
   around him.
4) He staggers half a step, one mallet bouncing off the drum, a single lightning bolt left, the golden rings broken
   into arcs.
5) Idle pose, bent a little lower, breathing hard, a few golden fragments on the ground.

Rules for the whole sheet. It must be exactly the same character in all 25 frames: same face, same body proportions
and size, same outfit, same colors, same drum, mallets and accessories as the attached reference image, nothing
added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left.

The skill effects ARE drawn, in the same faceted style: every ring of sound, wind ribbon, shard or lightning bolt is
a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay attached to the character (drum, mallets, tongue, the ground right under
the feet) and never reach into another cell. Never use pink, magenta, violet or purple in the effects.

Layout: a strict grid of 5 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio,
highest resolution available. Each row is one skill, in the order above, from top to bottom; the five columns are the
five moments of the same animation, from left to right: 1) start, almost the idle pose of the reference, 2) wind-up,
3) peak, the gesture and the effect at full strength, 4) release, the effect dying down, 5) back to calm, only small
traces of the effect left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure or
effect touches another cell. The character is drawn at exactly the same scale in all 25 frames, and within a row the
five frames rest on the same invisible horizontal ground line, the feet at the same height in all five. Size the
character so that its standing frames fill most of the height of a row. Every figure entirely visible with a margin,
nothing cropped by the edges of the image.

Same camera for all 25 frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Icônes des compétences et du compteur (6 icônes) <a id="icones"></a>

Joindre quelques icônes Kawap existantes comme référence de style (par exemple
[gramdah-1.png](../src/assets/icons/kawap/gramdah-1.png) et [bawal-3.png](../src/assets/icons/kawap/bawal-3.png)).
Les cinq premières sont ses compétences, dans l'ordre du jeu ; la sixième est l'icône du compteur de cadence, sous
le bloc de l'équipe.

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/kawap komoh-1 komoh-2 komoh-3 komoh-4 komoh-5 cadence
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

Shared palette for this sheet (reptile shamans of the plains, Native American style): pale hide, painted wood, red
and turquoise zigzags, white and turquoise feathers, bone, brass, with burnt orange and charcoal for the Komodo.

1) Komoh – Cadence (passive: his aura grows by one square every turn and strengthens the allies inside it): a painted war drum seen from three-quarters above at the center, three concentric golden rings spreading wider and wider around it on the ground; charcoal slate background with a thin gold frame.
2) Komoh – Langue fourchue (passive: he senses invisible enemies inside his aura): the dark scaly snout of a Komodo dragon in profile, its long forked yellow tongue stretched out toward the faint dotted outline of a hidden figure that lights up turquoise; charcoal slate background with a thin gold frame.
3) Komoh – Battement de marche (allies inside the aura move faster): two round-headed drum mallets crossed over a drumhead, with three turquoise wind arrows sweeping forward from it over a pair of clawed footprints; deep teal background.
4) Komoh – Battement de guerre (allies inside the aura strike harder in melee): a single heavy mallet slamming down on a drumhead, a jagged red and orange shockwave bursting from the impact and a raised clenched clawed fist behind it; deep crimson background.
5) Komoh – Roulement final (he spends his cadence so that an ally strikes twice): a war drum struck by two mallets at once, white-blue lightning cracking out of the drumhead, and two identical bright claw slashes side by side above it; dark indigo background.
6) Cadence counter (team gauge icon): a small painted war drum seen from the front with two crossed mallets behind it and one golden ring around it, very simple and bold; burnt orange background with a thin gold frame.
```

## À faire ensuite

L'animation de marche et de course se fait par faction, voir
[prompts-animations-course.md](prompts-animations-course.md) : Komoh est à ajouter à la planche des Kawap.
