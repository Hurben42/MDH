# Animations de sélection : une planche de 5 poses par héros

L'animation que le héros joue **sur le plateau** : à son activation, puis au hasard au repos. L'écran de sélection et la
fiche du héros gardent l'illustration fixe `-se` (l'animation, agrandie, y paraissait saccadée).
Ces planches remplacent celle de 30 images d'Hönur, trop floue : des images
interpolées (vidéo) lissent la fourrure et fondent les arêtes du style low-poly.

Méthode retenue, la même que les poses de combat (`prompts-personnages.md` § 6), qui donne des images nettes :

- **une planche par héros, 5 poses sur une ligne**, générée d'un coup avec l'image validée du héros jointe
  (`src/assets/heroes/<faction>/<héros>-se.png`) : au-delà de 5, le générateur ne garde plus le personnage identique ;
- **pose 1 = la référence telle quelle**, pose 5 = presque la référence (la boucle revient à la pose 1 sans à-coup),
  **pose 3 = le sommet du geste**, que le jeu tient plus longtemps ;
- fond magenta, format 3:1, **la plus haute résolution proposée**, chaque pose aussi grande que possible ;
- aucun effet dessiné (magie, fumée, éclairs, poussière) : le geste seul.

Chaque prompt ci-dessous est **complet** (le bloc du héros et les règles communes sont déjà réunis) : un seul
copier-coller par héros, avec son image `-se` jointe.

Intégration, une commande par héros (la planche est détourée, découpée, calée sur les pieds, encodée) :

```bash
node scripts/signature-sheet.mjs <planche> <faction> <héros> --images 5 --ms 150 --tenir 3:3
```

Lecture : poses 1 · 2 · 3 · 3 · 3 · 4 · 5, environ 1 s, puis retour au repos. `--ms` règle la vitesse (130 pour un
héros vif, 180 pour un colosse) ; `--echelle 2:0.96` corrige une pose dessinée un peu trop grande. Le résultat est
`src/assets/heroes/<faction>/anim/<héros>-selection-7-150ms.webp` : le plateau l'utilise aussitôt.



## Sommaire

- **Scribs** : [Sukel](#sukel) · [Kujom](#kujom) · [Koav](#koav) · [Blac](#blac) · [Oka](#oka)
- **Nalga** : [Aata](#aata) · [Hunapo](#hunapo) · [Marama](#marama) · [Kraama](#kraama) · [Vanatü](#vanatu)
- **Nain** : [Faria](#faria) · [Baldur](#baldur) · [Thorak](#thorak) · [Frym](#frym) · [Merlo](#merlo)
- **Kawap** : [Gramdah](#gramdah) · [Kaliana](#kaliana) · [Bawal](#bawal) · [Krimah](#krimah) · [Séí](#sei)
- **Gnome** : [Muryn](#muryn) · [Berim](#berim) · [Duna](#duna) · [Brumin](#brumin) · [Groum](#groum)
- **Elfe** : [Malfuri](#malfuri) · [Nerdaël](#nerdael) · [Galmir](#galmir) · [Wyrn](#wyrn) · [Elowen](#elowen)
- **Drakko** : [Trakna](#trakna) · [Jikh](#jikh) · [Brakkar](#brakkar) · [Kalha](#kalha) · [Flink](#flink)
- **Dévian** : [Hönur](#honur) · [Virgil](#virgil) · [Frigg](#frigg) · [Ulf](#ulf) · [Stig](#stig)
- **Nécro** : [Alfred](#alfred) · [Herni](#herni) · [Slam](#slam) · [Philipp](#philipp) · [Oktav](#oktav)
- **Hexapoda** : [Akito](#akito) · [Shinzu](#shinzu) · [Jindo](#jindo) · [Wagu](#wagu) · [Sono](#sono)

---

## Scribs

### Sukel

Mage · capitaine · animation « scribbled curse » · image à joindre : `references-selection/scribs-sukel.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Sukel, a feathered swamp sorcerer with white feathers, a staff and an open scroll. Draw this same character five
times, as the five keyframes of a short "scribbled curse" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He lifts the open scroll close to his face and scribbles on it with the tip of his staff, head bent over it.
3) Climax: he thrusts the open scroll high in front of him toward the bottom-right as if reading a curse aloud, beak
   wide open, staff raised in the other hand, feathers ruffled.
4) He lowers the scroll and gives a small mocking bow, staff held across his body.
5) Almost the reference pose again, straightening up, scroll and staff coming back to their places.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Kujom

Archer · animation « hawk's eye » · image à joindre : `references-selection/scribs-kujom.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Kujom, a falcon-headed archer with brown feathers, a bow and his white eagle. Draw this same character five times,
as the five keyframes of a short "hawk's eye" animation, from left to right. The white eagle is present in every pose:
1) Exactly the pose of the reference image, unchanged.
2) He nocks an arrow and lifts the bow, head turned sharply as if spotting prey, the eagle raising its wings.
3) Climax: bow fully drawn, arrow aimed toward the bottom-right, eye narrowed, the eagle with its wings spread wide.
4) He lowers the bow without shooting, the eagle folding its wings, his head tilted proudly.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Koav

Chasseur · animation « bad omen » · image à joindre : `references-selection/scribs-koav.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Koav, a sly black-feathered hunter with a snake coiled on his arm. Draw this same character five times, as the five
keyframes of a short "bad omen" animation, from left to right. The snake stays coiled on his arm in every pose:
1) Exactly the pose of the reference image, unchanged.
2) He crouches low and glances sideways with a sneaky look, the snake arm pulled close to his chest.
3) Climax: he thrusts the snake arm forward toward the bottom-right, the snake rearing with its mouth wide open,
   his other hand spread, a wicked grin.
4) He pulls the arm back and strokes the snake's head with a finger, shoulders shaking with a silent laugh.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Blac

Mage · animation « final period » · image à joindre : `references-selection/scribs-blac.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Blac, a tiny hunched scribe under a hooded cloak of blue-black crow feathers, with a long bone beak mask, a small
notebook, a black feather quill and a tall pack of papyrus scrolls on his back. Draw this same character five times,
as the five keyframes of a short "final period" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He opens the notebook wide in one hand and lifts the quill, peering at the page over his beak.
3) Climax: he slashes a big stroke across the page with the quill, his whole little body twisting with the gesture,
   the cloak of feathers flaring.
4) He stabs the quill down onto the page to put the final period, head nodding sharply.
5) He snaps the notebook shut and settles back almost into the reference pose.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Oka

Assassin · animation « silent verdict » · image à joindre : `references-selection/scribs-oka.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Oka, a tall slender swordsman with a white barn-owl mask, a mantle of white owl feathers with four long tail feathers,
a small marble tablet on his chest and a thin curved sword held in a reverse grip. Draw this same character five
times, as the five keyframes of a short "silent verdict" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He sinks into a low crouch, the reverse-grip sword drawn back along his forearm, the owl mask tilted.
3) Climax: a swift reverse-grip slash across his body toward the bottom-right, the mantle spread like wings, the four
   tail feathers fanned out.
4) He rises, the blade held flat behind him, his owl head turned almost sideways in a slow owl-like tilt.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## Nalga

### Aata

Tank · capitaine · animation « ancient howl » · image à joindre : `references-selection/nalga-aata.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Aata, the huge bearded merman with a crown and a trident. Draw this same character five times, as the five keyframes
of a short "ancient howl" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He plants the trident beside him and fills his huge chest, head lowered, shoulders rising.
3) Climax: he raises the trident high above his crowned head with one arm, the other fist clenched, mouth wide open
   in a deep roar, beard flung forward.
4) He slams the butt of the trident down at his side, chin up, a proud and menacing look.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Hunapo

Guerrier · animation «  » · image à joindre : `references-selection/nalga-hunapo.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Hunapo, the hammerhead shark-man with a trident. Draw this same character five times, as the five keyframes of a short
"blood frenzy" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He crouches, the trident drawn back, his hammer-shaped head swaying to one side as if smelling blood.
3) Climax: he lunges his upper body forward toward the bottom-right, jaws wide open showing all his teeth, the trident
   thrust out at arm's length.
4) He snaps back upright and shakes his hammer head from side to side, the trident held across his chest.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Marama

Assassin · animation «  » · image à joindre : `references-selection/nalga-marama.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Marama, the naga woman with two curved blades. Draw this same character five times, as the five keyframes of a short
"shadow ambush" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She coils lower on her tail, both blades crossed in front of her face, eyes narrowed above them.
3) Climax: she rises tall on her coiled tail, both blades spread wide to the sides, hissing with her mouth open.
4) She sways back down, one blade pointed toward the bottom-right, the other held behind her, a cruel smile.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Kraama

Assassin · animation «  » · image à joindre : `references-selection/nalga-kraama.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Kraama, a small lean red-skinned sea creature with a tail instead of legs, bald, with a pirate eye patch, scallop
shell pauldrons and two huge shark-bone claw blades. Draw this same character five times, as the five keyframes of a
short "abyssal dance" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She sways low to one side on her tail, both claw blades drawn back like a dancer.
3) Climax: a spinning dance pose, her body twisted, both claw blades swept wide in a full arc, tail curled under her.
4) She ends the turn with the two claw blades crossed in front of her, scraping one against the other, a sly grin.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Vanatü

Tank · animation «  » · image à joindre : `references-selection/nalga-vanatu.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Vanatü, a colossal grey sea monster leaning on two enormous fists, with a reef of coral, rock and kelp on its back,
coral horns and a short thick whale tail. Draw this same character five times, as the five keyframes of a short
"tide surge" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) It lifts one huge fist off the ground and rears its upper body back, the reef on its back rising.
3) Climax: both enormous fists pounding the ground in front of it, head thrust forward in a roar, coral horns lowered.
4) It pushes itself back up, swinging its short whale tail to one side.
5) Almost the reference pose again, leaning on its two fists.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## Nains

Chaque bloc rappelle les proportions de nain : sans ce rappel, le générateur allonge les personnages en action.

### Faria

Guerrier · capitaine · animation « oracle of the Bear » · image à joindre : `references-selection/nain-faria.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Faria, a short and very wide dwarf woman with thick platinum-blond braids, a brown bear pelt worn as a hooded cloak,
ivory plate armor with gold trim, a massive square stone warhammer and a short golden sceptre. Keep her dwarf
proportions in every pose (about three heads tall, never taller or slimmer). Draw this same character five times, as
the five keyframes of a short "oracle of the Bear" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She raises the golden sceptre toward the sky, head tilted up, eyes closed as if listening to the oracle.
3) Climax: she hoists the stone warhammer high above her head, the bear hood thrown back, mouth open in a war cry.
4) She brings the hammer down so its head rests on the ground before her feet, both hands on the handle, chin raised.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Baldur

Archer · animation « frenzied shot » · image à joindre : `references-selection/nain-baldur.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Baldur, a short, round and stocky dwarf gunner with a long braided brown beard, brass goggles pushed up on his helmet,
a bandolier of round black bombs and a short wide-mouthed hand cannon. Keep his dwarf proportions in every pose (about
three heads tall, never taller or slimmer). No smoke at the muzzle in any pose, even if the reference shows some.
Draw this same character five times, as the five keyframes of a short "frenzied shot" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He pulls the brass goggles down over his eyes and pats a bomb on his bandolier.
3) Climax: the hand cannon raised to his shoulder and aimed toward the bottom-right, legs braced wide, beard flying.
4) He lowers the cannon and blows into its mouth, then grins, goggles pushed back up.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Thorak

Guerrier · animation « barbarian cry » · image à joindre : `references-selection/nain-thorak.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Thorak, a short and extremely wide dwarf berserker, bare-chested, with a spiky orange crest, a huge braided orange
beard and a gigantic double-bladed axe. Keep his dwarf proportions in every pose (about three heads tall, never taller
or slimmer). Draw this same character five times, as the five keyframes of a short "barbarian cry" animation, from
left to right:
1) Exactly the pose of the reference image, unchanged, the axe resting on his shoulder.
2) He grips the axe with both hands and lifts it off his shoulder, knees bent, chest swelling.
3) Climax: the axe raised high above his head with both hands, back arched, mouth wide open in a barbaric scream,
   beard and crest bristling.
4) He swings the axe around and lets it fall back onto his shoulder with a heavy thud, a fierce grin.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Frym

Guerrier · animation « ember heart » · image à joindre : `references-selection/nain-frym.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Frym, an ash-grey armored dwarf with a long white beard, a small crown of flame on his bald head, two gigantic curved
balrog horns strapped to his back and a huge double-bladed war axe. Keep his dwarf proportions in every pose (about
three heads tall, never taller or slimmer). The small flame on his head is part of the character and stays in every
pose. Draw this same character five times, as the five keyframes of a short "ember heart" animation, from left to
right:
1) Exactly the pose of the reference image, unchanged.
2) He crouches and grips the war axe low with both hands, head lowered, shoulders hunched like a charging beast.
3) Climax: he straightens up with a roar, chest thrown out, the axe raised high above his head, the balrog horns
   standing tall behind him.
4) He plants the axe head on the ground and leans on its handle with both hands, breathing hard.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Merlo

Assassin · animation « round on
the house » · image à joindre : `references-selection/nain-merlo.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Merlo, a very fat bare-chested dwarf with a braided teal beard, a wine barrel on his left shoulder, two smaller barrels
on his back and a large iron hook instead of his right hand. Keep his dwarf proportions in every pose (about three
heads tall, never taller or slimmer). Draw this same character five times, as the five keyframes of a short "round on
the house" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He lifts the barrel from his shoulder with both arms, belly pushed out, a broad grin.
3) Climax: he tips the barrel above his head and drinks from it, head thrown back, eyes closed in delight.
4) He lowers the barrel back onto his shoulder and wipes his beard with the back of his iron hook, patting his belly.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## Kawap

### Gramdah

Mage · capitaine · animation « wrath of the gods » · image à joindre : `references-selection/kawap-gramdah.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Gramdah, an old hunched reptilian witch with a hooded cobra head and sandy yellow scales, carrying on her bent back a
huge bundle wrapped in red bandages topped with three skulls and two big ivory horns, leaning on a tall crooked wooden
staff with a hooked top and two small brass bells. Keep her hunched back, her short legs and the size of the bundle in
every pose, and keep her tail curled close to her body. Draw this same character five times, as the five keyframes of
a short "wrath of the gods" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She shakes the staff so the brass bells swing, her hood flaring a little, head bobbing.
3) Climax: she raises the staff high with one claw and lifts the other open toward the sky, cobra head thrown back,
   mouth open in a chant.
4) She brings the staff down and leans on it heavily, bowing her hooded head with a crooked smile.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Kaliana

Mage · animation « mana from the soil » · image à joindre : `references-selection/kawap-kaliana.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Kaliana, a slender upright reptilian shaman woman with a cobra head and a big striped hood, sandy yellow scales, dark
spiked feather shoulder pads set with turquoise gems, a long deep indigo-blue skirt and a long tail ending in a tuft
of brown fur. She holds no weapon. Keep her tail curled close to her body in every pose. Draw this same character
five times, as the five keyframes of a short "mana from the soil" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She brings both clawed hands together in front of her chest, eyes half closed, hood folding in.
3) Climax: she spreads her arms wide with palms up, the striped hood fully flared, cobra head raised, hissing.
4) She lowers both palms toward the ground as if drawing power from the soil, knees slightly bent.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Bawal

Guerrier · animation « pack
leader » · image à joindre : `references-selection/kawap-bawal.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Bawal, a lean wiry lizard warrior with sandy yellow scales, a spiky crest of turquoise fins along his head and neck,
a wide grin full of sharp teeth, a teal sleeveless tunic, brown leather armor plates with brass rivets and a red sash,
holding in EACH hand an identical round steel ring-blade. Both ring-blades must be visible in every pose, and his long
tail stays curled close to his body. Draw this same character five times, as the five keyframes of a short "pack
leader" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He drops into a low springy crouch, both ring-blades drawn back at his hips, crest of fins raised.
3) Climax: he springs up with both arms flung wide, a ring-blade in each hand held out to the sides, mouth open in a
   wild laughing grin.
4) He crosses both ring-blades in front of his chest and taps them together, a smug look.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Krimah

Tank · animation «  » · image à joindre : `references-selection/kawap-krimah.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Krimah, an upright sandy yellow lizard warrior with a beast-skull helmet, a huge fire-red mane, two enormous painted
skull pauldrons and a colossal two-handed totem blade. Draw this same character five times, as the five keyframes of a
short "warrior stance" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He plants the totem blade point-down before him and grips its handle with both hands, head lowered.
3) Climax: he hoists the colossal blade high above his skull helmet with both arms, mane bristling, mouth open in a
   roar.
4) He brings the blade down into a wide guard stance, the blade held diagonally across his body, feet firmly set.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Séí

Soutien · animation « sandstorm » · image à joindre : `references-selection/kawap-sei.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Séí, a massive legless golem of golden sand with two enormous sand fists, bronze shoulder plates, a horned bronze mask
with glowing turquoise eyes, its body ending in a whirling column of sand. The column of sand under it is part of the
character and stays in every pose. Draw this same character five times, as the five keyframes of a short "sandstorm"
animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) It draws both sand fists back to its sides, its torso leaning back, the sand column twisting tighter.
3) Climax: both enormous fists raised high above its horned mask, its body risen taller on the sand column.
4) It slams the two fists together in front of its chest, the mask lowered.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## Gnomes

### Muryn

Archer · capitaine · animation « explosive barrage » · image à joindre : `references-selection/gnome-muryn.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Muryn, the round gnome with the big launcher. Keep her small round gnome proportions in every pose. Draw this same
character five times, as the five keyframes of a short "explosive barrage" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She heaves the big launcher up onto her shoulder, knees bent under its weight.
3) Climax: the launcher aimed high toward the upper-right sky, legs braced wide, a fierce determined grin.
4) She lowers the launcher and pats it proudly with her free hand.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Berim

Tank · animation « grappling hook » · image à joindre : `references-selection/gnome-berim.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Berim, the tall gnome with the deer-skull shield and the chained hook. Draw this same character five times, as the
five keyframes of a short "grappling hook" animation, from left to right. The hook stays in his hand in every pose
(it is never thrown):
1) Exactly the pose of the reference image, unchanged.
2) He raises the deer-skull shield in front of him and starts swinging the chained hook at his side.
3) Climax: the hook raised behind his head ready to throw, the chain taut, the shield thrust forward, teeth bared.
4) He lowers the hook and lowers his head as if about to headbutt, a cocky smirk behind the shield.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Duna

Guerrier · animation « right in the eyes » · image à joindre : `references-selection/gnome-duna.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Duna, the thin old gnome with the claw staff. Keep her small gnome proportions in every pose. Draw this same
character five times, as the five keyframes of a short "right in the eyes" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She twirls the claw staff in her hands, eyes narrowing.
3) Climax: she leans forward and points the claw of the staff straight toward the bottom-right, staring hard over it.
4) She taps the butt of the staff on the ground beside her, chin raised, satisfied.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Brumin

Archer · animation « anchored » · image à joindre : `references-selection/gnome-brumin.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Brumin, a small old gnome inside a huge iron exo-harness, with a rotary gun as right arm, a giant mechanical fist as
left arm and a boiler with three chimneys on his back. No smoke from the chimneys in any pose. Draw this same
character five times, as the five keyframes of a short "anchored" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) The harness crouches and plants its mechanical fist on the ground, the little gnome bracing inside.
3) Climax: the harness rises up, the rotary gun arm raised and aimed toward the bottom-right, the giant fist clenched
   high, the gnome shouting.
4) The mechanical fist pounds the harness's own chest plate, the gun arm lowered.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Groum

Soutien · animation « sticky puddle » · image à joindre : `references-selection/gnome-groum.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Groum, a thin grinning gnome engineer with wild white hair, a glass tank of green liquid on his back and a two-handed
sprayer rifle linked to it by a hose. No liquid is sprayed in any pose. Draw this same character five times, as the
five keyframes of a short "sticky puddle" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He pumps the sprayer rifle with a jerk, tongue sticking out in concentration.
3) Climax: the sprayer aimed toward the bottom-right at hip height, legs wide, a manic grin, wild hair bristling.
4) He spins around halfway to tap the glass tank on his back with his knuckles, checking the level.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## Elfes

### Malfuri

Tank · capitaine · animation «  » · image à joindre : `references-selection/elfe-malfuri.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Malfuri, the druid in the shape of a great bear. Draw this same character five times, as the five keyframes of a
short "roar of the forest" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He rears up on his hind legs, front paws lifted, head lowered.
3) Climax: standing tall, both front paws raised wide with claws spread, jaws wide open in a mighty roar.
4) He drops back down and plants one front paw firmly on the ground, head turned toward the bottom-right.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Nerdaël

Soutien · animation «  » · image à joindre : `references-selection/elfe-nerdael.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Nerdaël, the priestess with the mane of red leaves. Draw this same character five times, as the five keyframes of a
short "moonlight blessing" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She brings both hands together near her chest, eyes closed, head bowed.
3) Climax: both arms raised in a blessing, palms open toward the sky, face lifted, the mane of red leaves swept back.
4) She lowers her arms and bows gracefully, one hand on her heart.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Galmir

Chasseur · animation « surgical aim » · image à joindre : `references-selection/elfe-galmir.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Galmir, the deer centaur archer. Draw this same character five times, as the five keyframes of a short "surgical aim"
animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He rears slightly on his hind legs and nocks an arrow, front hooves lifting a little.
3) Climax: all four hooves back on the ground, bow fully drawn, arrow aimed toward the bottom-right, perfectly still.
4) He lowers the bow without shooting and stamps a front hoof, head held high.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Wyrn

Assassin · animation « thousand reflections » · image à joindre : `references-selection/elfe-wyrn.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Wyrn, a big round egg-shaped forest spirit under a hood and cape of leaves and moss, with a dark face and two glowing
cyan-green eyes, two moth-wing arms marked with glowing eye patterns, a cream belly with vine swirls and three
butterflies perched on him. The three butterflies stay perched on him in every pose. Draw this same character five
times, as the five keyframes of a short "thousand reflections" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He folds his two moth-wing arms tightly around his round body, eyes glowing between them.
3) Climax: he flings both moth-wing arms wide open, showing the glowing eye patterns, his round body leaning back.
4) He wobbles playfully to one side, one wing half closed as if waving.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Elowen

Chasseur · animation « call of the pack » · image à joindre : `references-selection/elfe-elowen.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Elowen, a slim huntress in a brown hooded cloak hiding her face, with two glowing antlers, hanging charms, a wooden
crossbow, and her forest wolf pressed against her leg. The wolf is in every pose, always next to her. Draw this same
huntress and wolf five times, as the five keyframes of a short "call of the pack" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She kneels on one knee beside the wolf and rests her free hand on its back.
3) Climax: she stands and raises the crossbow toward the bottom-right, while the wolf lifts its head and howls.
4) She lowers the crossbow; the wolf sits upright at her side, ears pricked.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## Drakko

### Trakna

Archer · capitaine · animation « dragon's eye » · image à joindre : `references-selection/drakko-trakna.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Trakna, the dragon archer woman with flame hair and ember wings. Her flame hair is part of the character and stays in
every pose. Draw this same character five times, as the five keyframes of a short "dragon's eye" animation, from left
to right:
1) Exactly the pose of the reference image, unchanged.
2) She folds her ember wings close and nocks an arrow, eyes narrowing.
3) Climax: wings spread wide behind her, bow fully drawn and aimed toward the bottom-right.
4) She lowers the bow, wings half folded, and tosses her flame hair back with a confident look.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Jikh

Archer · animation « bombardment » · image à joindre : `references-selection/drakko-jikh.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Jikh, the lean winged dragon bomber holding a round bomb. The bomb stays in his hand in every pose (it is never
thrown). Draw this same character five times, as the five keyframes of a short "bombardment" animation, from left to
right:
1) Exactly the pose of the reference image, unchanged.
2) He crouches, wings lifting, the bomb weighed in his palm, a mischievous grin.
3) Climax: wings spread wide, the arm holding the bomb drawn far back behind his head, ready to throw.
4) He brings the bomb back to his chest and cradles it, laughing.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Brakkar

Guerrier · animation « enamel guard » · image à joindre : `references-selection/drakko-brakkar.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Brakkar, the big dragon warrior with the curved cleaver. Draw this same character five times, as the five keyframes of
a short "enamel guard" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He raises the curved cleaver in front of his face like a guard, shoulders hunched.
3) Climax: the cleaver lifted high above his head, chest out, jaws open in a roar, wings raised.
4) He rests the cleaver on his shoulder and thumps his armored chest with his free fist.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Kalha

Guerrier · animation « lava fissure » · image à joindre : `references-selection/drakko-kalha.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Kalha, a short, enormously stout bright red dragon woman with a huge fanged grin, mad yellow-green eyes, one big
backward horn, two tiny black wings, a spiked burgundy skirt with a dragon-skull belt, and a gigantic war club whose
head is a carved dragon head. Keep her short stout proportions in every pose. Draw this same character five times, as
the five keyframes of a short "lava fissure" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She hauls the gigantic club up onto her shoulder, knees bent, tiny wings flapping.
3) Climax: the club raised high above her head with both arms, the huge fanged grin wider than ever, eyes wild.
4) She slams the dragon-head club down so it rests on the ground in front of her, both hands on the handle.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Flink

Assassin · animation « whirlwind of wrath » · image à joindre : `references-selection/drakko-flink.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Flink, a lean slate-grey dragon demon in a low crouch, with a horned iron helmet topped by a red flame, two huge blood
red wings, a glowing cracked red forearm, a blade-tipped tail and a huge dark red rune greatsword. The flame on his
helmet and the glow of his forearm are part of the character and stay in every pose. Draw this same character five
times, as the five keyframes of a short "whirlwind of wrath" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He sinks even lower, wings folded tight, the greatsword dragged behind him.
3) Climax: he rises with both blood red wings spread wide, the greatsword swung up overhead, tail lashing.
4) He brings the greatsword down point-first beside him, wings half closed, head tilted menacingly.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## Dévian

### Hönur

Tank · capitaine · animation « war cry » · image à joindre : `references-selection/devian-honur.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Hönur, a giant helmeted colossus in white wolf fur with an icy blue banner strapped on his back. Draw this same
character five times, as the five keyframes of a short "war cry" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) Anticipation: he crouches slightly, shoulders hunched, both fists lowered and drawn back at his sides.
3) Climax: both huge fists raised high above his helmet, arms wide in a V, chest fully out, head tilted back as if
   roaring, fur bristling, the banner on his back flapping.
4) He brings one fist down and pounds it against his chest, the other fist still raised.
5) Settling back: almost the reference pose again, fists lowering.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Virgil

Guerrier · animation « devastating leap » · image à joindre : `references-selection/devian-virgil.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Virgil, a lean red-haired viking with a scar across his face, holding a huge stone war hammer. Draw this same
character five times, as the five keyframes of a short "devastating leap" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He grips the hammer with both hands and bends his knees, a wild look in his eyes.
3) Climax: the hammer raised high above his head, body stretched upward on his toes, mouth open in a battle shout,
   red hair flying.
4) He swings the hammer down onto his shoulder and wipes the scar on his face with his thumb, grinning.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Frigg

Mage · animation « enchanting chant » · image à joindre : `references-selection/devian-frigg.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Frigg, a blond frost seeress with long braids, a dark fur mantle and a tall staff topped with a bird skull. In all
five poses there are no floating runes and no puff of breath, even though the reference shows some. Draw this same
character five times, as the five keyframes of a short "enchanting chant" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She draws the staff close to her body and closes her eyes, taking a deep breath.
3) Climax: she raises the staff high with the bird skull to the sky, her free hand open toward the bottom-right, mouth
   open in a song, braids swept back.
4) She lowers her head and lets the staff rest against her shoulder, a faint mysterious smile.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Ulf

Mage · animation « one-two » · image à joindre : `references-selection/devian-ulf.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Ulf, a humanoid wolf boxer with an enormous chest, dark slate blue-grey fur, azure eyes, a copper monocle, a fur mantle
with a skull pauldron, an open teal waistcoat with a glowing pocket watch, bandaged forearms and an ice-coated iron
knuckle-duster on each fist. Draw this same character five times, as the five keyframes of a short "one-two" boxing
animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He raises both fists into a tight boxing guard, chin tucked, bouncing on the balls of his feet.
3) Climax: a rising uppercut toward the upper-right, his whole body twisting upward, the other fist kept at his chin.
4) He drops his guard and adjusts his copper monocle with one finger, a smug look.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Stig

Guerrier · animation « white death » · image à joindre : `references-selection/devian-stig.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Stig, a very tall gaunt reaper in a narrow dark iron helmet with wide stag antlers, a huge pale fur collar, frosted
iron armor, a long tattered black cloak, icicles hanging everywhere, thin dark legs, and a great war scythe with a
long pale blade. Draw this same character five times, as the five keyframes of a short "white death" animation, from
left to right:
1) Exactly the pose of the reference image, unchanged.
2) He swings the scythe behind him with both hands, body turning, cloak trailing.
3) Climax: the scythe raised high with the long pale blade curving over his antlers, cloak spread wide like wings.
4) He plants the butt of the scythe on the ground beside him and leans on it, antlered head bowed.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## Nécro

### Alfred

Mage · capitaine · animation « puppeteer » · image à joindre : `references-selection/necro-alfred.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Alfred, a floating four-armed horned necromancer with a black staff and a column of teal ectoplasm instead of legs.
The ectoplasm column is part of the character and stays in every pose. Draw this same character five times, as the
five keyframes of a short "puppeteer" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He draws his four arms in close, fingers curled, head bowed under his horns.
3) Climax: his four arms spread wide, fingers crooked like a puppeteer pulling invisible strings, the staff held high.
4) He folds two arms behind his back and gives a slow theatrical bow.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Herni

Guerrier · animation « feast of souls » · image à joindre : `references-selection/necro-herni.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Herni, a huge ogre butcher with a cleaver, a chain and a spectral belly. The spectral belly is part of the character
and stays in every pose. Draw this same character five times, as the five keyframes of a short "feast of souls"
animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He raises the cleaver and lets the chain hang heavy from his other hand, licking his lips.
3) Climax: cleaver raised high above his head, the chain swung out at his side, mouth wide open in a hungry roar.
4) He lowers his arms and pats his spectral belly with the flat of the cleaver, a satisfied grin.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Slam

Guerrier · animation « rusty whirlwind » · image à joindre : `references-selection/necro-slam.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Slam, a hooded skeleton swordsman with a huge rusty greatsword. Draw this same character five times, as the five
keyframes of a short "rusty whirlwind" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He drags the greatsword behind him, hunched forward, hood lowered.
3) Climax: he heaves the rusty greatsword up over his shoulder with both hands, skull tilted back in a silent howl.
4) He plants the greatsword point-first in front of him and rests both bony hands on the pommel.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Philipp

Mage · animation « soul pinning » · image à joindre : `references-selection/necro-philipp.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Philipp, a headless hollow violet coat with a tall funnel collar, a spectral teal flame holding a small bone mask
instead of a head, two floating empty gloves and five ghost stingers hovering between them. The flame, the floating
gloves and the five stingers are part of the character and stay in every pose. Draw this same character five times,
as the five keyframes of a short "soul pinning" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) The two floating gloves come together in front of the coat, the five stingers gathering between them.
3) Climax: the gloves spread wide apart, the five stingers lined up and pointing toward the bottom-right, the funnel
   collar raised tall.
4) One glove points down at the ground, the coat bowing forward slightly.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Oktav

Soutien · animation « watchman's lantern » · image à joindre : `references-selection/necro-oktav.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Oktav, a stooped ashen gravedigger with a long charcoal beard, a huge tombstone chained on his back, a long shovel in
one hand and a square lantern with a teal flame in the other. The teal flame in the lantern stays in every pose. Draw
this same character five times, as the five keyframes of a short "watchman's lantern" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He plants the shovel in the ground and slowly lifts the lantern, peering forward.
3) Climax: the lantern raised high above his head, his stooped back straightening under the tombstone, eyes wide.
4) He lowers the lantern and leans on the shovel with both hands, nodding gravely.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

## Hexapoda

### Akito

Tank · animation « shiko » · image à joindre : `references-selection/hexapoda-akito.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Akito, a huge round sumo stag beetle with two big toothed mandibles, a straw rope belt and heavy pincer gauntlets.
Draw this same character five times, as the five keyframes of a short sumo "shiko" ritual animation, from left to
right:
1) Exactly the pose of the reference image, unchanged.
2) He lifts one leg high to the side in a sumo stomp, balanced on the other leg, gauntlets on his knees.
3) Climax: the leg stomped down, knees wide in a deep sumo squat, mandibles open wide, gauntlets thrust forward.
4) He claps the two pincer gauntlets together in front of his chest, mandibles closing.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Shinzu

Guerrière · animation «  » · image à joindre : `references-selection/hexapoda-shinzu.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Shinzu, a tall slender fly warrior with big round amber eyes, four arms, long narrow wings and a forked polearm.
Keep her feet on the ground in every pose. Draw this same character five times, as the five keyframes of a short
"hovering guard" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She rises onto the tips of her feet, wings lifted and spread, the polearm held upright.
3) Climax: the forked polearm spun overhead in two of her hands, the two other arms spread wide, wings fully open.
4) She brings the polearm down into a forward guard toward the bottom-right, the fork low, head tilted.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Jindo

Assassin · animation « ambush » · image à joindre : `references-selection/hexapoda-jindo.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Jindo, a lean praying mantis with a triangular head, spiked forearms and two katanas. Draw this same character five
times, as the five keyframes of a short "ambush" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He sinks low and still, both katanas held close along his spiked forearms, head turning slowly.
3) Climax: a sudden mantis strike pose, both katanas crossed and thrust forward toward the bottom-right, body
   stretched long.
4) He draws back and holds one katana upright before his face, the other low behind him, head tilted sideways.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Wagu

Soutien · animation « samurai salute » · image à joindre : `references-selection/hexapoda-wagu.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Wagu, a compact hunched woodlouse ninja covered in overlapping shell bands, with a cloth mask and a huge nodachi sword.
Draw this same character five times, as the five keyframes of a short "samurai salute" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) He curls his shell bands slightly forward, hand on the nodachi hilt, ready to draw.
3) Climax: the nodachi drawn and raised high above his head in both hands, body uncurled to full height.
4) He lowers the blade and bows deeply, the nodachi held flat at his side.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```

### Sono

Mage · capitaine · animation « moon dance » · image à joindre : `references-selection/hexapoda-sono.png`

```text
Signature animation sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Sono, a frail night moth mage wrapped in big gold and umber wings, with a fur collar and a crooked staff carrying a
paper lantern. The paper lantern stays lit in every pose. Draw this same character five times, as the five keyframes
of a short "moon dance" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) She folds her big wings around her body, only the lantern and her eyes showing.
3) Climax: she spreads her gold and umber wings wide open, the staff and its lantern raised high toward the moon.
4) She half folds the wings and curtsies, the lantern swaying low beside her.
5) Almost the reference pose again.

Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions
and size, same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp sharp edges, no blur, no motion blur, no painterly softening.

The five poses are the keyframes of one short looping showcase animation: pose 1 is exactly the reference, pose 5 is
almost the reference again so that the loop returns smoothly to pose 1. The feet stay planted on the same spot
(the character does not walk away): if a foot lifts in one pose, it comes back to the same place.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, wings, hair or fur; all five drawn at exactly the same scale and as large as
possible; all of them resting on the same invisible horizontal ground line; every pose entirely visible, nothing
cropped by the edges of the image. Same camera for all five: the 3/4 view of the reference, seen from slightly above,
the character always turned toward the bottom-right of the image.

No visual effects at all: no motion lines, no speed streaks, no sparks, no magic, no lightning, no smoke, no dust,
no flames that are not part of the character, no floating symbols (effects are added later by the game engine). Keep
only the glows that are part of the character in the reference (eyes, runes, a flame or a lantern it wears).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no scenery, no
text, no labels, no numbers, no frame, no watermark. Image format 3:1, highest resolution available.
```
