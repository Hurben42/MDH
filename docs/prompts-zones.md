# Animations des zones (AOE) : pièges posés et effets de zone des nouveaux héros

Deux sortes de zones sur le plateau :

- **Les zones qui restent posées** (pièges, fumée) : une animation **en boucle**, jouée sur toute la zone tant qu'elle
  est active (`ZONE_LOOP`, `src/ui/zoneLoops.js`). Aujourd'hui seule la fumée de Fenka a la sienne (`fumee`) ; les
  pièges ont un dessin de secours (petites flammes, flaque verte). → **planche A**.
- **Les zones qui se résolvent sur le coup** : un effet joué une fois (`SKILL_FX` / `AREA_FX`, `src/ui/skillFx.js`).
  Les anciens héros ont tous le leur ; les dix nouveaux héros empruntent pour l'instant un effet existant. → **planche B**
  pour leurs six vraies zones.

**Par-dessus ou dessous les héros.** Une zone qui masque (fumée, vapeur) se dessine **par-dessus** les héros qui sont
dedans : c'est déjà le cas de la fumée de Fenka (`ZONE_ABOVE`, `src/ui/zoneLoops.js`). Les pièges restent au sol,
sous les héros. Pour les effets joués une fois, `over: true` dans `FX_STYLE` les fait passer devant les héros.

## Recensement

### Zones posées (boucles, planche A)

| Ligne | Fichier | Compétence | Zone | Où | Ce qu'on voit |
| --- | --- | --- | --- | --- | --- |
| 1 | `piege-feu` | Piège de feu (Trakna, Brakkar) | 2×2 | sous les héros | tapis de braises et petites flammes basses |
| 2 | `piege-traquenard` | Traquenard (Faria) | 3×3 | sous les héros | chausse-trapes de fer nain enduites de poison vert qui bouillonne |
| 3 | `piege-sceau` | Sceau du châtiment (Bromm) | 1 case | sous les héros | cercle de runes dorées au sol, petites pointes de lumière |
| 4 | `piege-vent` | Collet du vent (Nahuk) | 1 case | sous les héros | petit tourbillon turquoise bas et un nœud coulant de vent |
| 5 | `fumee-vapeur` | Fumigène à vapeur (Fenka) | 2×2 | **par-dessus** | nuage de vapeur haut et épais qui cache les héros |

La ligne 5 est une version **haute** de la fumée actuelle : elle monte à hauteur d'un héros pour vraiment le cacher.
Si tu préfères garder la fumée actuelle (basse), il suffit de ne pas l'installer.

### Effets de zone des nouveaux héros (une fois, planche B)

| Ligne | Fichier | Compétence | Zone | En attendant | Où |
| --- | --- | --- | --- | --- | --- |
| 1 | `onde-mentale` | Onde mentale (Tavaké) | 2×2 | `onde` | par-dessus |
| 2 | `sonar` | Sonar (Tavaké) | 5×5 | `onde` | autour |
| 3 | `grand-sceau` | Grand sceau sacré (Bromm) | rayon 2 autour de lui | `aura` | autour |
| 4 | `bourrasque` | Bourrasque (Nahuk) | ligne de 3 | `vent` | autour |
| 5 | `pietinement` | Piétinement (Vivécorce) | 3×3 autour de lui | `seisme` | autour, secousse |
| 6 | `eclair` | Éclair (Hotaru) | rayon 2 autour d'elle | `explosion` | par-dessus |

Les autres compétences des nouveaux héros (une seule cible, ou sur soi) sont reliées à des effets existants : poison,
taillade, plumes, eau, aura, vent, racines, explosion, brasier, fumée, givre, poings (`SKILL_FX`).

## Installer les planches

```bash
python3 scripts/fx-sheet.py <planche A> 4 piege-feu piege-traquenard piege-sceau piege-vent fumee-vapeur
```

```bash
python3 scripts/fx-sheet.py <planche B> 5 onde-mentale sonar grand-sceau bourrasque pietinement eclair
```

Les compétences de la planche B passent toutes seules à leur nouvel effet dès que la bande existe (`AREA_FX`). Pour la
vapeur, relier `Fumigène à vapeur` à `fumee-vapeur` dans `ZONE_LOOP` et l'ajouter à `ZONE_ABOVE`.

---

## Planche A : boucles des zones posées

Joindre une illustration de héros comme référence de style uniquement (par ex. `src/assets/heroes/gnome/fenka-se.png`).

```text
Visual effects sprite sheet for a fantasy tactics video game: five looping ground zones, four animation frames each,
20 images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 5 rows and 4 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one zone. In every row the four columns are four frames of a seamless loop that
plays forever: frame 4 must lead smoothly back into frame 1. There is no start and no end: all four frames have the
same size and the same intensity, only the shapes move a little from one frame to the next.

Camera and ground: every zone is seen from the same 3/4 view from above as an isometric game board. The zone covers a
square patch of flat ground, seen as a flat diamond (rhombus) about twice as wide as it is tall, with its four points
left, right, top and bottom; never a circle, never seen from the top, never from the side. The effect fills the whole
diamond up to its four points. In each cell the diamond is centred horizontally and sits in the lower part of the
cell, exactly at the same place and the same size in the four cells of a row, so that the frames line up when played
one after the other. The diamond is about 80% of the width of its cell. Rows 1 to 4 stay low: nothing rises higher
than a quarter of the width of the diamond. Row 5 is tall.

ROW 1, fire trap: a carpet of glowing embers and low flames covering the diamond. Fire is bright yellow, orange and
deep red; embers dark red and orange; a few charcoal grey cinders.
1) Low jagged flames spread evenly over the diamond, yellow at the base, orange and red at the tips, glowing orange
   cracks in the ground between them.
2) The same carpet, each flame leaning and changing shape slightly, a few sparks hopping up.
3) The same carpet, other flames slightly taller, others slightly shorter, sparks a little higher.
4) The same carpet, flames shifting back toward their shape in frame 1, sparks fading.

ROW 2, dwarven ambush trap: a field of small forged iron caltrops (four-pointed spikes) and jagged iron spikes sticking
out of the ground, coated with dripping toxic poison. Iron is dark steel grey with bronze rune marks; poison is acid
green and yellow-green; its fumes are pale green.
1) The caltrops and spikes scattered evenly over the whole diamond, small acid green puddles between them, two bubbles
   swelling on the puddles.
2) The same caltrops, green drops running down the spikes, one bubble bursting, a small pale green fume puff rising.
3) The same caltrops, other bubbles swelling, the fume puff higher and smaller, a drop falling from a spike.
4) The same caltrops, the puddles calm again, a new bubble starting, leading back into frame 1.

ROW 3, holy punishment seal: a flat circle of golden runes engraved on the ground, filling the diamond (seen flattened
like the diamond), with a ring of short sharp spikes of light standing on its rim like the teeth of a trap. Gold is
warm gold, pale gold and bronze; the light spikes are white and pale yellow.
1) The rune circle, its runes lit, the spikes short.
2) The circle turning slowly, other runes lit, the spikes slightly taller.
3) The circle turned a little more, a few small white sparks rising from the spikes.
4) Runes and spikes returning toward frame 1.

ROW 4, wind snare: a small low whirlwind of flat turquoise and white wind ribbons spinning over the diamond, with a
looped cord of turquoise wind lying on the ground like a snare, two small cream feathers and a few grass blades caught
in it. Wind is turquoise, pale turquoise and white.
1) The ribbons spinning low over the whole diamond, the snare loop open on the ground.
2) The ribbons turned a quarter turn, the feathers moved along.
3) Turned again, the snare loop slightly tighter.
4) Turned again, leading back into frame 1.

ROW 5, steam cloud: a thick, tall, billowing cloud of hot steam covering the whole diamond and rising high above it,
as tall as 1.3 times the width of the diamond, able to hide completely a person standing inside it. Steam is drawn as
large rounded but faceted solid puffs in white, pale grey and light blue-grey, with a few small orange heat sparks and
two thin copper-colored jets of steam at the base. The cloud is solid and opaque: nothing is seen through it.
1) The cloud with its puffs in one arrangement, slightly wider at the base.
2) The puffs rolling: the top puffs drifting a little to the right, new puffs swelling at the base.
3) The puffs rolled further, a small puff detaching at the top.
4) The puffs returning toward their arrangement in frame 1.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: fire, smoke, steam and fumes are drawn as solid opaque faceted shapes with sharp
edges. Light from the upper left.

Do not use any pink, magenta, violet or purple color in the effects. No character, no creature, no weapon, no ground
tiles, no floor texture, no scenery and no cast shadow: only the zone itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no zone touches or crosses into another
cell, not even a spark, a drop or a puff; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

## Planche B : effets de zone des nouveaux héros

Joindre une illustration de héros comme référence de style uniquement (par ex. `src/assets/heroes/nalga/tavake-se.png`).

```text
Visual effects sprite sheet for a fantasy tactics video game: six area effects, five animation frames each, 30 images
in total. Use the attached image only as a reference for the art style; do not draw that character or any character.

Layout: a strict grid of 6 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, highest
resolution available. Each row is one effect. In every row the five columns are the five steps of the same animation,
from left to right: 1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost
gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect is
centred on a patch of flat ground seen as a flat ellipse or diamond twice as wide as it is tall; what rises (light,
wind, spikes, earth) goes straight up. In each cell the effect is centred horizontally and its ground centre sits at
the same place in the five cells of a row. At its peak the effect is about 80% of the width of its cell.

ROW 1, mind wave: a crushing wave of thought hitting the ground. Colors: pale cyan, cyan, white, and small dark teal
facets; never violet.
1) A small cyan ring sign floating above the centre.
2) Three cyan rings and wave signs dropping toward the ground, growing.
3) Peak: a jagged crescent shock wave of cyan and white crashing onto the ground, flat cyan shards bursting outward
   over the ellipse, a few white bubbles.
4) The shards scattered on the ground, breaking up.
5) A few small cyan shards fading on the ground.

ROW 2, sonar: a wide pulse of sound sweeping the ground to reveal hidden enemies. Colors: pale cyan, white, light teal.
1) A small flat cyan ring on the ground at the centre.
2) Two concentric flat rings on the ground, growing outward.
3) Peak: four concentric flat cyan and white rings spread over the whole ellipse, each a solid faceted band, small
   cyan dots on them.
4) The outer rings thinning, the inner ones gone.
5) One thin faint ring at the edge.

ROW 3, great holy seal: a big golden sun seal on the ground blessing allies. Colors: warm gold, pale gold, bronze,
white.
1) A small golden circle of runes on the ground at the centre.
2) The circle growing into a large sun seal with straight rays, filling half the ellipse.
3) Peak: the sun seal fills the whole ellipse on the ground, straight rays of white-gold light rising vertically from
   its rim, small golden sparks floating up.
4) The rays shortening, the seal dimming, sparks higher.
5) A thin golden ring and two sparks.

ROW 4, gust: a straight blast of wind racing along the ground from left to right. Colors: turquoise, pale turquoise,
white, with a few cream feathers and green grass blades.
1) Two short turquoise wind ribbons on the left.
2) Long flat wind ribbons stretching to the right, low over the ground.
3) Peak: a wide flat stream of turquoise and white ribbons crossing the whole cell from left to right at knee height,
   feathers and grass blades caught in it, curling at the right end.
4) The ribbons thinning and breaking apart.
5) One small ribbon curl and a feather on the right.

ROW 5, trample: the ground cracking all around a giant stomp, with roots breaking out. Colors: earth brown, dark brown,
moss green, bark brown, small grey stones.
1) A few cracks on the ground at the centre.
2) Cracks spreading over the ellipse, small earth slabs tilting up.
3) Peak: the whole ellipse broken into tilted earth slabs, dirt clods flying up, short jagged root tips poking out
   between the slabs, a ring of dust puffs around the edge.
4) Slabs settling back, clods falling.
5) Cracks and a few stones left on the ground.

ROW 6, firefly flash: a dazzling burst of firefly light that blinds. Colors: white, pale yellow, yellow-green, with a
few small dark brown firefly bodies with glowing yellow-green tails.
1) A small bright yellow-green spark at the centre, a little above the ground.
2) A star-shaped flash growing, a few fireflies flying out.
3) Peak: a big flat star-shaped flash of white and yellow-green light with long sharp rays filling the cell, a ring of
   yellow-green light on the ground under it, fireflies scattered around.
4) The rays shrinking, the fireflies drifting away.
5) Three small fireflies and a few sparks.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: light, wind, dust and waves are drawn as solid opaque faceted shapes with sharp edges.
Light from the upper left.

Do not use any pink, magenta, violet or purple color in the effects. No character, no creature (except the tiny
fireflies of row 6), no weapon, no ground tiles, no floor texture, no scenery and no cast shadow: only the effect
itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```
