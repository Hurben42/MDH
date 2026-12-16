# Illustrations de victoire par faction

Affichées en haut de la fenêtre de fin de partie (`src/components/VictoryModal.jsx`), avec le titre écrit par le jeu
sur le ruban. Trois existent déjà et ne sont pas refaites ici :

| Fichier | Faction | Héros |
|---|---|---|
| `src/assets/ui/victoire-1.webp` | Drakko | une dragonne aux ailes de feu, poing levé |
| `src/assets/ui/victoire-2.webp` | Kawap | un guerrier à coiffe de plumes, lance levée |
| `src/assets/ui/victoire-3.webp` | Nécro | un colosse recousu, hachoir et crochet |

Restent neuf factions. Chaque prompt met **trois héros** sur l'image : un au centre, deux en retrait.

| Point | Attendu |
|---|---|
| Format | **Bandeau panoramique 8:3**, 2000 × 750 px, comme les trois images en place |
| Ruban | Parchemin **vide**, centré tout en haut, environ 70 % de la largeur ; le jeu y écrit le titre |
| Héros | Celui du centre debout sur le socle, en pied, la tête sous le ruban ; les deux autres plus bas, de part et d'autre |
| Décor | Même mise en scène que l'existant (rayons dorés, deux braseros, bannières, or au pied du socle), aux couleurs de la faction |
| Références à joindre | Les trois fiches des héros (`src/assets/heroes/<faction>/<héros>-se.png`) et `src/assets/ui/victoire-1.webp` pour le style |
| Fichier attendu | `victoire-<faction>.webp`, à m'envoyer : je l'installe et je branche le choix par faction |

Aujourd'hui l'image est tirée au sort parmi `victoire-*` : tant que le choix par faction n'est pas branché, une
image de faction sortirait pour n'importe quel vainqueur.

### Variantes utiles

- Si le générateur écrit sur le ruban : ajouter en tête « The banner is intentionally left empty. ».
- Si un héros ne ressemble pas à sa fiche : « keep each character exactly as in its reference sheet ».
- Si trois héros chargent trop l'image : retirer les phrases « Left: … » et « Right: … » pour ne garder que le héros du centre.

## Dévian

Références à joindre : `src/assets/heroes/devian/virgil-se.png`, `src/assets/heroes/devian/ulf-se.png`, `src/assets/heroes/devian/frigg-se.png` et `src/assets/ui/victoire-1.webp`. Fichier attendu : `victoire-devian.webp`.

```text
Ultra-wide panoramic 8:3 victory illustration (2000 x 750) for a fantasy tactics video game.
Use the attached character sheets as the exact designs of the three heroes: same shapes, colors, outfits and weapons.
Use the attached victory illustration as the reference for style, composition and lighting.

Heroes, all three full body and clearly readable, celebrating a victory:
Center, on the pedestal: Virgil, a huge red-bearded barbarian in grey wolf furs, roaring with joy and lifting his rune-carved ice hammer above his head with both hands. Left, one step lower: Ulf, a grey werewolf wearing a horned beast skull as a helmet, claws out, howling at the sky. Right, one step lower: Frigg, a blonde seeress in furs with a bird-skull staff, raising a hand where pale blue runes float.
The central hero is the largest and stands on a low carved stone pedestal with a faceted gem set in its front;
the two others stand lower on each side, slightly smaller, turned toward the viewer, none of them hiding another.

Composition: at the very top center, a wide empty ornamental title banner: a horizontal ribbon of aged cream
parchment with folded swallow-tail ends, about 70 percent of the image width, completely blank, no text, no letters,
no symbols. The heads and raised weapons stay below the ribbon and never cover it.
Behind the central hero, a huge round burst of golden light rays radiating from the center.
Setting, symmetrical left and right: a great hall carved in blue glacier ice and dark timber, hanging icicles, round wooden shields and wolf pelts on the walls, long ice-blue banners with a simple white rune-like diamond, two braziers burning with cold blue-white fire, light snow drifting in the air, piles of gold coins and pale blue ice crystals at the foot of the pedestal.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions. Palette: icy blue and steel grey with white highlights, the golden rays as the only warm note.
Epic, triumphant mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

## Elfe

Références à joindre : `src/assets/heroes/elfe/malfuri-se.png`, `src/assets/heroes/elfe/nerdael-se.png`, `src/assets/heroes/elfe/galmir-se.png` et `src/assets/ui/victoire-1.webp`. Fichier attendu : `victoire-elfe.webp`.

```text
Ultra-wide panoramic 8:3 victory illustration (2000 x 750) for a fantasy tactics video game.
Use the attached character sheets as the exact designs of the three heroes: same shapes, colors, outfits and weapons.
Use the attached victory illustration as the reference for style, composition and lighting.

Heroes, all three full body and clearly readable, celebrating a victory:
Center, on the pedestal: Malfuri, a towering bear-like forest guardian covered in moss, leaves and bark, antler-like branches on the head, standing upright and roaring with both arms raised. Left: Nerdaël, a slender green-skinned dryad with a mane of red and orange leaves, lifting her vine staff topped with a glowing water drop. Right: Galmir, a deer-bodied centaur archer with antlers, rearing on his hind legs and holding his bow high.
The central hero is the largest and stands on a low carved stone pedestal with a faceted gem set in its front;
the two others stand lower on each side, slightly smaller, turned toward the viewer, none of them hiding another.

Composition: at the very top center, a wide empty ornamental title banner: a horizontal ribbon of aged cream
parchment with folded swallow-tail ends, about 70 percent of the image width, completely blank, no text, no letters,
no symbols. The heads and raised weapons stay below the ribbon and never cover it.
Behind the central hero, a huge round burst of golden light rays radiating from the center.
Setting, symmetrical left and right: a sacred forest clearing under giant ancient trees whose trunks form natural arches, hanging vines and blossoms, long leaf-green banners with a simple golden leaf diamond, two stone braziers burning with soft golden-green fire, fireflies and falling petals in the air, piles of gold coins, flowers and amber gems at the foot of the pedestal.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions. Palette: deep forest green and warm gold with touches of autumn red.
Epic, triumphant mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

## Gnome

Références à joindre : `src/assets/heroes/gnome/berim-se.png`, `src/assets/heroes/gnome/muryn-se.png`, `src/assets/heroes/gnome/zefyn-se.png` et `src/assets/ui/victoire-1.webp`. Fichier attendu : `victoire-gnome.webp`.

```text
Ultra-wide panoramic 8:3 victory illustration (2000 x 750) for a fantasy tactics video game.
Use the attached character sheets as the exact designs of the three heroes: same shapes, colors, outfits and weapons.
Use the attached victory illustration as the reference for style, composition and lighting.

Heroes, all three full body and clearly readable, celebrating a victory:
Center, on the pedestal: Berim, a stocky armored gnome knight with a pointed purple hood, slamming his big gear-studded shield on the ground and raising his grappling hook in triumph. Left: Muryn, a white-bearded gnome gunner with a wizard-like pointed hat, pointing his smoking steam cannon to the sky. Right, floating slightly above the others: Zefyn, a small gnome aviator hanging under a patched hot-air balloon shaped like an airship, waving his brass spyglass.
The central hero is the largest and stands on a low carved stone pedestal with a faceted gem set in its front;
the two others stand lower on each side, slightly smaller, turned toward the viewer, none of them hiding another.

Composition: at the very top center, a wide empty ornamental title banner: a horizontal ribbon of aged cream
parchment with folded swallow-tail ends, about 70 percent of the image width, completely blank, no text, no letters,
no symbols. The heads and raised weapons stay below the ribbon and never cover it.
Behind the central hero, a huge round burst of golden light rays radiating from the center.
Setting, symmetrical left and right: a steampunk workshop hall of riveted iron and polished brass, huge turning cogwheels, copper pipes and pressure gauges on the walls, puffs of white steam, long copper-orange banners with a simple golden gear-like diamond, two furnace braziers glowing orange, sparks in the air, piles of gold coins, gears and bolts at the foot of the pedestal.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions. Palette: copper, brass and rust orange with teal-blue accents.
Epic, triumphant mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

## Hexapoda

Références à joindre : `src/assets/heroes/hexapoda/akito-se.png`, `src/assets/heroes/hexapoda/shinzu-se.png`, `src/assets/heroes/hexapoda/hotaru-se.png` et `src/assets/ui/victoire-1.webp`. Fichier attendu : `victoire-hexapoda.webp`.

```text
Ultra-wide panoramic 8:3 victory illustration (2000 x 750) for a fantasy tactics video game.
Use the attached character sheets as the exact designs of the three heroes: same shapes, colors, outfits and weapons.
Use the attached victory illustration as the reference for style, composition and lighting.

Heroes, all three full body and clearly readable, celebrating a victory:
Center, on the pedestal: Akito, a massive rhinoceros-beetle sumo wrestler with a great forked horn and a thick rope belt, stamping one foot and lifting both arms in a victory pose. Left: Shinzu, a slim fly-headed warrior in orange hakama trousers, holding her crescent-bladed polearm upright. Right: Hotaru, an elegant firefly geisha in a dark kimono with pink cherry blossoms, opening a fan in one hand and lifting a glowing paper lantern in the other.
The central hero is the largest and stands on a low carved stone pedestal with a faceted gem set in its front;
the two others stand lower on each side, slightly smaller, turned toward the viewer, none of them hiding another.

Composition: at the very top center, a wide empty ornamental title banner: a horizontal ribbon of aged cream
parchment with folded swallow-tail ends, about 70 percent of the image width, completely blank, no text, no letters,
no symbols. The heads and raised weapons stay below the ribbon and never cover it.
Behind the central hero, a huge round burst of golden light rays radiating from the center.
Setting, symmetrical left and right: the inner court of a feudal Japanese-style fortress built by insects, lacquered red wooden pillars and curved roofs, honeycomb-patterned walls, paper lanterns, long amber-yellow banners with a simple dark hexagon, two bronze braziers burning with warm orange fire, drifting cherry petals and glowing fireflies, piles of gold coins and drops of amber at the foot of the pedestal.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions. Palette: amber, honey yellow and lacquer red with dark brown shells.
Epic, triumphant mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

## Nain

Références à joindre : `src/assets/heroes/nain/faria-se.png`, `src/assets/heroes/nain/baldur-se.png`, `src/assets/heroes/nain/thorak-se.png` et `src/assets/ui/victoire-1.webp`. Fichier attendu : `victoire-nain.webp`.

```text
Ultra-wide panoramic 8:3 victory illustration (2000 x 750) for a fantasy tactics video game.
Use the attached character sheets as the exact designs of the three heroes: same shapes, colors, outfits and weapons.
Use the attached victory illustration as the reference for style, composition and lighting.

Heroes, all three full body and clearly readable, celebrating a victory:
Center, on the pedestal: Faria, a dwarf warrior wearing a bear-head hood and fur cloak, long blonde braids, one hand on the handle of a huge rune-marked stone hammer resting head-down, the other raising a jeweled golden scepter. Left: Baldur, a broad dwarf gunner with brass goggles and a fur collar, holding his heavy bronze cannon on his shoulder and laughing. Right: Thorak, a red-bearded dwarf berserker with braided beard, swinging a double-headed axe above his head.
The central hero is the largest and stands on a low carved stone pedestal with a faceted gem set in its front;
the two others stand lower on each side, slightly smaller, turned toward the viewer, none of them hiding another.

Composition: at the very top center, a wide empty ornamental title banner: a horizontal ribbon of aged cream
parchment with folded swallow-tail ends, about 70 percent of the image width, completely blank, no text, no letters,
no symbols. The heads and raised weapons stay below the ribbon and never cover it.
Behind the central hero, a huge round burst of golden light rays radiating from the center.
Setting, symmetrical left and right: a vast dwarven mine hall carved in dark rock, square stone pillars with golden geometric inlays, mine rails and a cart full of ore, veins of blue mithril crystal glowing in the walls, long deep-blue banners with a simple golden hammer-like diamond, two forge braziers burning bright orange, sparks in the air, piles of gold coins, ingots and blue crystals at the foot of the pedestal.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions. Palette: dark stone grey, forge orange and gold with mithril blue accents.
Epic, triumphant mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

## Nalga

Références à joindre : `src/assets/heroes/nalga/aata-se.png`, `src/assets/heroes/nalga/marama-se.png`, `src/assets/heroes/nalga/toa-se.png` et `src/assets/ui/victoire-1.webp`. Fichier attendu : `victoire-nalga.webp`.

```text
Ultra-wide panoramic 8:3 victory illustration (2000 x 750) for a fantasy tactics video game.
Use the attached character sheets as the exact designs of the three heroes: same shapes, colors, outfits and weapons.
Use the attached victory illustration as the reference for style, composition and lighting.

Heroes, all three full body and clearly readable, celebrating a victory:
Center, on the pedestal: Aata, a giant grey-green sea titan with a seaweed beard, a crown of white sea foam, spiked bracers and a fish tail instead of legs, thrusting his black trident toward the sky. Left: Marama, a dark-haired sea siren with a long serpentine tail and purple cloth, raising two curved bone blades crossed above her head. Right: Toa, a cheerful pink axolotl spirit coiled in a spiral shell, feathery pink and blue gills, lifting a branch of red coral like a staff.
The central hero is the largest and stands on a low carved stone pedestal with a faceted gem set in its front;
the two others stand lower on each side, slightly smaller, turned toward the viewer, none of them hiding another.

Composition: at the very top center, a wide empty ornamental title banner: a horizontal ribbon of aged cream
parchment with folded swallow-tail ends, about 70 percent of the image width, completely blank, no text, no letters,
no symbols. The heads and raised weapons stay below the ribbon and never cover it.
Behind the central hero, a huge round burst of golden light rays radiating from the center.
Setting, symmetrical left and right: a sunken temple on the sea floor, coral-covered stone arches, giant shells and kelp, shafts of light falling from the surface far above, rising bubbles, long turquoise banners with a simple white wave-like spiral, two braziers that hold glowing blue-green bioluminescent flames, piles of gold coins, pearls and shells at the foot of the pedestal.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions. Palette: deep sea blue and turquoise with coral red and pearl white accents.
Epic, triumphant mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

## Scribs

Références à joindre : `src/assets/heroes/scribs/sukel-se.png`, `src/assets/heroes/scribs/kuntur-se.png`, `src/assets/heroes/scribs/koav-se.png` et `src/assets/ui/victoire-1.webp`. Fichier attendu : `victoire-scribs.webp`.

```text
Ultra-wide panoramic 8:3 victory illustration (2000 x 750) for a fantasy tactics video game.
Use the attached character sheets as the exact designs of the three heroes: same shapes, colors, outfits and weapons.
Use the attached victory illustration as the reference for style, composition and lighting.

Heroes, all three full body and clearly readable, celebrating a victory:
Center, on the pedestal: Kuntur, a huge hunched condor warrior with black wings, a white feather ruff and a bald red head, spreading both wings wide and screeching in triumph. Left: Sukel, a small bird-skull voodoo scribe with a white feather mane, unrolling a long parchment scroll in one hand while a ribbon of glowing yellow ink glyphs spirals above his head. Right: Koav, a lean bird-skull hunter with a mane of dark quills and long clawed hands, crouched and ready to leap.
The central hero is the largest and stands on a low carved stone pedestal with a faceted gem set in its front;
the two others stand lower on each side, slightly smaller, turned toward the viewer, none of them hiding another.

Composition: at the very top center, a wide empty ornamental title banner: a horizontal ribbon of aged cream
parchment with folded swallow-tail ends, about 70 percent of the image width, completely blank, no text, no letters,
no symbols. The heads and raised weapons stay below the ribbon and never cover it.
Behind the central hero, a huge round burst of golden light rays radiating from the center.
Setting, symmetrical left and right: a desert sanctuary of sandstone, tall totem poles topped with carved eagles, standing stones wrapped in red cloth, hanging parchment scrolls and bone charms, long dark-red banners with a simple cream feather-like diamond, two clay braziers burning with acid-green fire, loose pages and feathers swirling in the air, piles of gold coins, scroll cases and ink pots at the foot of the pedestal.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions. Palette: sand, bone white and dark red with acid green glows.
Epic, triumphant mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

## Zamba

Références à joindre : `src/assets/heroes/zamba/kifaru-se.png`, `src/assets/heroes/zamba/dzata-se.png`, `src/assets/heroes/zamba/bok-se.png` et `src/assets/ui/victoire-1.webp`. Fichier attendu : `victoire-zamba.webp`.

```text
Ultra-wide panoramic 8:3 victory illustration (2000 x 750) for a fantasy tactics video game.
Use the attached character sheets as the exact designs of the three heroes: same shapes, colors, outfits and weapons.
Use the attached victory illustration as the reference for style, composition and lighting.

Heroes, all three full body and clearly readable, celebrating a victory:
Center, on the pedestal: Kifaru, a massive rhinoceros warrior with grey armored skin, beaded Maasai necklaces and painted patterns, beating his chest with one fist and raising the other. Left: Dzata, a white lioness huntress with red and blue beaded collars, crouched low with her broad-bladed spear pointed forward, roaring. Right: Bok, a slender oryx archer with long straight horns and a quiver of arrows, drawing himself tall and holding his bow above his head.
The central hero is the largest and stands on a low carved stone pedestal with a faceted gem set in its front;
the two others stand lower on each side, slightly smaller, turned toward the viewer, none of them hiding another.

Composition: at the very top center, a wide empty ornamental title banner: a horizontal ribbon of aged cream
parchment with folded swallow-tail ends, about 70 percent of the image width, completely blank, no text, no letters,
no symbols. The heads and raised weapons stay below the ribbon and never cover it.
Behind the central hero, a huge round burst of golden light rays radiating from the center.
Setting, symmetrical left and right: a savanna kraal at sunset, a ring of thorn-branch fence and round painted shields, flat-topped acacia trees and a huge orange sun behind the rays, long red-and-blue checked Maasai cloth banners with a simple white diamond, two clay braziers burning with warm fire, dust and embers in the air, piles of gold coins, beads and carved ivory-colored charms at the foot of the pedestal.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions. Palette: sunset orange, ochre and Maasai red with cobalt blue accents.
Epic, triumphant mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```

## Kosmo

Références à joindre : `src/assets/heroes/kosmo/vega-se.png`, `src/assets/heroes/kosmo/rigel-se.png`, `src/assets/heroes/kosmo/algol-se.png` et `src/assets/ui/victoire-1.webp`. Fichier attendu : `victoire-kosmo.webp`.

```text
Ultra-wide panoramic 8:3 victory illustration (2000 x 750) for a fantasy tactics video game.
Use the attached character sheets as the exact designs of the three heroes: same shapes, colors, outfits and weapons.
Use the attached victory illustration as the reference for style, composition and lighting.

Heroes, all three full body and clearly readable, celebrating a victory:
Center, on the pedestal: Algol, a tall bell-shaped being wrapped in a white hooded mantle that opens on a body of deep night-blue diamond pattern filled with stars, a single eye-like gem on the hood, arms hidden, rising slightly above the ground. Left: Vega, a faceless night-blue figure in a long pleated white and navy robe, golden orbit rings turning around the head, holding up a small glowing star. Right: Rigel, a dark winged figure with a tall pointed golden crest and long white claw-like fingers, a cloak of midnight blue diamonds spread wide.
The central hero is the largest and stands on a low carved stone pedestal with a faceted gem set in its front;
the two others stand lower on each side, slightly smaller, turned toward the viewer, none of them hiding another.

Composition: at the very top center, a wide empty ornamental title banner: a horizontal ribbon of aged cream
parchment with folded swallow-tail ends, about 70 percent of the image width, completely blank, no text, no letters,
no symbols. The heads and raised weapons stay below the ribbon and never cover it.
Behind the central hero, a huge round burst of golden light rays radiating from the center.
Setting, symmetrical left and right: an observatory hall open to the night sky, a huge glass dome showing constellations and a pale moon, brass astrolabes and armillary spheres, floor inlaid with star charts, long midnight-blue banners with a simple golden four-point star, two braziers that hold cold white-gold starlight instead of fire, drifting star dust, piles of gold coins and small glowing star shards at the foot of the pedestal.

Art style: flat 2D vector illustration in a low-poly faceted style, every form built from large angular polygonal
facets like geometric papercraft; no outlines, shapes defined only by color, 2 or 3 flat tones per material
separated by hard edges; exaggerated chunky cartoon proportions. Palette: midnight blue and white with gold line accents.
Epic, triumphant mood.

No text anywhere, no letters, no logo, no watermark, no signature, no frame, no border.
```
