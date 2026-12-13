# Prompts de Zefyn, l'aérostier des Gnomes

Zefyn est le septième Gnome : un **aérostier** pendu à un petit ballon dirigeable, Soutien. Sa fiche (Nacelle,
Échange, Caisse larguée, Siphon, Bombardement) est dans le jeu.

Slug des fichiers : `gnome/zefyn`. Taille voulue : **un gnome mince et léger**, de la carrure de Groum ; le ballon
au-dessus de lui le rend plus haut que les autres, sans le rendre plus large.

À joindre comme références de style, en précisant : « use the attached images as a reference for the art style and
the faction look, not to copy these characters » :

- [muryn-se.png](a-joindre/muryn-se.png) (allure et tenue des Gnomes)
- [groum-se.png](a-joindre/groum-se.png) (carrure)
- [fenka-se.png](a-joindre/fenka-se.png)

![](a-joindre/muryn-se.png) ![](a-joindre/groum-se.png) ![](a-joindre/fenka-se.png)

Fond magenta, comme pour les autres héros : aucun Gnome ne porte de rose.

## 1. Zefyn — Gnome, Soutien (aérostier) <a id="zefyn"></a>

```bash
python3 scripts/slice-sheet.py <image> src/assets/heroes/gnome zefyn-se
```

```text
Single character illustration for a fantasy tactics video game: exactly one full-body character, entirely visible
from the top of his balloon to his feet, nothing cropped, in a 3/4 view seen from slightly above, body and face
turned toward the bottom-right of the image. Image format: portrait 3:4.

Art style, to follow exactly (same as the attached references): flat 2D vector illustration in a low-poly faceted
style, every form built from large angular polygonal facets like geometric papercraft; no outlines at all, no line
art, shapes defined only by color; each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a
darker shadow facet) separated by hard straight edges; no gradients, no texture, no noise, no painterly brushwork, no
glow halos; soft light from the upper left, planes facing left are lighter; exaggerated chunky cartoon proportions,
a simple bold readable silhouette with few large shapes; hair, beards and cloth drawn as jagged triangular shards,
rust and stains as small scattered triangular chips; eyes as tiny bright dots; muted slightly desaturated palette
with warm earthy tones, plus one small saturated accent.

Faction look (Gnomes, ingenious mechanical engineers): small gnomes about three heads tall with long pointed ears,
huge long noses, bushy white eyebrows and white or grey beards drawn as jagged triangular shards; dark slate grey
cloth hoods and caps; dark gunmetal steel built like small machines, covered with big round rivets, hex bolts, little
pistons and cogs, with thin glowing orange heat seams between the plates; teal-green tunics and trousers, worn brown
leather straps, brass rings, goggles and lenses; palette of gunmetal grey, slate, teal green, brass and brown
leather; small bright blue crystal lenses and the orange heat seams as accents. No bright blue and no bright red
dominating the costume, and no pink, magenta or purple anywhere.

Zefyn, the aeronaut: a thin, light, wiry old gnome hanging in a leather harness under his own small airship balloon,
the tips of his boots just brushing the ground, as if he weighed almost nothing. A very long pointed nose, big
pointed ears, a calm, sharp, calculating half-smile, a neat white moustache with two long waxed points and a short
pointed white beard, bushy white eyebrows. He wears a brown leather aviator cap with ear flaps and round brass
goggles pushed up on his forehead, with small blue crystal lenses; a long signal-orange scarf, his only saturated
color, flying behind him as one jagged triangular ribbon; a teal-green padded flight jacket with a slate grey fur
collar, teal trousers, thick brown leather gloves and tall laced boots.
The harness: wide brown leather straps with brass buckles crossing his chest and thighs, rising in four taut cables
to the balloon. On his back, a small gunmetal engine block with rivets and a thin orange heat seam, a short brass
exhaust pipe and a three-blade brass propeller behind his shoulders.
The balloon floats directly above his head, close to him, small and stubby: an egg-shaped airship envelope about as
wide as his shoulders are high, made of cream canvas panels stitched together, with two teal-green patches, held in
a cage of riveted copper bands, a copper nose cone at the front and two small canvas tail fins at the back. Under
it hangs a small wooden supply crate on a short hook.
In his left hand, held against his chest, a brass remote control box with three long levers and one small round
dial. In his right hand, a long brass spyglass with a blue crystal lens, pointed toward the bottom-right. On his
belt, two round black bombs with short fuses and a coil of rope.
Never any pink or magenta on the character.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow,
no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

## 2. Poses (5 images) <a id="poses"></a>

Joindre à chaque planche de cette page : [zefyn-se.png](a-joindre/zefyn-se.png), jamais une planche de faction.

```bash
python3 scripts/pose-sheet.py <planche> gnome zefyn
```

```text
Animation pose sheet for a fantasy tactics video game: one character, five poses, a single row.
Use the attached image as the exact character reference: Zefyn, a thin old gnome aeronaut hanging in a leather
harness under a small egg-shaped cream canvas airship balloon caged in copper bands, the tips of his boots brushing
the ground: a very long pointed nose, pointed ears, a waxed white moustache and a short pointed white beard, a brown
leather aviator cap with brass goggles, a long signal-orange scarf, a teal-green flight jacket with a slate fur
collar, a small gunmetal engine with a brass propeller on his back, a brass lever remote control in his left hand and
a long brass spyglass in his right hand, two round black bombs on his belt, a small wooden crate hanging under the
balloon.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio.
From left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.
1) Idle: exactly the pose of the reference image.
2) Attack wind-up: he pulls his right arm far back, the folded spyglass held like a short club, his body twisted,
   his legs tucked up under him, the balloon tilted backward.
3) Attack release: he swings forward on his cables like a pendulum and strikes with the spyglass toward the
   bottom-right, both legs kicked forward, the balloon tilted forward, the scarf snapping behind him.
4) Hurt: knocked backward toward the upper-left, spinning half a turn in his harness, one hand clutching a cable,
   the remote control held tight against his chest, the goggles fallen over one eye, the balloon dented on one side.
5) Knocked out: the balloon half deflated and sagging on the ground behind him, its copper bands bent, the gnome
   sitting slumped on the ground among the slack cables, his head down, the spyglass and the remote fallen beside him.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same balloon, harness, engine and accessories as the reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or
3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the figures; no figure touches or overlaps another, not even the balloon or
the scarf. All five poses drawn at exactly the same scale, resting on the same invisible horizontal ground line, the
upright poses (balloon included) filling most of the height of the image. Every figure entirely visible, with a
margin, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, turned toward the right and bottom-right of the image,
never mirrored toward the left, never seen from behind.

No visual effects at all: no sparks, no slashes of light, no smoke, no steam, no motion lines, no speed streaks, no
impact stars, no dust, no floating symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

## 3. Animation de sélection (5 images) <a id="selection"></a>

```bash
node scripts/signature-sheet.mjs <planche> gnome zefyn --images 5 --ms 150 --tenir 3:3
```

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Zefyn, a thin old gnome aeronaut hanging in a leather harness under a small egg-shaped cream canvas airship balloon
caged in copper bands, the tips of his boots brushing the ground: a very long pointed nose, pointed ears, a waxed
white moustache and a short pointed white beard, a brown leather aviator cap with brass goggles, a long signal-orange
scarf, a teal-green flight jacket with a slate fur collar, a small gunmetal engine with a brass propeller on his
back, a brass lever remote control in his left hand and a long brass spyglass in his right hand, two round black
bombs on his belt, a small wooden crate hanging under the balloon. Draw this same character five times, as the five
keyframes of a short "taking a bearing" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He rises a little: his boots leave the ground by a hand's width, his knees bend, and he pulls his goggles down
   over his eyes with the back of his right hand.
3) Climax: at the top of his hop he stretches the spyglass out to its full length toward the bottom-right, one eye
   pressed to it, his left thumb pushing a lever of the remote control all the way forward, the scarf flung straight
   out behind him, the balloon tilted slightly forward.
4) He lowers the spyglass and gives a small satisfied nod, sinking back down, his boots almost on the ground.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same balloon, harness, engine and accessories as the attached reference, nothing
added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no
outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from
the upper left. Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. He stays above the same spot (he does not
drift away): the balloon keeps the same horizontal position in all five poses.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the balloon, the spyglass or the scarf; all five drawn at exactly the same scale and as
large as possible; all of them above the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no steam, no smoke, no dust, no floating
symbols (effects are added later by the game engine).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## 4. Compétences (5 planches, une par compétence) <a id="competences"></a>

Même format que l'animation de sélection : **une seule rangée de 5 poses par planche**, donc une planche par
compétence. Chaque pose fait alors ~600 px de haut (contre ~290 px sur une planche de 3 lignes) : c'est ce qui la
rend nette en jeu. Joindre [zefyn-se.png](a-joindre/zefyn-se.png) à chacune.

![](a-joindre/zefyn-se.png)

### 4.1 Nacelle

```bash
node scripts/signature-sheet.mjs <planche> gnome zefyn --images 5 --competence "Nacelle" --sans-rose
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Zefyn, casting his skill "Gondola",
shown five times in one row, the five moments of the same animation. The attached image is the exact reference for
the character in every frame.

Zefyn, a thin old gnome aeronaut hanging in a leather harness under a small egg-shaped cream canvas airship balloon
caged in copper bands, the tips of his boots brushing the ground: a very long pointed nose, pointed ears, a waxed
white moustache and a short pointed white beard, a brown leather aviator cap with brass goggles, a long signal-orange
scarf, a teal-green flight jacket with a slate fur collar, a small gunmetal engine with a brass propeller on his
back, a brass lever remote control in his left hand and a long brass spyglass in his right hand, two round black
bombs on his belt, a small wooden crate hanging under the balloon. He is light, precise and unhurried in every frame.

The skill: his balloon lifts him over low obstacles and other fighters. The five frames, from left to right:
1) Idle pose of the reference.
2) He pushes a lever of the remote control; the propeller blades blur into a flat brass disc.
3) Peak: he hangs a full body height above the ground, legs tucked up, the balloon swollen and tilted forward; two
   short puffs of white steam, flat faceted cloud shapes, jet backward from the exhaust pipe.
4) He comes back down, legs stretching toward the ground, one small steam puff left behind him.
5) Idle pose, the propeller still.

Rules. It must be exactly the same character in all five frames: same face, same body proportions
and size, same outfit, same colors, same balloon, harness, engine and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every steam puff, arrow, star, target mark or smoke ribbon is
a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay close to the character (balloon, harness, the ground right in front of
his feet) and never touch the next figure. Never use pink, magenta, violet or purple in the effects.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio, highest
resolution available. The five figures are evenly spaced, with wide empty magenta gaps between them, so that no
figure or effect touches the next one. The character is drawn at exactly the same scale in all five frames, as tall
as the image allows with a small margin, and the five frames share the same invisible horizontal ground line. Every
figure entirely visible, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### 4.2 Échange

```bash
node scripts/signature-sheet.mjs <planche> gnome zefyn --images 5 --competence "Échange" --sans-rose
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Zefyn, casting his skill "Swap",
shown five times in one row, the five moments of the same animation. The attached image is the exact reference for
the character in every frame.

Zefyn, a thin old gnome aeronaut hanging in a leather harness under a small egg-shaped cream canvas airship balloon
caged in copper bands, the tips of his boots brushing the ground: a very long pointed nose, pointed ears, a waxed
white moustache and a short pointed white beard, a brown leather aviator cap with brass goggles, a long signal-orange
scarf, a teal-green flight jacket with a slate fur collar, a small gunmetal engine with a brass propeller on his
back, a brass lever remote control in his left hand and a long brass spyglass in his right hand, two round black
bombs on his belt, a small wooden crate hanging under the balloon. He is light, precise and unhurried in every frame.

The skill: he trades places with another fighter. The five frames, from left to right:
1) Idle pose of the reference.
2) He tucks the spyglass under his arm and grips two levers of the remote control, one in each hand, eyes narrowed.
3) Peak: he throws the two levers in opposite directions, arms crossed; two thick curved teal arrows, flat faceted
   shapes, circle around him on the ground, chasing each other like a rotation symbol, with a ring of small brass
   cog teeth between them.
4) His arms uncross, the two teal arrows thinner and half faded, a few brass cog teeth scattered at his feet.
5) Idle pose, one small teal arrowhead left on the ground.

Rules. It must be exactly the same character in all five frames: same face, same body proportions
and size, same outfit, same colors, same balloon, harness, engine and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every steam puff, arrow, star, target mark or smoke ribbon is
a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay close to the character (balloon, harness, the ground right in front of
his feet) and never touch the next figure. Never use pink, magenta, violet or purple in the effects.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio, highest
resolution available. The five figures are evenly spaced, with wide empty magenta gaps between them, so that no
figure or effect touches the next one. The character is drawn at exactly the same scale in all five frames, as tall
as the image allows with a small margin, and the five frames share the same invisible horizontal ground line. Every
figure entirely visible, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### 4.3 Caisse larguée

```bash
node scripts/signature-sheet.mjs <planche> gnome zefyn --images 5 --competence "Caisse larguée" --sans-rose
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Zefyn, casting his skill "Dropped crate",
shown five times in one row, the five moments of the same animation. The attached image is the exact reference for
the character in every frame.

Zefyn, a thin old gnome aeronaut hanging in a leather harness under a small egg-shaped cream canvas airship balloon
caged in copper bands, the tips of his boots brushing the ground: a very long pointed nose, pointed ears, a waxed
white moustache and a short pointed white beard, a brown leather aviator cap with brass goggles, a long signal-orange
scarf, a teal-green flight jacket with a slate fur collar, a small gunmetal engine with a brass propeller on his
back, a brass lever remote control in his left hand and a long brass spyglass in his right hand, two round black
bombs on his belt, a small wooden crate hanging under the balloon. He is light, precise and unhurried in every frame.

The skill: he drops a heavy crate to block the way. The five frames, from left to right:
1) Idle pose of the reference.
2) He looks up at the crate hanging under his balloon and raises his right hand toward the hook's release cord.
3) Peak: he yanks the cord; the wooden crate, banded with copper and stamped with a brass cog, has left its hook and
   is falling in front of him toward the bottom-right, tilted, a short rope trailing above it.
4) The crate has landed upright on the ground in front of him, with four small triangular dust chips around its
   base; the balloon, lighter, bobs upward and pulls him onto his toes.
5) Idle pose, the crate standing in front of him, the hook under the balloon empty.

Rules. It must be exactly the same character in all five frames: same face, same body proportions
and size, same outfit, same colors, same balloon, harness, engine and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every steam puff, arrow, star, target mark or smoke ribbon is
a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay close to the character (balloon, harness, the ground right in front of
his feet) and never touch the next figure. Never use pink, magenta, violet or purple in the effects.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio, highest
resolution available. The five figures are evenly spaced, with wide empty magenta gaps between them, so that no
figure or effect touches the next one. The character is drawn at exactly the same scale in all five frames, as tall
as the image allows with a small margin, and the five frames share the same invisible horizontal ground line. Every
figure entirely visible, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### 4.4 Siphon

```bash
node scripts/signature-sheet.mjs <planche> gnome zefyn --images 5 --competence "Siphon" --sans-rose
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Zefyn, casting his skill "Siphon",
shown five times in one row, the five moments of the same animation. The attached image is the exact reference for
the character in every frame.

Zefyn, a thin old gnome aeronaut hanging in a leather harness under a small egg-shaped cream canvas airship balloon
caged in copper bands, the tips of his boots brushing the ground: a very long pointed nose, pointed ears, a waxed
white moustache and a short pointed white beard, a brown leather aviator cap with brass goggles, a long signal-orange
scarf, a teal-green flight jacket with a slate fur collar, a small gunmetal engine with a brass propeller on his
back, a brass lever remote control in his left hand and a long brass spyglass in his right hand, two round black
bombs on his belt, a small wooden crate hanging under the balloon. He is light, precise and unhurried in every frame.

The skill: he drains an enemy's critical hits and takes them for himself. The five frames, from left to right:
1) Idle pose of the reference.
2) He unhooks a ribbed dark hose with a brass funnel nozzle from his belt and aims the nozzle toward the bottom-right.
3) Peak: he cranks a small brass handle on his engine; four bright golden four-pointed stars, flat faceted shapes,
   fly in a curved line from the bottom-right edge of the cell into the funnel, the hose bulging where a star passes.
4) The last golden star enters the funnel; a small glass gauge tube on his engine is now full of golden light.
5) Idle pose, the hose back on his belt, one tiny golden star above the gauge.

Rules. It must be exactly the same character in all five frames: same face, same body proportions
and size, same outfit, same colors, same balloon, harness, engine and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every steam puff, arrow, star, target mark or smoke ribbon is
a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay close to the character (balloon, harness, the ground right in front of
his feet) and never touch the next figure. Never use pink, magenta, violet or purple in the effects.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio, highest
resolution available. The five figures are evenly spaced, with wide empty magenta gaps between them, so that no
figure or effect touches the next one. The character is drawn at exactly the same scale in all five frames, as tall
as the image allows with a small margin, and the five frames share the same invisible horizontal ground line. Every
figure entirely visible, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### 4.5 Bombardement

```bash
node scripts/signature-sheet.mjs <planche> gnome zefyn --images 5 --competence "Bombardement" --sans-rose
```

```text
Skill animation sheet for a fantasy tactics video game: one single character, Zefyn, casting his skill "Bombing",
shown five times in one row, the five moments of the same animation. The attached image is the exact reference for
the character in every frame.

Zefyn, a thin old gnome aeronaut hanging in a leather harness under a small egg-shaped cream canvas airship balloon
caged in copper bands, the tips of his boots brushing the ground: a very long pointed nose, pointed ears, a waxed
white moustache and a short pointed white beard, a brown leather aviator cap with brass goggles, a long signal-orange
scarf, a teal-green flight jacket with a slate fur collar, a small gunmetal engine with a brass propeller on his
back, a brass lever remote control in his left hand and a long brass spyglass in his right hand, two round black
bombs on his belt, a small wooden crate hanging under the balloon. He is light, precise and unhurried in every frame.

The skill: he marks a zone, and the bomb falls one turn later. The five frames, from left to right:
1) Idle pose of the reference.
2) He raises the spyglass to his eye and points two fingers of his left hand at the ground far in front of him.
3) Peak: he hurls a small smoking brass marker flare to the ground in front of him; where it lands, a square target
   mark, four thick orange-red corner brackets with a cross in the middle, flat faceted shapes, is painted on the
   ground, and a thin column of orange signal smoke, a flat jagged ribbon, rises from it.
4) He takes one of the round black bombs from his belt, its short fuse lit with a tiny orange flame, and holds it up
   beside the balloon, looking at the target mark, which is still on the ground.
5) Idle pose, the bomb hooked under the balloon where the crate was, the orange target mark still on the ground.

Rules. It must be exactly the same character in all five frames: same face, same body proportions
and size, same outfit, same colors, same balloon, harness, engine and accessories as the attached reference image,
nothing added, nothing removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted
style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft
light from the upper left.

The skill effects ARE drawn, in the same faceted style: every steam puff, arrow, star, target mark or smoke ribbon is
a solid opaque faceted shape with sharp edges, 2 or 3 flat tones; no soft glow, no halo, no blur, no motion blur, no
transparency, no gradient. The effects stay close to the character (balloon, harness, the ground right in front of
his feet) and never touch the next figure. Never use pink, magenta, violet or purple in the effects.

Layout: one single horizontal row of five figures. Image format: wide landscape with a 4:1 aspect ratio, highest
resolution available. The five figures are evenly spaced, with wide empty magenta gaps between them, so that no
figure or effect touches the next one. The character is drawn at exactly the same scale in all five frames, as tall
as the image allows with a small margin, and the five frames share the same invisible horizontal ground line. Every
figure entirely visible, nothing cropped by the edges of the image.

Same camera for all five frames: the 3/4 view of the reference, seen from slightly above, the character turned toward
the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 5. Icônes des compétences et de l'état (6 icônes) <a id="icones"></a>

Joindre deux icônes de Gnomes comme référence de style :
[icone-groum-1.png](a-joindre/icone-groum-1.png) et [icone-fenka-1.png](a-joindre/icone-fenka-1.png).

![](a-joindre/icone-groum-1.png) ![](a-joindre/icone-fenka-1.png)

Les cinq premières sont ses compétences, dans l'ordre du jeu ; la sixième est l'icône de l'état « Siphonné », posée
sur le héros ennemi visé (en attendant, le jeu montre l'icône « critique en baisse »).

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/gnome zefyn-1 zefyn-2 zefyn-3 zefyn-4 zefyn-5 siphon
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

Shared palette for this sheet (gnome steam engineers): gunmetal steel with rivets, brass and copper, cream canvas,
teal green, brown leather, with signal orange and small blue crystal lenses as accents. No pink or purple.

1) Zefyn – Nacelle (passive: his balloon carries him over low obstacles and other fighters): a small egg-shaped cream canvas airship caged in copper bands, a tiny harness hanging under it, floating above a low wooden barrier with a dotted arc passing over it; slate blue-grey background with a thin gold frame.
2) Zefyn – Échange (he swaps places with an ally or an enemy): two bold curved arrows chasing each other in a circle, one teal and one orange, around a small brass cog, each arrowhead pointing at a simple round pawn; deep teal background.
3) Zefyn – Caisse larguée (he drops a crate that blocks movement and sight): a sturdy wooden crate banded with copper, stamped with a brass cog, falling straight down from a hook with a short rope, a small impact shadow under it; warm brown background.
4) Zefyn – Siphon (he drains an enemy's critical hits): a brass funnel with a ribbed hose swallowing three bright golden four-pointed stars that curve into it; dark petrol blue background.
5) Zefyn – Bombardement (he marks a zone, the bomb falls one turn later): a round black bomb with a lit orange fuse falling toward a square orange target mark made of four corner brackets, a small brass clock hand beside the bomb; deep rust red background.
6) Siphoned (state icon on the drained enemy): one large golden four-pointed star cracked in two, a thin brass hose coiled around it pulling a small piece away, very simple and bold; dark petrol blue background.
```

## 6. La caisse sur le plateau (1 image) <a id="caisse"></a>

La caisse larguée est aujourd'hui dessinée à la main sur le plateau. Avec cette image, je la remplacerai par un
décor peint (il me faudra brancher l'image dans le plateau à sa réception).

```text
Single game prop for a fantasy tactics video game: exactly one object, a supply crate dropped from an airship, seen
in a 3/4 isometric view from slightly above, entirely visible, nothing cropped. Image format: square 1:1.

Same art style as the attached references: flat 2D vector illustration in a low-poly faceted style, no outlines, 2
or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper
left.

The crate: a sturdy cube of warm brown wooden planks, taller than a gnome's waist, its edges and corners bound in
riveted copper bands, a round brass cog emblem stamped on the two visible sides, a brass hook ring on top with a
short length of frayed rope, one corner slightly crushed from the fall with two small triangular wood chips beside it.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no
contact shadow, no scenery, no text, no labels, no frame, no watermark.
```

## 7. Les deux autres caisses (1 image, 2 caisses) <a id="caisses"></a>

Trois caisses, une de chaque sorte en jeu ; chacune donne un bonus aux alliés postés contre elle. La caisse déjà
installée (rouage de laiton) est la **caisse de munitions** (+1 dégât) ; restent la **caisse d'assaut** (+1 dé au
corps à corps) et la **caisse de visée** (+1 dé au tir).
Joindre [caisse-larguee.png](a-joindre/caisse-larguee.png) : même taille, même angle, même style.

![](a-joindre/caisse-larguee.png)

```bash
python3 scripts/slice-sheet.py <planche> src/assets/tiles/gnome caisse-melee caisse-tir
```

```text
Two game props for a fantasy tactics video game: exactly two supply crates dropped from an airship, side by side on
one row with a wide empty gap between them, each seen in the same 3/4 isometric view from slightly above as the
attached reference crate, entirely visible, nothing cropped. Image format: landscape 2:1.

Same art style as the attached reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2
or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper
left.

Both crates are the same cube, the same size and the same proportions as the reference crate, with the same brass
hook ring on top and the same short length of frayed rope. Only the materials and the emblem change, so that the
three crates are told apart at a glance, even very small.

LEFT, the melee crate: dark gunmetal steel plates riveted over the wood instead of copper bands, heavy steel corner
caps, one bold signal-red painted stripe running around the crate, and on the two visible sides a large emblem of
two crossed brass hammers.

RIGHT, the marksman crate: pale cream wooden planks bound in teal-green painted metal bands, brass corner caps, and
on the two visible sides a large emblem of a brass crosshair, a ring with four short ticks and a small blue crystal
lens in its centre.

Isolated on a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no
contact shadow, no scenery, no text, no labels, no frame, no watermark. No pink or purple on the crates.
```

## 8. Les caisses qui éclatent (3 lignes × 5 images) <a id="eclats"></a>

Jouée quand une caisse est brisée (corps à corps ou dégâts de zone), comme l'éclat du corail. Joindre les trois
caisses : [caisse-larguee.png](a-joindre/caisse-larguee.png), [caisse-melee.png](a-joindre/caisse-melee.png) et
[caisse-tir.png](a-joindre/caisse-tir.png).

![](a-joindre/caisse-larguee.png) ![](a-joindre/caisse-melee.png) ![](a-joindre/caisse-tir.png)

```bash
python3 scripts/fx-sheet.py <planche> 5 caisse-eclat caisse-melee-eclat caisse-tir-eclat
```

```text
Effect animation sheet for a fantasy tactics video game: three supply crates bursting apart, one crate per row,
five frames per crate, 15 images in total. The attached images are the exact references for the three crates.

Same art style as the attached reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2
or 3 flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper
left.

ROW 1: the wooden crate bound in copper bands with a brass cog emblem.
ROW 2: the gunmetal steel crate with a red stripe and a crossed brass hammers emblem.
ROW 3: the cream crate bound in teal-green bands with a brass crosshair emblem.

The five frames of each row, from left to right, the same animation for the three crates:
1) The intact crate, exactly as in its reference, with one thin jagged crack across its front side.
2) The crate bulges and splits: the planks open along the cracks, the bands snap, the hook ring jumps up.
3) Peak: the crate bursts; planks, band pieces, corner caps and the emblem fly outward in every direction as flat
   faceted shards, with a compact burst of cream and pale grey steam puffs in the centre.
4) The shards fall back and lie scattered on the ground around the centre, the steam thinning into two small puffs.
5) Only a few small shards and one corner cap left on the ground, almost nothing.

Every shard and steam puff is a solid opaque faceted shape with sharp edges, 2 or 3 flat tones: no soft glow, no
halo, no blur, no motion blur, no transparency, no fire. Never use pink, magenta, violet or purple.

Layout: a strict grid of 3 rows and 5 columns of equal cells. Image format: landscape 3:2, highest resolution
available. Wide empty magenta gaps between the columns and a wide empty magenta band between the rows; no shard
reaches into another cell. The crate is at exactly the same scale and at the same place in its cell in all 15
images, the same 3/4 isometric view from slightly above as the references, and the burst stays centred on it.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 9. Icônes des caisses (4 icônes) <a id="icones-caisses"></a>

Trois icônes pour choisir la caisse à larguer, et une pour le passif « Détonateur », sixième compétence de Zefyn
(d'où son nom de fichier `zefyn-6`). Joindre [icone-groum-1.png](a-joindre/icone-groum-1.png) et
[icone-fenka-1.png](a-joindre/icone-fenka-1.png).

```bash
python3 scripts/slice-sheet.py --opaque <planche> src/assets/icons/gnome caisse-melee caisse-tir caisse-degats zefyn-6
```

```text
Game ability icon sheet: exactly 4 square icons arranged in a grid of 2 columns and 2 rows, read left to right and
top to bottom, all the same size, separated by wide pure black (#000000) gutters, nothing touching or overlapping.
Image format: square 1:1.

Icon style, identical for every icon: modern flat vector game UI icon, a square with a solid rich colored background
(the color given for each icon) with a very subtle radial lighter glow behind the symbol and a slight darker vignette at the edges;
one single bold, simple, centered symbol with a strong readable silhouette that clearly shows what the ability does;
flat shapes with 2 or 3 tones and crisp edges; light, bright symbol on a darker background;
readable even when shrunk to 48 pixels; no text, no letters, no numbers, no words, no border except where a thin gold frame is asked.
Icon backgrounds are rich mid-tone colors, never pure black.

Shared palette for this sheet (gnome steam engineers): gunmetal steel with rivets, brass and copper, cream canvas,
teal green, brown leather, with signal orange and small blue crystal lenses as accents. No pink or purple.

1) Melee crate (allies near it hit harder in close combat): a gunmetal steel crate with a red stripe, two large crossed brass hammers in front of it, a small upward chevron above; deep rust red background.
2) Marksman crate (allies near it shoot better): a cream crate bound in teal-green bands, a large brass crosshair with a blue crystal lens in front of it, a small upward chevron above; deep teal background.
3) Damage crate (allies near it deal one more damage): a wooden crate bound in copper with a brass cog, a bold orange four-pointed impact burst in front of it, a small upward chevron above; warm brown background.
4) Zefyn – Détonateur (passive: from anywhere, he blows up one of his own crates for free, to drop it elsewhere): a brass detonator box with a T-shaped plunger handle pushed down by a brown leather glove, a short sparking wire leading to a small wooden crate bursting into a few flat shards; slate blue-grey background with a thin gold frame.
```

## À faire ensuite

L'animation de marche et de course se fait par faction, voir
[prompts-animations-course.md](prompts-animations-course.md) : Zefyn est à ajouter à la planche des Gnomes.

La zone marquée par le Bombardement est elle aussi dessinée à la main (losanges en pointillés et croix de visée).
Une boucle peinte peut la remplacer : elle s'ajoute à la planche des boucles de zones, sous le nom `cible-bombe`.
