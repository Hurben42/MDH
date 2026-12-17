# Génération des personnages en vue isométrique

Prompts pour générer les 24 héros avec une IA d'image (Midjourney, ChatGPT / GPT-Image, Leonardo, Stable Diffusion…).
Les prompts sont en anglais : c'est la langue que ces outils comprennent le mieux.

> ⚠️ Les **descriptions visuelles** de chaque héros sont des propositions déduites de la faction, du rôle et des noms de compétences
> (par ex. Kujom a un faucon, les Dévian manient la glace, les Drakko le feu). Corrige-les librement pour coller à ton univers.

---

## 1. Contraintes techniques (pour que l'image s'intègre au plateau)

Le plateau est un canvas en **isométrique 2:1** (une case = losange deux fois plus large que haut), éclairé **par la gauche**.
Le jeu dessine lui-même l'ombre au sol, l'anneau de couleur d'équipe (bleu / rouge), les barres de vie et les pastilles d'état.

| Point | Attendu |
|---|---|
| Format | PNG, WebP ou JPG, ~1000 px de haut. **Fond blanc uni** de préférence : le jeu le retire tout seul (il retire aussi un faux damier « transparent » dessiné dans l'image) |
| Cadrage | Un seul personnage, **entier**, pieds en bas au centre (~8 % de marge sous les pieds), tête vers 25–30 % du haut |
| Caméra | Vue isométrique classique de jeu tactique : plongée d'environ 30°, personnage tourné de 3/4 |
| Orientation | Vue principale tournée vers le **bas-droite** (sud-est). Une 2ᵉ vue vers le **haut-droite** (nord-est), de dos, est un bonus. Les deux autres directions s'obtiennent par miroir horizontal. |
| Sol | **Aucun** sol, socle, décor ni ombre portée (le jeu les dessine) |
| Couleurs | Éviter un costume dominé par le bleu vif ou le rouge vif (couleurs d'équipe) ; la couleur de faction est bienvenue en accent |
| Échelle | Même taille pour tous ; les tanks plus massifs, les assassins/archers plus fins, mais tous entrent dans le même cadre |
| Lisibilité | Silhouette très lisible en petit (le héros fera 40–80 px de haut en jeu) : arme et attribut principal bien visibles, peu de petits détails |

### Où déposer les images

Dans `src/assets/heroes/<faction>/<nom>-se.png` (vue de face) et, en option, `<nom>-ne.png` (vue de dos), noms en minuscules
sans accents ni apostrophes. Le plateau les affiche **automatiquement** dès qu'elles sont là (même partie en cours, en dev) ;
un héros sans image garde son médaillon.

- Les marges autour du personnage n'ont pas d'importance : le jeu détecte les pixels visibles, met tous les héros à la même
  hauteur et pose les pieds au centre de la case.
- Orientation : un héros regarde dans le sens de sa marche, sinon vers l'ennemi le plus proche. Les vues bas-gauche et
  haut-gauche sont des miroirs ; sans vue de dos, la vue de face est utilisée partout.
- Réglage de la taille à l'écran : `SPRITE_HEIGHT` dans `src/components/IsoBoard.jsx`.

| Héros | Fichier (dans `src/assets/heroes/`) |
|---|---|
| Sukel | `scribs/sukel-se.png` |
| Kujom | `scribs/kujom-se.png` |
| Koav | `scribs/koav-se.png` |
| Aata | `nalga/aata-se.png` |
| Hunapo | `nalga/hunapo-se.png` |
| Marama | `nalga/marama-se.png` |
| Faria | `nain/faria-se.png` |
| Baldur | `nain/baldur-se.png` |
| Thorak | `nain/thorak-se.png` |
| Gramd'ah | `kawap/gramdah-se.png` |
| Kaliana | `kawap/kaliana-se.png` |
| Bawal | `kawap/bawal-se.png` |
| Muryn | `gnome/muryn-se.png` |
| Berim | `gnome/berim-se.png` |
| Duna | `gnome/duna-se.png` |
| Malfuri | `elfe/malfuri-se.png` |
| Nerdaël | `elfe/nerdael-se.png` |
| Galmir | `elfe/galmir-se.png` |
| Trakna | `drakko/trakna-se.png` |
| Jikh | `drakko/jikh-se.png` |
| Brakkar | `drakko/brakkar-se.png` |
| Hönur | `devian/honur-se.png` |
| Virgil | `devian/virgil-se.png` |
| Frigg | `devian/frigg-se.png` |

---

## 2. Bloc de style commun (à coller dans CHAQUE prompt)

C'est ce bloc qui garantit que les 24 héros ont l'air de sortir du même jeu. Ne le modifie qu'une fois pour tous.

### Style v4 « low-poly vectoriel » — planche de faction (choisi le 2026-12-04) — À UTILISER

Aplats vectoriels taillés en facettes, **aucun contour**, 2 à 3 tons par matière, proportions trapues et exagérées.
**Une image = toute la faction** (3 héros côte à côte), puis découpe automatique :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/<faction> <héros1>-se <héros2>-se <héros3>-se
```

(les héros sont lus de gauche à droite ; supprimer les anciennes images `.webp` du même héros pour éviter les doublons).

Tailles en jeu : le script écrit `sizes.json` (hauteur de chaque héros sur sa planche) ; les héros d'une même planche
gardent leurs proportions, le plus grand fait la taille de base. Échelle par faction (`FACTION_SCALE`) et correction
par héros (`HERO_SCALE`) dans `src/components/sprites.js`.

Gabarit — remplacer `[FACTION]`, `[FACTION LOOK]` et les trois `[CHARACTER …]` :

```text
Character lineup sheet for a fantasy tactics video game: exactly three full-body characters of the [FACTION] faction,
standing side by side in a single row, evenly spaced with wide empty gaps between them so that nothing touches or overlaps,
same scale and same ground line, each character entirely visible from head to feet, nothing cropped,
every character in a 3/4 view seen from slightly above, body and face turned toward the bottom-right of the image.

Art style, to follow exactly: flat 2D vector illustration in a low-poly faceted style, every form built from large angular
polygonal facets like geometric papercraft; no outlines at all, no line art, shapes defined only by color;
each material painted with only 2 or 3 flat tones (a light facet, a mid tone, a darker shadow facet) separated by hard straight edges;
no gradients, no texture, no noise, no painterly brushwork, no glow halos;
soft light from the upper left, planes facing left are lighter;
exaggerated chunky cartoon proportions: massive upper body, big hands and forearms, short sturdy legs, small heads sunk into the shoulders,
simple bold readable silhouettes with few large shapes; hair, fur and feathers drawn as jagged triangular shards,
spots, scales and blood as small scattered triangular chips; eyes as tiny bright dots;
muted slightly desaturated palette with warm earthy tones, plus one small saturated accent per character.

[FACTION LOOK]

From left to right:
1) [CHARACTER 1]
2) [CHARACTER 2]
3) [CHARACTER 3]

Isolated on a fully transparent background (PNG with alpha channel): no background color, no floor, no ground line drawn,
no cast shadow, no contact shadow, no scenery, no text, no labels, no names, no signature, no watermark, no frame.
```

Si l'outil ne sait pas produire de vraie transparence, remplacer le dernier paragraphe par
`on a plain flat solid magenta (#FF00FF) background, no floor, no cast shadow, no text, no watermark` :
sans contours, un élément blanc (os, yeux) collé à un fond blanc serait effacé au détourage ; le magenta, absent des personnages, se retire proprement.

#### Exemple rempli : Scribs (v3 du 2026-12-05 : chétifs, petits, parchemins à la ceinture)

Identité validée sur la planche `scribs-v2` : Sukel à coiffe de **plumes blanches** tombant jusqu'aux fesses et grand
masque à cornes ; Kujom à **plumes brunes**, son **aigle blanc** sur le poing ganté, bras tendu ; Koav à plumes noires,
serpent au bras, **sans effet de magie** (ajouté par les animations du jeu).

Ajouts de la v3 : les Scribs sont **chétifs** (plus de muscles) et **aussi petits que les Gnomes et les Nains**
(à régler aussi dans `FACTION_SCALE`) ; chacun porte **2 à 3 parchemins déjà écrits et abîmés** à la ceinture ;
le bâton de Sukel porte des **écritures magiques enflammées qui crépitent** à la place de la flamme, et sa main libre
tient un **parchemin à moitié déroulé**.

```text
[FACTION] = Scribs
[FACTION LOOK] = Faction look (Scribs, voodoo tribe of scribes): very small frail creatures, as short as gnomes and dwarves, about three heads tall, with masks and headdresses that look big on their little bodies; scrawny and bony, not muscular at all: narrow sloping shoulders, thin stick-like arms and legs, flat sunken chest with a few visible ribs, no abs, no bulging muscles, slightly hunched; oversized clawed hands and long clawed feet; grey-green skin with black tribal ink markings; faces hidden behind carved bone-colored bird-skull masks with beaks and tiny glowing yellow eyes; manes and shin wraps of jagged feathers whose color is different for each character (white for the captain, brown for the archer, black for the hunter); tattered charcoal and faded burgundy loincloths, round bone medallion belts; every character carries two or three rolled parchment scrolls tied to the belt at the waist, old yellowed paper with torn frayed edges and stains, already covered with rows of tiny dark handwritten glyphs (illegible scribbles, not real letters); pale green as the only saturated accent.
[CHARACTER 1] = Sukel, the captain shaman, the tallest and most imposing of the three: all of his feathers are white, a huge war-bonnet headdress of long white feathers fanning wide around his head and trailing down his back to the level of his buttocks; an oversized carved bone bird-skull mask with a long heavy hooked beak, a bony crest and small curved horns; white feather shin wraps; one hand holding a tall crooked wooden staff topped with a black quill, and around the top of the staff, instead of a flame, floating magical writing: lines of pale green glyphs and runes swirling around the quill, burning and crackling with small sparks and embers as if the written words were on fire; his free hand holds a half-unrolled parchment covered with handwritten glyphs.
[CHARACTER 2] = Kujom, the archer, slightly shorter than Sukel (about nine tenths of his height); mane and shin wraps of brown and light tan feathers; a narrow bird-skull mask with a short sharp beak; one thin arm stretched straight out in front of him at shoulder height, a thick leather falconer's glove on that hand and a white eagle perched on the gloved fist, his head turned straight ahead and not toward the bird; a crude bone-and-wood bow held low in the other hand, a quiver of brown-feathered arrows on his back.
[CHARACTER 3] = Koav, the hunter, the smallest of the three, crouched ready to pounce; a wild mane of black jagged feathers and black feather shin wraps; a bird-skull mask with a jagged fanged beak; both clawed hands open and empty, a black snake coiled around one forearm, a curved bone dagger at the hip, two small glass vials of pale green poison on the belt next to his scrolls; no magic effect at all on him: no splash, no swirl, no drips, no glow.
```

Dans le gabarit, remplacer pour les Scribs la ligne « exaggerated chunky cartoon proportions: massive upper body… » par
`exaggerated cartoon proportions: big heads and masks on small frail bodies, thin limbs, oversized hands and feet,`
(sinon le style commun redonne des torses massifs).

#### Exemple rempli : Dévian (v2 du 2026-12-05 : Hönur colosse au loup blanc, Virgil viking roux)

But : que Hönur et Virgil ne se ressemblent plus. Hönur reste le colosse casqué, **plus grand et plus costaud** que les
deux autres, fourrure **gris-blanc de loup blanc**, casque plus imposant dont la plaque **descend jusqu'au nombril**,
**bannière portée dans le dos** (mains libres) avec le **logo des Dévian** (spirale de glace de l'emblème de faction).
Virgil devient un **viking classique** : visage visible, **longs cheveux roux**, élancé et musclé, **cicatrice en
diagonale** sur le visage. Frigg ne change pas. Fond magenta obligatoire (fourrure blanche et glace pâle).

```text
[FACTION] = Devian
[FACTION LOOK] = Faction look (Devian, frozen north): big northern warriors wrapped in huge fur mantles drawn as big jagged shards, worn iron plates with a few dull copper rivets, brown leather belts with round studs, dark teal cloth; pale blue ice shards and a little white snow on shoulders and weapons; glowing icy cyan eyes and icy cyan runes as the saturated accents. The three characters must be impossible to confuse, each with its own silhouette and its own colors: a huge helmeted colossus in white wolf fur, a lean red-haired viking in dark fur, a blond seeress.
[CHARACTER 1] = Hönur, the captain and standard-bearer, by far the biggest of the three: a full head taller than the other two and almost twice as wide, a mountain of a giant with slate-grey stone-like skin, enormous shoulders and fists, heavy iron plates on the arms covered in ice shards; his fur mantle is grey-white like the pelt of a white wolf (white and pale grey facets, never dark); an oversized imposing faceless iron helm, bigger than before, with a glowing cyan T-shaped slit and a tall crown of iron spikes, its long iron face plate hanging down over his chest like an iron beard all the way to his navel; both hands free, huge fists clenched at his sides; on his back, strapped behind his shoulders, a tall wooden pole topped with a spearhead rising well above his head and carrying a tattered dark slate banner; on the banner, the emblem of the Devian drawn in glowing icy cyan: a spiral of ice, a frozen wave curling into itself with a few small ice shards breaking off.
[CHARACTER 2] = Virgil, the warrior, a classic Nordic viking with a visible human face: tall, lean and athletic, long legs, muscular but slender, head held high on a visible neck, nothing like Hönur's bulk; fair skin, very long flowing red hair falling past his shoulders with a couple of thin braids, a short braided red beard, fierce icy cyan eyes; a long scar sweeping diagonally across his whole face, from the forehead over the nose down to the opposite jaw; bare muscular arms with bandaged forearms, a dark charcoal fur mantle over one shoulder, leather harness and dark teal loincloth; holding with both hands a huge stone war hammer crusted with ice shards and marked with a glowing cyan rune.
[CHARACTER 3] = Frigg, the frost seeress, a tall strong woman, long pale blond braids, a dark blue war-paint band across her glowing cyan eyes, mouth open in a chant with a puff of cold breath, dark fur mantle over a grey chainmail tunic, a tall wooden staff topped with a bird skull and icicles, her other hand raised releasing small floating cyan runes.
```

#### Exemple rempli : Nains

```text
[FACTION] = Dwarves
[FACTION LOOK] = Faction look (Dwarves, mountain clans): short and extremely wide, about three heads tall, much smaller than the other factions but built like boulders, enormous forearms and fists, tiny stubby legs; faces visible with big noses, bushy eyebrows and huge beards or thick braids drawn as chunky triangular shards; warm tan skin, rusty orange or ash-brown hair, steel-grey riveted iron pauldrons and spiked bracers, dark brown leather, a touch of teal cloth; oversized weapons almost as big as their owners; glowing teal runes as the saturated accents.
[CHARACTER 1] = Faria, the captain, a stout broad-shouldered dwarf woman with no beard, stern frowning face, platinum-blond hair in thick braids, a big brown bear pelt worn as a cloak with the bear's head over her shoulder like a hood, bulky ivory-white plate armor with dull gold trim and a round gold medallion on the belt, one fist resting on a massive square stone warhammer with a glowing teal rune at its center, the other hand holding a short golden clan sceptre.
[CHARACTER 2] = Baldur, the gunner, round and stocky, long braided ash-brown beard, round iron helmet with brass goggles pushed up, holding a short wide-mouthed hand cannon with a puff of grey smoke at the muzzle and teal runes on the barrel, a bandolier of round black powder bombs with small orange sparking fuses across his chest.
[CHARACTER 3] = Thorak, the berserker, the widest of the three, bare muscular chest with scars, bald head with a spiky crest and a huge braided rusty orange beard tied with iron rings, grim squinting glare, spiked iron bracers, carrying over his shoulder a gigantic double-bladed cleaver axe taller than himself, teal loincloth under a heavy leather belt.
```

#### Exemple rempli : Elfes

Les feuilles de Nerdaël sont décrites **rouge vin / rose ancien** et non rose vif : un rose trop proche du magenta
serait effacé avec le fond au détourage.

```text
[FACTION] = Elves
[FACTION LOOK] = Faction look (Elves, spirits of the ancient forest): creatures half-flesh half-nature, bodies mixing skin, fur, bark, leaves and moss; palette of moss green, fresh leaf green, bark brown, pale cream fur, with deep wine-red autumn leaves; soft cyan-green magical glow and glowing eyes as the saturated accents; leaves, fur and feathers drawn as jagged triangular shards; each of the three has a clearly different silhouette (huge bear, slender plant woman, deer centaur).
[CHARACTER 1] = Malfuri, the captain, a huge imposing humanoid bear shapeshifter man, the tallest and bulkiest of the three, standing upright on his hind legs, thick pale cream fur with patches of moss and small leaves, a dark carved bear-skull mask over his face with two glowing cyan eyes, enormous forearms ending in long jagged claws of glowing green-cyan crystal, roots wrapping around his feet, a small crown of twisted branches with fresh leaves on his head (captain), wisps of cyan-green mist swirling around his shoulders.
[CHARACTER 2] = Nerdaël, the healer, a slender delicate woman half human half plant, pale lime-green skin with fine leaf veins, a long mane of deep wine-red and dusty rose leaves instead of hair, two small dark almond eyes, a cloak of large brown dried leaves wrapped around her thin body, trailing vines with small wine-red leaves hanging from her arm, holding a tall thin staff of living wood topped with a glowing water droplet and a tiny crescent moon, a few floating sparkles.
[CHARACTER 3] = Galmir, the hunter, a deer centaur man: the lower body of a slender brown deer with pale spots and thin hooved legs, the upper body of a lean man, long dark hair with a crown of orange autumn leaves, short antlers and deer ears, a long wooden longbow drawn and aiming forward with an arrow whose tip glows poison green, a big red-and-teal quiver of feathered arrows on his flank, dark sleeves and a teal and red tunic.
```

#### Exemple rempli : Drakko

Tous ont des **ailes de dragon** (une variante par héros) et une **tête draconique** : Brakkar casque-crâne à plaque pâle,
Trakna visage gris à cornes de bélier, Jikh tête sombre et lisse à longues cornes. Les ailes sont **repliées vers le haut**
pour que les trois tiennent sur la planche sans se toucher.

```text
[FACTION] = Drakko
[FACTION LOOK] = Faction look (Drakko, winged dragonkin): every character has a pair of large leathery dragon wings growing from the back, held raised and half-folded upward so they stay within the character's own space, and a horned draconic head; palette of charcoal black, ash grey, smoky green-grey and dusty violet cloth, worn iron plates, brick red fabric; tiny glowing yellow eyes; fire (ember orange and bright yellow flames) as the saturated accent; wing membranes drawn as flat angular panels with jagged torn edges.
[CHARACTER 1] = Trakna, the captain, a tall fire-breathing dragonkin woman, ash-grey skin, a draconic face with pointed ears, two big curled ram-like horns and glowing yellow eyes, hair made of bright yellow flames, mouth exhaling a short burst of fire, a long brick-red corset dress torn at the hem over a dusty violet bolero with puffed sleeves, a leather belt with pouches, a gnarled charred wooden longbow on her back, each hand cradling a small ball of flame; wings: wide dragon wings whose membranes glow with orange ember veins and burn at their frayed edges (captain's wings, the most impressive).
[CHARACTER 2] = Jikh, the bomber, a lean agile dragonkin woman crouched ready to throw, a sleek smooth charcoal dragon head with two long swept-back horns, a short beak-like snout and glowing yellow eyes, a dark hooded mantle and a smoky green tattered skirt, arms wrapped in bandages, a leather harness hung with round black incendiary grenades with lit sparking fuses, one hand raised throwing a flaming grenade; wings: smaller swept-back ash-grey dragon wings with notched holes and orange-tipped spines.
[CHARACTER 3] = Brakkar, the warrior, a big hulking dragonkin man, a dark horned skull-helm with a pale diamond-shaped face plate and a narrow fanged maw, glowing yellow eyes, a heavy tattered dusty violet coat over black armor, huge iron gauntlets ending in claws, a long curved hooked cleaver blade of dark iron held low in one hand, smoke curling from his shoulders; wings: huge tattered grey-green bat-like dragon wings with bony claws at each joint, torn holes in the membranes.
```

#### Exemple rempli : Nalga

Peuple des abysses : à la place des jambes, une **queue** (poisson pour Aata, requin pour Hunapo, serpent pour Marama),
enroulée pour qu'ils tiennent droit. Aata : corps massif et vieilli (image 2) + tête couronnée à barbe et cheveux d'écume (image 3).

```text
[FACTION] = Nalga
[FACTION LOOK] = Faction look (Nalga, warriors of the abyss): sea-dwelling creatures whose lower body is a long thick tail instead of legs (fish, shark or serpent), coiled under them so they stand upright; slate grey and deep sea-green skin with pale spots, fins and bony spikes; palette of slate grey, deep sea green, dark teal, muted violet cloth, worn dark iron, pale bone and pearl, with a touch of blood red; tiny glowing yellow or orange eyes; a few small white water bubbles and sea-foam splashes as the bright accents.
[CHARACTER 1] = Aata, the captain, the oldest and by far the bulkiest of the three, a massive heavy merman with a huge barrel chest and enormous arms, aged wrinkled grey-green skin covered with faded pale spots, small barnacles and a ridge of bone spikes along his back, his face hidden by a long dark seaweed-like beard with two glowing orange eyes, wearing a jagged dark iron crown from which white sea-foam streams upward like flowing hair (captain), a muted violet loincloth on a leather strap, a thick fish tail coiled beneath him, holding upright a massive dark iron trident whose central prong is a broad cleaver blade.
[CHARACTER 2] = Hunapo, the warrior, a lean muscular shark-man with a hammerhead shark head, small jagged teeth and two glowing yellow eyes at the tips of the head, grey-green skin, dark iron pauldrons and bracers wrapped in leather, a tattered dark loincloth with a long hanging cloth, a long dark spotted shark tail ending in a forked fin, gripping with both hands a long dark iron trident in an aggressive lunging stance, a few bubbles rising.
[CHARACTER 3] = Marama, the assassin, a slender naga woman, grey skin, dark dreadlocks bound with gold rings, sharp glowing yellow eyes, pearl earrings and a pearl necklace, gold bracelets, a wrapped grey cloth top and a tattered dark skirt, a long deep-green spotted serpent tail curling behind her, holding two short curved blades of pale coral, half her silhouette dissolving into a wisp of dark shadow smoke.
```

#### Exemple rempli : Gnomes

Ingénieurs mécaniciens : longs capuchons pointus, grands nez, barbes blanches, armures d'acier rivetées comme de petites machines
(pistons, boulons, fentes de chaleur orange, d'après l'image 4). Berim est **nettement plus grand** que les deux autres
(mi-homme mi-gnome) : `sizes.json` gardera cet écart. Le rose-magenta de l'arme de Muryn (image 3) est remplacé par du
**bleu cristal** (celui de l'emblème Gnome) : un magenta serait effacé avec le fond au détourage.

```text
[FACTION] = Gnomes
[FACTION LOOK] = Faction look (Gnomes, ingenious mechanical engineers): small wiry gnomes about three heads tall with long pointed ears, huge long noses, bushy white eyebrows and long white or grey beards drawn as jagged triangular shards; tall pointed floppy hoods and hats of dark slate grey cloth; dark gunmetal steel armor plates built like small machines, covered with big round rivets, hex bolts, little pistons and cogs, with thin glowing orange heat seams between the plates; teal-green tunics and trousers, worn brown leather straps and fingerless gloves, brass rings, goggles and lenses; palette of gunmetal grey, slate, teal green, brass and brown leather; glowing bright blue crystal cores and lenses plus the orange heat seams as the saturated accents; each of the three has a clearly different silhouette (tall broad shield-bearer, small round gunner, thin old engineer with a long staff).
[CHARACTER 1] = Muryn, the captain gunner, short and round, a thick white beard, a dark slate hood with a captain's brass gear badge on the front and a single glowing blue monocle lens over one eye, a heavy bulky gunmetal chest plate with a glowing blue crystal core, big riveted shoulder plates, holding with both hands a long heavy mechanical rifle-launcher with a wide glowing blue muzzle, short angled fins near the muzzle and a drum magazine, a bandolier of small round brass bombs with orange glowing tips across his chest, a small puff of smoke at the muzzle.
[CHARACTER 2] = Berim, the tank, half man half gnome, clearly taller and broader than the two others, a long gnome nose and pointed ears on a stronger human-like face, short grey beard, a dented iron half-helm under a slate hood, heavy riveted gunmetal pauldrons and leather straps, on one arm a big wooden-and-iron shield carved like a snarling deer head with glowing orange eyes, fangs and two large branching antlers, in the other hand an enormous iron grappling hook with three claws hanging from a thick heavy chain wrapped around his forearm, held casually in one hand.
[CHARACTER 3] = Duna, the old mechanical engineer, a thin wrinkled old gnome man with a very long pointed nose, a squinting grumpy look, an extremely long grey-white beard reaching his knees, a tall bent pointed dark slate hat with brass goggles and a small brass telescope lens strapped to its front, a long dark cloak, gunmetal shoulder plates, a big brass wrench and bolts hanging from his belt, one hand on his hip, the other holding upright a tall steel engineering staff topped with a three-pronged mechanical claw with pistons and a glowing blue crystal at its joint.
```

Planche sur fond magenta conseillée (pas de rose dans la faction). Découpe :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/gnome muryn-se berim-se duna-se
```

#### Exemple rempli : Kawap

Peuple reptilien (têtes de cobra ou de lézard, queue), tous à **peau jaune sablé**. Gramdah : corps, bâton et charge
de crânes de l'image 1, tête de cobra de l'image 2. Kaliana : chamane de l'image 3. Bawal : guerrier de l'image 4,
une lame-anneau dans **chaque** main. Les yeux roses ou violets des références passent en **ambre** et la magie en
**turquoise** et **blanc-bleu électrique** : un rose ou un violet vif serait effacé avec le fond magenta.

```text
[FACTION] = Kawap
[FACTION LOOK] = Faction look (Kawap, reptilian shamans of wind and lightning): slender reptile people with long tails, every one with sandy yellow scaly skin (pale yellow-beige with darker ochre scale facets and a lighter cream belly); cobra or lizard heads with small horns and scale ridges, tiny glowing amber eyes; clawed hands and feet; palette of sandy yellow, deep indigo blue cloth, olive green, dark brown leather, brass and gold, blood-red wrappings and pale bone; turquoise wind magic and white-blue electric lightning, both drawn as flat jagged angular ribbons and zigzag bolts, as the saturated accents; turquoise glowing gems and scale markings; each of the three has a clearly different silhouette (hunched old witch with a huge load of skulls, upright robed shaman, crouched agile warrior).
[CHARACTER 1] = Gramdah, the captain, an old hunched reptilian witch woman, a cobra head with a wide hood, pale sandy scales, small swept-back horns, a few glowing turquoise chevron markings on the hood and two glowing amber eyes; carried on her bent back a huge bundle wrapped in blood-red bandages topped with three bone-white skulls and two big curved ivory horns, a little skeleton arm dangling from it; a tattered dark olive-green robe and hood flap over her shoulders with a brass medallion, gold coins and a leather pouch on her belt, long torn grey-brown skirt, bandaged shins and bare clawed feet; one clawed hand leaning on a tall crooked olive-green wooden staff whose top curls into a hook, bound with red cords, with two small brass bells and a curved bone fang hanging from it; a thin swirl of turquoise wind around the top of the staff.
[CHARACTER 2] = Kaliana, the shaman, a slender reptilian woman standing upright, a cobra head with a big striped hood, sandy yellow scales with glowing turquoise stripes, a small forked tongue, amber eyes, a fluffy cream frill under the chin; dark charcoal spiked shoulder pads made of horn and feathers set with round glowing turquoise gems, a dark harness with turquoise stones over her chest, clawed bracers, a long deep indigo-blue skirt with a scale pattern, a brown feather fringe at the waist and a round turquoise medallion; a long tail ending in a tuft of brown fur; one clawed hand raised casting small turquoise sparks.
[CHARACTER 3] = Bawal, the warrior, a lean wiry lizard man in a low agile crouch ready to dash, a spiky crest of turquoise fins along his head and neck, a wide grin full of small sharp teeth, glowing amber eyes, sandy yellow scales; a teal sleeveless tunic, segmented brown leather armor plates on the shoulder and the legs with brass rivets, a red belt with a brass horn flask and gold coins, a long whip-like tail; in EACH hand an identical round ring-blade (a steel hoop with a sharpened outer edge and a leather-wrapped grip across it), both crackling with jagged white-blue lightning bolts.
```

Planche sur fond magenta. Découpe :

```bash
python3 scripts/slice-sheet.py <planche> src/assets/heroes/kawap gramdah-se kaliana-se bawal-se
```

### Style v3 « croquis dark fantasy » (remplacé par le v4)

Trait encré à la main, couleurs plates et ternes, yeux et magie lumineux.
Le style est **décrit** (pas de nom d'artiste dans le prompt) ; dès que tu as un premier héros réussi dans ce style,
joins-le comme référence de style pour tous les suivants **de sa faction**.

Un prompt = **style commun** + **apparence de la faction** (palette, morphologie, visages ; voir section 3) + **ligne du héros**.

```text
2D dark fantasy character concept art, single full-body character standing, 3/4 view seen from slightly above,
body turned toward the bottom-right of the image.
Hand-drawn look: loose confident black ink linework with varying line weight, slightly sketchy rough strokes,
sharp jagged angular shapes, torn and tattered edges.
Flat muted desaturated colors, simple cel shading with one flat darker shadow tone, almost no gradients,
no painterly rendering, no shine. A few glowing magical accents (eyes, runes, spells) are the brightest spots of the image.
Strong readable silhouette, centered, entire body visible from head to feet, nothing cropped,
plain pure white background, no ground, no floor, no cast shadow, no scenery,
no text, no signature, no watermark, no logo, no frame.
```

### Style v2 (d'après le premier rendu de Sukel), remplacé par le v3

```text
Fantasy tactics game character art, single full-body character standing, 3/4 view seen from slightly above,
body turned toward the bottom-right of the image, 2D cel-shaded illustration with bold dark outlines,
flat colors with soft painted shading, stylized slightly elongated proportions, strong readable silhouette,
muted rich palette with gold trim accents, worn and tattered cloth edges,
soft light from the upper left, centered, entire body visible from head to feet, nothing cropped,
plain pure white background, no ground, no floor, no pedestal, no cast shadow, no scenery, no text, no frame.
Same art style as the reference image.
```

### Première version (style « figurine 3D »), conservée pour mémoire

```text
Isometric game character sprite for a fantasy tactics board game, single full-body character standing,
isometric 3/4 view from above (camera ~30° elevation), character facing bottom-right (south-east),
stylized hand-painted 3D look like a painted tabletop miniature, slightly chunky heroic proportions
(head about 1/5 of body height), strong readable silhouette, clean shapes, soft light coming from the upper left,
gentle rim light, vibrant but not saturated colors,
centered in frame, feet at the bottom center, entire body visible, no cropping,
transparent background, no ground, no floor, no pedestal, no cast shadow, no scenery, no text, no frame, no UI.
```

**Négatif** (Stable Diffusion / Leonardo, ou à ajouter en fin de prompt « avoid … ») :

```text
background, ground, floor tile, pedestal, base, shadow, scenery, multiple characters, cropped, cut off feet,
text, watermark, logo, frame, border, front view, side view, top-down view, photorealistic, blurry, extra limbs
```

---

## 3. Prompt par héros

Gabarit : **[bloc de style commun]** + `Character: <description du héros>`.
Le capitaine de chaque faction (★) porte une tenue plus ornée : c'est déjà dans sa description.

### Scribs — style v3 : sorciers vaudous masqués, encre et poison
Identité : **masque vaudou en bois en forme de crâne d'oiseau à bec**, yeux ronds lumineux jaunes, **crinière de grandes
plumes noires déchiquetées**, peau gris-vert, pagne sombre, ceinture à médaillon rond, jambières de plumes noires.
Magie : **flammes fantomatiques vert pâle** et **encre noire** qui coule.

Apparence de faction (à coller entre le style commun et la ligne du héros) :
`Faction look (Scribs, voodoo tribe): palette of ash grey, sage green, olive, dusty bone, faded burgundy and charcoal black; gaunt lanky creature-like anatomy with long thin limbs, slightly hunched posture, oversized clawed hands and long clawed feet; faces hidden behind carved masks.`

- **Sukel ★** (Mage, capitaine)
  `Character: Sukel, captain shaman of the Scribs, a tall lanky voodoo witch doctor, grey-green skin, wearing a large carved wooden bird-skull mask with a long hooked beak and two round glowing yellow eyes, an imposing crown of huge jagged black feathers mixed with small bones and hanging fetishes (the most ornate headdress of his tribe), bare wiry torso with black tribal ink markings, tattered charcoal loincloth, leather belt with a big round carved medallion, feather-wrapped shins, holding a tall gnarled staff topped with a giant black quill dripping black ink and burning with pale green ghostly flames, scraps of scribbled parchment tied to the staff.`
- **Kujom** (Archer)
  `Character: Kujom, archer of the Scribs, lean and wiry, grey-green skin, wearing a narrow carved wooden bird-skull mask with a short sharp beak and two round glowing yellow eyes, a spiky crest of black feathers, bare torso with black ink markings, cloth arm wraps, dark tattered loincloth, belt with a round medallion, black feather leg wraps, holding a crude bow made of bent bone and dark wood, a quiver of arrows fletched with black feathers dripping black ink, a gaunt ragged hawk with glowing green eyes perched on his shoulder.`
- **Koav** (Chasseur)
  `Character: Koav, hunter of the Scribs, small wiry and sneaky, crouched ready-to-pounce stance, grey-green skin, wearing a carved wooden bird-skull mask with a jagged fanged beak and two round glowing yellow eyes, a wild mane of black feathers, bare torso with black ink markings, dark tattered loincloth, belt hung with small gourds and glass vials of glowing green poison, one clawed hand raised throwing a splash of black ink and green poison, a thin black viper with glowing green eyes coiled around the other arm, curved bone dagger at the hip, black feather leg wraps.`

#### Anciennes descriptions Scribs (style v2)

- **Sukel ★** (Mage, capitaine)
  `Character: Sukel, captain ink mage of the Scribs, slender scholar in long layered robes stained with ink and paint splashes, lavender and black palette, holding a giant quill-staff dripping dark ink, floating scroll pages around him, ornate captain collar and sash, mysterious hooded face.`
- **Kujom** (Archer)
  `Character: Kujom, archer of the Scribs, lean and agile, short plum hooded cowl over a shadowed face with two glowing yellow eyes, layered cream and deep purple cloth stained with purple ink splatters, brown leather bracers and quiver, gold trim and buckles, holding a curved wooden bow with gold fittings in the left hand, a large falcon with purple-tipped wings perched on his raised right forearm, arrows fletched with purple quill feathers dripping a little ink, tattered cape edges.`
- **Koav** (Chasseur)
  `Character: Koav, hunter of the Scribs, wiry and sneaky, crouched ready-to-pounce stance, purple hood and long scarf hiding the face except two glowing yellow eyes, cream and plum layered clothes splattered with purple paint, brown leather belt loaded with round glass flasks of purple paint, one hand raised holding a paint flask ready to throw, a thin dark viper coiled around the other arm, curved hunting dagger at the hip, gold buckles, ink drips at the cloth edges.`

### Nalga — guerriers vampiriques à grande allonge
Accents : rouge sang sombre `#dc2626` (en accent seulement), os, cuir, tatouages tribaux.

- **Aata ★** (Tank, capitaine)
  `Character: Aata, captain tank of the Nalga, huge muscular warrior with tribal tattoos, bone and leather heavy armor, wielding an enormous long-handled cleaver axe with long reach, ornate bone crown of a chieftain, dark crimson cloth accents, menacing grin with fangs.`
- **Hunapo** (Guerrier)
  `Character: Hunapo, Nalga berserker warrior, bare-chested with tribal tattoos and blood-red war paint, two-handed long axe raised, leaping aggressive pose, bone trinkets, wild hair.`
- **Marama** (Assassin)
  `Character: Marama, Nalga female assassin, lithe, dark hooded leather outfit with bone ornaments, clawed gauntlets with long sharp claws, crouched stealthy pose, half of the body fading into shadow smoke, glowing eyes.`

### Nain — style v3 : clans des montagnes, armes démesurées et runes
Identité : **trapus et massifs** (environ quatre têtes de haut), épaules très larges, avant-bras et mains énormes,
**visages visibles**, barbes fournies et tresses, **armes démesurées**, épaulières de fer rivetées, brassards cloutés,
**runes turquoise lumineuses** comme seule magie. Faria : peau d'ours avec la tête en capuche (référence 3).

Apparence de faction (à coller entre le style commun et la ligne du héros) :
`Faction look (Dwarves, mountain clans): short stocky squat proportions about four heads tall, very broad shoulders, huge forearms and hands, short sturdy legs; faces visible, with big bushy beards or thick braids; palette of steel grey, slate, worn iron, dark leather, warm tan skin, rusty orange or ash-brown hair and a touch of teal cloth; heavy riveted iron pauldrons and spiked bracers; oversized weapons; glowing teal runes are the only magical light.`

- **Faria ★** (Guerrière, capitaine) — femme
  `Character: Faria, captain of the dwarves, a stout broad-shouldered dwarf woman, no beard, stern frowning face, platinum-blond hair pulled back into thick braids, wearing a huge brown bear pelt as a cloak with the bear's head draped over her shoulder like a hood (mark of the captain), bulky ivory-white plate armor with dull gold trim and a round gold face-medallion on the belt, one gauntlet resting on a massive square stone-and-steel warhammer whose head has a glowing teal rune core, the other hand holding a short golden clan sceptre with a small teal gem, fur at the waist, heavy armored boots.`
- **Baldur** (Archer, tireur)
  `Character: Baldur, gunner of the dwarves, stocky and round, long braided ash-brown beard, round riveted iron helmet with brass goggles pushed up, heavy riveted iron pauldrons, holding a short wide-mouthed hand cannon blunderbuss with a smoking barrel and teal runes engraved on it, a bandolier of round black powder bombs with lit sparkling fuses across the chest, small puffs of grey smoke around the gun, leather apron, chunky armored boots.`
- **Thorak** (Guerrier)
  `Character: Thorak, berserker of the dwarves, extremely broad and muscular, bare chest with old scars, bald head with a spiky crest of rusty orange hair and a huge rusty orange beard tied with iron rings, grim squinting glare, spiked iron bracers and a spiked shoulder strap, carrying over his shoulder a gigantic long-hafted double-bladed cleaver axe taller than himself, teal loincloth under a heavy leather belt with iron plates, wrapped dark trousers and bare stubby feet.`

#### Anciennes descriptions Nains (avant le style v3)

- **Faria ★** (Guerrier, capitaine)
  `Character: Faria, captain dwarf warrior, stocky female dwarf with braided red hair, ornate bronze and steel plate armor, war hammer and round shield with runes, fur cape, proud captain helmet.`
- **Baldur** (Archer)
  `Character: Baldur, dwarf gunner-archer, stocky, braided beard, heavy crossbow-blunderbuss hybrid with smoking barrel, bandolier of powder bombs, goggles on the helmet, bronze and leather armor.`
- **Thorak** (Guerrier)
  `Character: Thorak, dwarf warrior, very stocky, huge braided beard, long-hafted double-bladed battle axe, heavy steel armor with bronze trim, fur shoulders, roaring expression.`

### Kawap — grande puissance magique, vent et foudre
Version à utiliser : « Exemple rempli : Kawap » (style v4, section 2). Descriptions ci-dessous conservées pour mémoire.

Accents : cyan `#06b6d4`, plumes, totems.

- **Gramd'ah ★** (Mage, capitaine) — femme
  `Character: Gramd'ah, captain wind shaman of the Kawap, elderly wise woman with flowing white hair, feathered cyan robes swirling in a magical wind, tall totem staff topped with a glowing cyan orb, ornate feather headdress of a chief, swirling air around her.`
- **Kaliana** (Mage) — femme
  `Character: Kaliana, Kawap fire priestess, young woman in cyan and ember-orange robes, small carved ancestral totem on her back, palms holding a beam of burning light, feather earrings.`
- **Bawal** (Guerrier) — homme
  `Character: Bawal, Kawap pack-leader warrior, muscular man in light tribal armor with a wolf pelt over his head and shoulders, electrified spear crackling with cyan lightning, dynamic charging pose.`

### Gnome — défense tactique et explosifs
Version à utiliser : « Exemple rempli : Gnomes » (style v4, section 2). Descriptions ci-dessous conservées pour mémoire.

Accents : jaune moutarde `#eab308`, cuivre, champignons.

- **Muryn ★** (Archer, capitaine)
  `Character: Muryn, captain gnome grenadier-archer, small but confident, mushroom-cap shaped helmet with captain plume, mustard and copper armor, compact crossbow loaded with explosive bolts, belt of round bombs.`
- **Berim** (Tank)
  `Character: Berim, gnome tank, very round and sturdy, oversized riveted copper armor, grappling hook launcher on one arm, huge padded helmet, determined headbutt-ready posture.`
- **Duna** (Guerrier)
  `Character: Duna, old male gnome warrior-engineer, thin and wrinkled, very long grey-white beard, tall bent pointed slate hat with brass goggles, long dark cloak, tall steel staff topped with a mechanical claw and a glowing blue crystal.`

### Elfe — mobilité, régénération, archerie précise
Accents : vert `#22c55e`, bois, feuilles, lune.

- **Malfuri ★** (Tank, capitaine)
  `Character: Malfuri, captain elven druid-tank, tall elf in living bark and leaf armor, half transformed into a bear with clawed arm and bear-skull helm, roots growing from the boots, ornate antler crown of a captain, green glowing runes.`
- **Nerdaël** (Soutien)
  `Character: Nerdaël, elven healer, graceful, flowing green and silver robes, holding a bowl of glowing spring water, crescent moon pendant, leaves floating around, serene expression.`
- **Galmir** (Chasseur)
  `Character: Galmir, elven ranger, tall and lean, green hooded cloak, long elegant bow drawn with an arrow nocked, quiver full of feathered arrows, precise aiming pose.`

### Drakko — hommes-dragons, maîtres du feu
Accents : orange `#f97316`, écailles, braises.

- **Trakna ★** (Archer, capitaine)
  `Character: Trakna, captain dragonkin archer, reptilian humanoid with orange scales and small horns, ornate enamelled scale armor of a captain, large bow with a burning arrow, glowing dragon eye, embers floating.`
- **Jikh** (Archer)
  `Character: Jikh, small agile dragonkin archer, lighter build, orange and charcoal scales, short bow and a pouch of fire bombs, mouth open in an intimidating shriek, smoke puffs.`
- **Brakkar** (Guerrier)
  `Character: Brakkar, dragonkin warrior, massive, thick orange scales, enamelled shield and heavy curved sword, smoke rising from the nostrils, glowing ember cracks on the armor.`

### Dévian — style v3 : colosses du grand Nord, givre et fourrure
Identité : **colosses massifs**, épaules énormes sous des **manteaux de fourrure sombre hirsute**, armures de **fer et de pierre
gris ardoise**, visages cachés par des **heaumes sans visage, masques de pierre ou peinture de guerre bleue**,
**yeux cyan glacé lumineux**. Petits rivets ambre ternes. Magie : givre et runes cyan.

Apparence de faction (à coller entre le style commun et la ligne du héros) :
`Faction look (Devian, frozen north): cold palette of slate blue-grey, charcoal, dark shaggy fur, faded brown leather and worn iron, with a few small dull amber metal studs; icy cyan glow for eyes and magic; massive heavy-set builds with broad shoulders, thick limbs and huge fur mantles, grounded stance; faces hidden behind iron helms, stone masks or blue war paint; a few frost crystals and cold breath.`

- **Hönur ★** (Tank, capitaine)
  `Character: Hönur, captain and standard-bearer of the Devian, a towering frost giant warlord, the biggest of his clan, enormous mantle of dark shaggy fur over slate-grey stone-and-iron plate armor, huge armored gauntlets, a faceless rounded iron helm with a single vertical slit glowing icy cyan and a crown of short jagged iron spikes (captain), frost crystals growing on the armor edges, one hand planting a tall pole bearing a tattered dark slate banner with a pale glowing rune, wide leather belt with dull amber studs, fur-wrapped legs.`
- **Virgil** (Guerrier)
  `Character: Virgil, warrior of the Devian, a hulking brute with stone-grey skin like cracked rock, thick shaggy fur mantle, a cracked iron mask with two glowing icy cyan eyes and a deep diagonal scar slashed across the mask, bandaged forearms and leather bracers, carrying a massive stone-headed war hammer on a long haft, knees bent as if about to leap, torn dark loincloth over heavy leather trousers, fur-wrapped boots.`
- **Frigg** (Mage) — femme
  `Character: Frigg, frost seeress of the Devian, a tall strong woman, long pale blond hair in heavy braids, a band of dark blue war paint across her eyes like a mask, glowing icy cyan eyes, heavy fur mantle over a dark leather and chainmail tunic, layered tattered skirts and fur boots, holding a tall staff topped with a frozen raven skull and hanging bone charms, her other hand raised releasing small floating glowing cyan runes, mouth open in a haunting chant, cold breath.`

#### Anciennes descriptions Dévian (avant le style v3)

- **Hönur ★** (Tank, capitaine)
  `Character: Hönur, captain frost tank of the Devian, towering armored figure in frosted dark violet plate armor, carrying a tattered war banner on a pole, icy mist around the feet, horned captain helm with frost crystals.`
- **Virgil** (Guerrier)
  `Character: Virgil, Devian warrior, scarred face, dark violet and steel armor covered with frost, large jagged sword, ice wall shards on the shoulder guards, calm deadly stance.`
- **Frigg** (Mage, femme)
  `Character: Frigg, Devian frost witch, pale skin, long dark violet robes edged with ice, holding a staff topped with a frozen skull, singing pose with ghostly musical runes, cold blue breath.`

---

## 4. Vue de dos (nord-est), optionnelle

Même prompt, en remplaçant dans le bloc commun `facing bottom-right (south-east)` par :

```text
character facing away from the camera toward the upper-right (north-east), back and 3/4 rear view visible
```

Et en donnant l'image sud-est comme **référence de personnage** (voir ci-dessous) pour garder la même tenue.

---

## 5. Garder la cohérence selon l'outil

- **Midjourney** : ajoute `--ar 1:1 --style raw --v 7`. Génère d'abord **un capitaine** jusqu'à ce que le style te plaise,
  puis passe son image en référence de style (`--sref <url>`) pour tous les autres. Pour la vue de dos, utilise l'image
  du même héros en référence de personnage (`--oref <url>` ou `--cref <url>` selon la version).
  Midjourney ne fait pas de fond transparent : demande `plain flat light grey background` puis détoure
  (Photoshop, remove.bg, ou `rembg` en ligne de commande).
- **ChatGPT (génération d'image)** : précise « fond transparent, PNG ». Fais tous les héros d'une faction dans la
  **même conversation** en disant « même style exactement que l'image précédente », c'est ce qui donne la meilleure cohérence.
- **Leonardo / Stable Diffusion** : utilise le prompt négatif ci-dessus, une graine (seed) fixe, et si possible un
  ControlNet de pose avec la même silhouette pour tous ; activer « transparent background » (Leonardo) ou détourer avec `rembg`.

Astuce : génère 4 variantes par héros, garde la meilleure, et vérifie-la **réduite à 64 px de haut** : si on ne reconnaît
plus le rôle (arme, attribut), simplifie la description.

---

## 6. Planches de poses d'animation (une image par héros, ou une par faction)

Le plateau anime déjà les héros « à la main » (fente, recul, chute, saut) à partir d'**une seule image fixe**. Pour que
les coups se lisent vraiment, chaque héros reçoit quelques **poses clés** que le jeu affiche au bon moment de ces
mouvements. Ce ne sont pas des animations image par image : cinq poses suffisent, et un générateur d'images ne garde
pas un personnage identique sur plus.

Règles :

- **Une planche par héros** : cinq poses sur une ligne. C'est le format le plus net (Dévian, Nains).
- **Ou une planche par faction** : les trois héros d'un coup, une ligne par héros (3 lignes × 5 poses), avec un seul
  prompt (Kawap, Elfes ; voir « Planche de faction » plus bas). C'est plus rapide à générer, mais chaque pose est plus
  petite : demander un format **3:2 ou 4:3** (jamais 3:1, où trois lignes ne laissent qu'environ 220 px par pose) et la
  plus haute résolution proposée par l'outil.
- **Toujours joindre l'image validée du héros** comme référence : `src/assets/heroes/<faction>/<héros>-se.png`
  (à défaut, la planche de faction en précisant « le personnage de gauche / du milieu / de droite »).
- La **pose 1 reprend la référence telle quelle** : elle sert d'étalon pour remettre les autres poses à la bonne taille.
- **Aucun effet** dans l'image (traînées, étincelles, magie, sang) : ils seront ajoutés par les animations de sorts.
- Fond magenta, format large (3:1 de préférence, sinon 16:9), puis intégration par héros :

  ```bash
  python3 scripts/pose-sheet.py <planche> <faction> <héros>     # ex. virgil-poses.webp devian virgil
  python3 scripts/pose-sheet.py <planche> <faction> <héros> <héros> <héros>   # planche de faction, lignes de haut en bas
  ```

  Le script découpe les cinq poses dans `src/assets/heroes/<faction>/poses/` et écrit `poses.json` : pour chaque pose,
  son **point d'appui** (l'endroit posé au centre de la case), et la hauteur de la pose de repos qui sert d'étalon.
  Quand une arme touche le sol ou qu'un pied est levé, l'appui estimé est faux : le corriger à la main dans
  `poses.json` avec `"manual": true` (le script n'y touchera plus). `"scale"` (par héros) corrige la taille d'ensemble
  quand la pose de repos n'a pas les proportions de l'illustration (Hönur : ×1,08).
- Dès qu'un héros a ses poses, le plateau affiche sa **pose de repos** à la place de l'image `-se` (qui reste utilisée
  pour les portraits, la fiche et le duel de dés) : toutes les poses viennent ainsi de la même planche.
  Exception : avec `"rest": "se"` dans `poses.json`, le héros garde son illustration `-se` au repos et la planche ne
  sert qu'aux poses d'action (Kawap : poses trop petites pour servir d'image fixe).

Premier lot de poses (celles que le plateau sait déjà jouer) : repos, préparation d'attaque, frappe, coup reçu, K.O.
Un second lot viendra ensuite (marche, compétence, parade / esquive).

Le prompt = **le bloc du héros** suivi du **bloc commun**, collés l'un sous l'autre sans rien modifier.

### Bloc commun (à coller sous chaque bloc de héros)

```text
Rules for the whole sheet. It must be exactly the same character in all five poses: same face, same body proportions,
same outfit, same colors, same weapon and accessories as the attached reference, nothing added, nothing removed.
Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones
per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.

Layout: the five poses in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even a weapon, hair or fur; all five drawn at exactly the same scale; all of them resting on the
same invisible horizontal ground line; every pose entirely visible, nothing cropped by the edges of the image.
Same camera for all five: 3/4 view seen from slightly above, the character always turned toward the bottom-right of the
image, never facing the viewer and never turned to the left.

No visual effects at all: no motion lines, no speed streaks, no impact stars, no dust, no sparks, no magic, no smoke,
no blood splashes, no floating symbols (effects are added later by the game engine). Keep only the small glows that are
part of the character in the reference (eyes, runes carved on the equipment).

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no text, no labels, no numbers, no frame, no watermark.
```

### Dévian

Hönur frappe à mains nues (la bannière reste dans son dos), Virgil au marteau à deux mains, Frigg lance ses sorts de la
main libre (les runes et le souffle de sa référence ne sont pas redessinés : ce seront des effets du jeu).

```text
Animation pose sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Hönur, a giant helmeted colossus in white wolf fur with a banner strapped on his back. Draw this same character five
times, in these five poses, from left to right:
1) Idle: exactly the pose of the reference image, unchanged.
2) Attack wind-up: knees bent, weight on the back leg, one huge fist drawn far back behind his shoulder, the other
   forearm raised in front of him as a guard, torso twisted, ready to punch.
3) Attack strike: a heavy lunge toward the bottom-right, front knee bent, the fist that was drawn back now punched
   straight out at full arm's length toward the bottom-right, shoulders following through, fur and banner swept backward.
4) Hurt: staggering backward toward the upper-left, torso and helmeted head thrown back, one forearm raised across his
   chest, the other arm flung out for balance, one foot lifting off the ground.
5) Knocked out: collapsed and lying flat on the ground on his side, body horizontal, limbs limp, fists open, the helm
   resting on the ground, the banner pole fallen flat on the ground beside him with the banner crumpled.
```

```text
Animation pose sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Virgil, a lean red-haired viking with a scar across his face, holding a huge stone war hammer. Draw this same character
five times, in these five poses, from left to right:
1) Idle: exactly the pose of the reference image, unchanged.
2) Attack wind-up: the hammer raised high above and behind his head with both hands, back arched, chest open,
   one leg stepping forward, long red hair thrown back.
3) Attack strike: the hammer swung all the way down in front of him: body bent forward in a deep lunge, both arms
   extended, the hammer head low near the ground toward the bottom-right, hair whipping forward.
4) Hurt: recoiling backward toward the upper-left, head snapped to the side, eyes shut and teeth clenched, one hand
   letting go of the hammer and pressed against his chest, the hammer hanging low in the other hand, knees buckling.
5) Knocked out: lying flat on his back on the ground, body horizontal, arms spread, eyes closed, red hair spread on
   the ground, the hammer lying on the ground beside him.
```

```text
Animation pose sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Frigg, a blond frost seeress with long braids, a dark fur mantle and a tall staff topped with a bird skull. Draw this
same character five times, in these five poses, from left to right. In all five poses there are no floating runes and
no puff of breath, even though the reference shows some:
1) Idle: exactly the pose of the reference image, mouth open in a chant, free hand raised and open.
2) Spell wind-up: the staff held upright close to her body, her free hand drawn back near her shoulder with the
   fingers curled as if gathering power, chest filled with a deep breath, mouth closed, head slightly lowered.
3) Spell release: stepping forward, her free arm thrust straight out toward the bottom-right, palm open and fingers
   spread, mouth wide open in a shout, the staff tilted forward with the bird skull pointing the same way, braids and
   fur swept backward.
4) Hurt: flinching backward toward the upper-left, both hands gripping the staff planted on the ground to stay
   standing, head turned away, eyes shut, braids flying forward, knees bending.
5) Knocked out: lying on her side on the ground, body horizontal, eyes closed, braids spread on the ground, one arm
   stretched out, the staff fallen flat on the ground beside her.
```

### Nains

Thorak frappe à la hache à deux mains, Faria au marteau (le sceptre reste dans l'autre main), Baldur tire au canon :
ses poses 2 et 3 sont la visée puis le recul (la fumée de sa référence n'est pas redessinée : ce sera un effet du jeu).
Chaque bloc rappelle les proportions de nain, sinon le générateur allonge les personnages dans les poses d'action.

```text
Animation pose sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Thorak, a short and extremely wide dwarf berserker, bare-chested, with a spiky orange crest, a huge braided orange beard
and a gigantic double-bladed axe. Keep his dwarf proportions in every pose (about three heads tall, never taller or
slimmer). Draw this same character five times, in these five poses, from left to right:
1) Idle: exactly the pose of the reference image, unchanged, the axe resting on his shoulder.
2) Attack wind-up: the axe lifted off his shoulder and raised high above and behind his head with both hands,
   back arched, chest out, mouth open in a roar, one foot stepping forward.
3) Attack strike: the axe chopped all the way down in front of him: body bent forward in a deep lunge, both arms
   extended, the axe blade low near the ground toward the bottom-right, beard whipping forward.
4) Hurt: recoiling backward toward the upper-left, head thrown back, eyes shut and teeth clenched, one hand
   clutching his chest, the axe hanging low in the other hand with its head touching the ground, knees buckling.
5) Knocked out: lying flat on his back on the ground, body horizontal, arms spread, eyes closed, beard resting on
   his chest, the axe lying on the ground beside him.
```

```text
Animation pose sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Faria, a short and very wide dwarf woman with thick platinum-blond braids, a brown bear pelt worn as a hooded cloak,
ivory plate armor with gold trim, a massive square stone warhammer and a short golden sceptre. Keep her dwarf proportions
in every pose (about three heads tall, never taller or slimmer). Draw this same character five times, in these five
poses, from left to right:
1) Idle: exactly the pose of the reference image, unchanged, one fist resting on the hammer standing on the ground.
2) Attack wind-up: the stone hammer lifted off the ground and swung far back over her shoulder with one arm, torso
   twisted, the golden sceptre held out in front of her in the other hand, the bear cloak swinging.
3) Attack strike: the hammer swung down in a wide arc in front of her: body leaning into the blow, the hammer head
   low near the ground toward the bottom-right, the sceptre arm pulled back for balance, braids and cloak whipping.
4) Hurt: stumbling backward toward the upper-left, head turned aside, eyes shut and teeth clenched, the sceptre arm
   raised across her chest like a shield, the hammer dragging on the ground behind her.
5) Knocked out: lying on her back on the ground, body horizontal, eyes closed, braids spread out, the bear pelt
   spread under her, the hammer and the sceptre lying on the ground beside her.
```

```text
Animation pose sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Baldur, a short, round and stocky dwarf gunner with a long braided brown beard, brass goggles pushed up on his helmet,
a bandolier of round black bombs and a short wide-mouthed hand cannon. Keep his dwarf proportions in every pose (about
three heads tall, never taller or slimmer). Draw this same character five times, in these five poses, from left to
right. In all five poses there is no smoke at the muzzle of the cannon, even though the reference shows some; the tiny
flames on the bomb fuses stay as in the reference:
1) Idle: exactly the pose of the reference image, the cannon held across his body with both hands.
2) Shot wind-up: taking aim: the cannon raised to his shoulder and pointed toward the bottom-right, one eye closed,
   legs spread wide and braced, leaning forward into the weapon.
3) Shot fired: the recoil: the cannon kicked up and back, his whole body thrown backward, shoulders up, beard and
   braids blown backward, one foot sliding back; no muzzle flash and no smoke.
4) Hurt: staggering backward toward the upper-left, head snapped to the side, eyes shut, the goggles slipping, the
   cannon lowered in one hand, the other arm flung out for balance.
5) Knocked out: lying on his back on the ground, body horizontal, round belly up, arms spread, eyes closed, the
   cannon fallen on the ground beside him.
```

### Kawap

Gramdah et Kaliana lancent des sorts (pose 2 : l'élan, pose 3 : le sort part), Bawal frappe avec ses deux lames-anneaux.
Les effets magiques de leurs références ne sont pas redessinés (volute de vent au bout du bâton de Gramdah, étincelles
dans la main de Kaliana, éclairs sur les lames de Bawal) : ce seront des effets du jeu. Les marques et gemmes turquoise
de leurs écailles et de leur tenue, elles, restent. Chaque bloc demande une **queue enroulée près du corps** : une
longue queue étalée touche la pose voisine et fausse la découpe.

```text
Animation pose sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Gramdah, an old hunched reptilian witch with a hooded cobra head and sandy yellow scales, carrying on her bent back a
huge bundle wrapped in red bandages topped with three skulls and two big ivory horns, leaning on a tall crooked wooden
staff with a hooked top and two small brass bells. Keep her hunched back, her short legs and the size of the bundle in
every pose, and keep her tail curled close to her body. Draw this same character five times, in these five poses, from
left to right. In all five poses there is no turquoise wind swirl around the staff, even though the reference shows
one; the glowing turquoise markings on her scales stay as in the reference:
1) Idle: exactly the pose of the reference image, one clawed hand leaning on the staff planted on the ground.
2) Spell wind-up: the staff lifted off the ground and pulled back against her shoulder with both clawed hands, body
   crouched even lower, cobra hood spread wide, head lowered, mouth closed.
3) Spell release: one step forward, the hooked top of the staff thrust out toward the bottom-right at arm's length,
   her other clawed hand stretched forward with the fingers spread, mouth wide open in a hiss with the forked tongue
   out, the bells and the little skeleton arm swinging backward.
4) Hurt: flinching backward toward the upper-left, both hands clinging to the staff planted on the ground to stay
   standing, cobra head thrown back, eyes shut, the bundle of skulls tipping backward, knees bending.
5) Knocked out: collapsed on her side on the ground, body horizontal, eyes closed, cobra hood folded, the bundle of
   skulls still strapped on her back and resting on the ground, the staff fallen flat on the ground beside her.
```

```text
Animation pose sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Kaliana, a slender upright reptilian shaman woman with a cobra head and a big striped hood, sandy yellow scales, dark
spiked feather shoulder pads set with turquoise gems, a long deep indigo-blue skirt and a long tail ending in a tuft of
brown fur. She holds no weapon: she casts with her bare clawed hands. Keep her tail curled close to her body in every
pose. Draw this same character five times, in these five poses, from left to right. In all five poses there are no
turquoise sparks and no magic in her hands, even though the reference shows some; the glowing turquoise stripes on her
scales and the turquoise gems of her outfit stay as in the reference:
1) Idle: exactly the pose of the reference image, one clawed hand raised and open at shoulder height.
2) Spell wind-up: both clawed hands drawn back together beside her hip, away from the bottom-right, as if holding an
   invisible ball, knees bent, torso twisted and coiled like a spring, cobra hood spread wide, head lowered, mouth
   closed.
3) Spell release: a long step forward, both arms thrust straight out toward the bottom-right, palms open and claws
   spread, mouth wide open in a hiss with the forked tongue out, skirt and feathers swept backward.
4) Hurt: recoiling backward toward the upper-left, torso arched back, head snapped to the side, eyes shut, both
   forearms crossed in front of her chest, one foot lifting off the ground.
5) Knocked out: lying on her side on the ground, body horizontal, eyes closed, cobra hood folded, one arm stretched
   out, the skirt spread on the ground, the tail lying limp and curled next to her legs.
```

```text
Animation pose sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Bawal, a lean wiry lizard warrior with sandy yellow scales, a spiky crest of turquoise fins along his head and neck, a
wide grin full of sharp teeth, a teal sleeveless tunic, brown leather armor plates with brass rivets and a red sash,
holding in EACH hand an identical round steel ring-blade. Both ring-blades must be visible in every pose, and his long
tail stays curled close to his body. Draw this same character five times, in these five poses, from left to right. In
all five poses there are no lightning bolts around the ring-blades, even though the reference shows some; the turquoise
fins and markings of his scales stay as in the reference:
1) Idle: exactly the pose of the reference image, in a low crouch, one ring-blade in each hand held out to the sides.
2) Attack wind-up: crouched even lower like a coiled spring, weight on the back leg, both ring-blades drawn back
   together to one side of his body, away from the bottom-right, torso twisted, head low, eyes fixed on the target.
3) Attack strike: a long explosive lunge toward the bottom-right, front leg stretched far forward, the front arm fully
   extended slashing its ring-blade out toward the bottom-right, the other ring-blade swept far behind him, jaws open.
4) Hurt: thrown backward toward the upper-left, torso arched back, head snapped to the side, eyes shut and jaws
   clenched, both arms flung outward still holding the ring-blades, one foot lifting off the ground.
5) Knocked out: lying on his back on the ground, body horizontal, limbs limp, eyes closed, jaws half open, the two
   ring-blades fallen flat on the ground on either side of him.
```

### Planche de faction : Elfes (les trois héros en une seule image)

Un seul prompt, à coller tel quel, en joignant **les trois images de référence** : `elfe/malfuri-se.png`,
`elfe/nerdael-se.png`, `elfe/galmir-se.png`. Format **3:2 ou 4:3**, résolution maximale. Intégration :
`python3 scripts/pose-sheet.py <planche> elfe malfuri nerdael galmir`.

Malfuri frappe avec ses griffes de cristal, Nerdaël lance ses sorts avec son bâton, Galmir tire à l'arc (pose 2 : il
se cabre en bandant l'arc, pose 3 : la flèche est partie et n'est pas dessinée, c'est le jeu qui l'affiche). Les
volutes de brume autour des épaules de Malfuri ne sont pas redessinées ; ses griffes de cristal, la goutte d'eau du
bâton de Nerdaël et les yeux lumineux restent, sans halo.

```text
Animation pose sheet for a fantasy tactics video game: three characters, five poses each, 15 figures in total.
Use the three attached images as the exact character references: Malfuri (the bear), Nerdaël (the woman with the
mane of red leaves) and Galmir (the deer centaur).

Layout: a strict grid of 3 rows and 5 columns on a landscape image. Top row = Malfuri, middle row = Nerdaël,
bottom row = Galmir. Each row shows the same character five times. The five columns are the same five poses for
every row, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

TOP ROW, Malfuri: a huge upright bear-man, thick pale cream fur, dark brown bear face with glowing cyan eyes, a crown
of twisted branches with small green leaves, a mantle of big green leaves on his shoulders, bracers of red and green
leaves, long claws of turquoise crystal on both hands, a braided vine belt with a white fang, roots wrapped around his
feet. He fights with his claws only. No cyan mist wisps around his shoulders in any pose, even though the reference
shows some.
1) Idle: exactly the pose of his reference image, standing upright, both arms hanging, mouth open in a growl.
2) Attack wind-up: knees bent, torso twisted away from the bottom-right, one enormous arm raised high and pulled far
   back above his shoulder with the crystal claws spread open, the other arm in front of his chest, head lowered.
3) Attack release: a heavy lunge toward the bottom-right, the raised arm swung down and forward at full reach, crystal
   claws slashing toward the bottom-right, the other arm thrown behind him, jaws wide open in a roar.
4) Hurt: staggering backward toward the upper-left, torso leaning back, head turned away with the eyes shut and the
   teeth clenched, both forearms raised in front of his chest, one foot lifting off the ground.
5) Knocked out: collapsed on his side on the ground, body horizontal, limbs limp, eyes closed, jaws half open, the
   crown of branches still on his head.

MIDDLE ROW, Nerdaël: a slender elf woman with pale green skin, pointed ears and glowing cyan eyes, a huge mane of red
and wine-red autumn leaves falling down to her calves, a cape and a dress made of brown, orange and olive leaves,
brown heeled boots, holding a tall staff of twisted living wood wrapped in a vine with small red leaves, topped with a
turquoise water droplet and a small pale crescent moon. The droplet keeps its flat turquoise color but has no halo, no
rays and no sparkles around it.
1) Idle: exactly the pose of her reference image, standing straight, one hand holding the staff planted on the ground.
2) Spell wind-up: the staff lifted off the ground and pulled back diagonally against her shoulder with both hands,
   knees bent, torso turned away from the bottom-right, head lowered, mouth closed.
3) Spell release: one long step forward, the top of the staff thrust out toward the bottom-right at arm's length, her
   free hand stretched forward with the fingers spread, mouth open in a shout, leaf mane and cape swept backward.
4) Hurt: recoiling backward toward the upper-left, both hands clinging to the staff planted on the ground to stay
   standing, torso arched back, head snapped to the side, eyes shut, knees bending.
5) Knocked out: lying on her side on the ground, body horizontal, eyes closed, the leaf mane spread on the ground, the
   staff fallen flat on the ground right beside her.

BOTTOM ROW, Galmir: a deer centaur. Lower body of a slender brown deer with pale spots, four thin legs with white
socks and dark hooves, a short white tail; upper body of a lean bare-chested man with long dark brown hair, red and
orange leaves in his hair, two big pale antlers, pointed ears, glowing cyan eyes, dark leather bracers, a teal sash
across his chest, a skirt of green leaves and teal cloth, a red quiver full of arrows strapped on his deer flank, and a
big wooden longbow wrapped with small green leaves. He is a centaur with four deer legs in every pose, never a man on
two legs, and he keeps his bow in every pose.
1) Idle: exactly the pose of his reference image, standing on his four legs, bow raised, an arrow nocked and drawn,
   aiming forward.
2) Shot wind-up: rearing up slightly on his hind legs, both front hooves off the ground and bent, torso leaning back,
   the bow tilted upward, the string pulled even further back past his ear with the arrow still on the bow.
3) Shot release: all four hooves back on the ground, body leaning forward, the bow arm fully extended toward the
   bottom-right, the other hand flung open behind his head, the bowstring straight and empty: the arrow has just left
   and is NOT drawn anywhere in the image.
4) Hurt: shying backward toward the upper-left, front legs lifted and bent, torso twisted away, head snapped to the
   side with the eyes shut, the bow lowered in one hand, the other forearm raised in front of his face.
5) Knocked out: lying on his side on the ground, the four deer legs folded, the human torso slumped flat on the
   ground, eyes closed, antlers still on his head, the bow fallen flat on the ground right beside him.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from another row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure touches
or overlaps another figure, and nothing crosses into another row or column: not the antlers, the crown of branches,
the staff, the bow, a tail or the leaf mane. Within a row, all five poses are drawn at exactly the same scale and rest
on the same invisible horizontal ground line. The three characters do not need to share the same scale: size each one
so that its standing poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing
cropped by the edges of the image.

Same camera for all 15 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no motion lines, no speed streaks, no impact stars, no dust, no sparks, no magic, no mist,
no smoke, no blood, no flying arrow, no floating symbols (effects are added later by the game engine). Keep only what
is part of the characters: the glowing eyes, the crystal claws and the water droplet of the staff.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Planche de faction : Drakko (les trois héros en une seule image)

Un seul prompt, à coller tel quel, en joignant **les trois images de référence** : `drakko/trakna-se.png`,
`drakko/jikh-se.png`, `drakko/brakkar-se.png`. Format **3:2 ou 4:3**, résolution maximale. Intégration :
`python3 scripts/pose-sheet.py <planche> drakko trakna jikh brakkar`.

Les Drakko **volent** : comme sur leurs références, ils restent en l'air, pieds pendants, dans les poses 1 à 4, et ne
touchent le sol qu'au K.O. Leurs ailes sont demandées **relevées et à demi repliées** : grandes ouvertes, elles
toucheraient la pose voisine et fausseraient la découpe. Trakna crache le feu (l'arc reste dans son dos), Jikh lance
une bombe, Brakkar frappe avec son couperet. Ne sont pas redessinés : le souffle et les boules de feu de Trakna, les
étincelles des mèches de Jikh, la fumée verte de Brakkar, ni la bombe une fois lancée (c'est le jeu qui l'affiche).
Les cheveux de flammes et les ailes de braise de Trakna, eux, font partie du personnage et restent.

```text
Animation pose sheet for a fantasy tactics video game: three characters, five poses each, 15 figures in total.
Use the three attached images as the exact character references: Trakna (the woman with flame hair and ember wings),
Jikh (the lean one holding a round bomb) and Brakkar (the big one with the curved cleaver).

Layout: a strict grid of 3 rows and 5 columns on a landscape image. Top row = Trakna, middle row = Jikh,
bottom row = Brakkar. Each row shows the same character five times. The five columns are the same five poses for
every row, from left to right: 1) idle, 2) attack wind-up, 3) attack release, 4) hurt, 5) knocked out.

All three are winged dragonkin who fly: in poses 1 to 4 each of them hovers in the air exactly as in its reference,
legs hanging, feet off the ground; only in pose 5 do they lie on the ground. In every pose the two dragon wings are
held raised and half-folded close above the shoulders, never spread wide to the sides, so that each figure stays
compact.

TOP ROW, Trakna: a tall dragonkin woman with ash-grey skin, a draconic head with two big curled ram horns and glowing
yellow eyes, hair made of bright yellow and orange flames, a dusty violet bolero with puffed sleeves, a long brick-red
corset dress torn at the hem, a leather belt with a pouch, a dark wooden longbow strapped on her back, clawed hands,
dark clawed feet with pale ankle wraps, and dragon wings whose membranes are ember orange with burning frayed edges.
Her flame hair and ember wings are part of her and stay in every pose. But there is no fire breath and no ball of
flame in her hands in any pose, even though the reference shows them: her hands are empty and her mouth breathes
nothing. The longbow always stays on her back.
1) Idle: the pose of her reference image, hovering upright, both empty clawed hands open at hip height, mouth closed.
2) Fire-breath wind-up: torso leaning back and chest swelling as she inhales, head pulled back with the jaws shut,
   both arms drawn back behind her hips with the fists clenched, knees bending.
3) Fire-breath release: whole body thrown forward toward the bottom-right, neck stretched out, jaws wide open (no
   fire drawn), both arms flung backward, the dress swept backward.
4) Hurt: knocked backward toward the upper-left, torso arched back, head snapped to the side, eyes shut, both
   forearms crossed in front of her chest, legs swinging forward.
5) Knocked out: lying on her side on the ground, body horizontal, eyes closed, both wings folded limp against her
   back, the dress spread on the ground, the flame hair small and low.

MIDDLE ROW, Jikh: a lean agile dragonkin with a dark purple-brown dragon head, two long swept-back horns and glowing
yellow eyes, a red hooded scarf and a tattered red cape, a ragged olive-green tunic and skirt, arms and legs wrapped
in cream bandages, a leather belt carrying three round dark bombs, dark purple clawed feet with orange claws, and two
small tattered olive-grey dragon wings. In poses 1 and 2 one hand holds one round dark bomb with a short fuse. No
flame, no spark and no glow on any fuse in any pose, even though the reference shows some.
1) Idle: the pose of the reference image, hovering in a light leap, one hand raised holding the bomb at head height.
2) Throw wind-up: torso twisted away from the bottom-right, the arm holding the bomb pulled far back behind the head,
   the other arm pointing forward toward the bottom-right for balance, knees tucked up, head low.
3) Throw release: body whipped forward toward the bottom-right, the throwing arm fully extended forward with the hand
   open and EMPTY, the other arm swung behind, cape swept backward: the bomb has just left and is NOT drawn anywhere
   in the image (the three bombs on the belt are still there).
4) Hurt: thrown backward toward the upper-left, torso arched back, head snapped to the side, eyes shut, both empty
   hands flung outward, legs kicked forward.
5) Knocked out: lying on the back on the ground, body horizontal, limbs limp, eyes closed, both wings folded flat
   under the body, the three bombs still on the belt.

BOTTOM ROW, Brakkar: a big hulking dragonkin man with a dark horned dragon head, glowing yellow eyes and a fanged maw,
a thick dusty violet fur collar and a tattered violet coat, a red scarf and red tabard, studded tan leather shoulder
plates and bracers, a wide belt with a round buckle, huge clawed hands and clawed feet, large tattered grey-green
dragon wings with orange-tipped claws, holding in one hand a big curved pale cleaver blade with a notched back. He
keeps the cleaver in his hand in poses 1 to 4. No green smoke wisps on his shoulders in any pose, even though the
reference shows some.
1) Idle: the pose of the reference image, hovering heavily, the cleaver held low and horizontal in front of his legs,
   the other clawed hand open at his side.
2) Attack wind-up: torso twisted away from the bottom-right, the cleaver raised high and pulled far back above his
   shoulder, the other arm stretched forward for balance, head lowered, jaws clenched.
3) Attack release: a heavy dive toward the bottom-right, the cleaver swung down and forward at full reach, blade
   pointing toward the bottom-right, the other arm thrown behind him, jaws wide open in a roar.
4) Hurt: knocked backward toward the upper-left, torso leaning back, head turned away with the eyes shut, the free
   forearm raised in front of his face, the cleaver lowered at his side, legs swinging forward.
5) Knocked out: collapsed face down on the ground, body horizontal, limbs limp, eyes closed, both wings folded limp
   over his back, the cleaver fallen flat on the ground right beside him.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same head, same body
proportions, same outfit, same colors, same wings, same weapon and accessories as its reference, nothing added,
nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D vector illustration
in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no
gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure touches
or overlaps another figure, and nothing crosses into another row or column: not a wing tip, a horn, a tail, the
cleaver, the cape or the dress. Within a row, all five poses are drawn at exactly the same scale, and in poses 1 to 4
the lowest foot hangs at the same height. The three characters do not need to share the same scale: size each one so
that its hovering poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing
cropped by the edges of the image.

Same camera for all 15 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no fire breath, no fireballs, no flames in the hands, no lit fuses, no sparks, no smoke, no
embers flying off, no motion lines, no speed streaks, no impact stars, no dust, no blood, no flying bomb, no floating
symbols (effects are added later by the game engine). Keep only what is part of the characters: the glowing yellow
eyes, Trakna's flame hair and the burning edges of her wings.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Planche de faction : Gnomes (les trois héros en une seule image)

Un seul prompt, à coller tel quel, en joignant **les trois images de référence** : `gnome/muryn-se.png`,
`gnome/berim-se.png`, `gnome/duna-se.png`. Format **3:2 ou 4:3**, résolution maximale. Intégration :
`python3 scripts/pose-sheet.py <planche> gnome muryn berim duna`.

Muryn tire au lance-grenades (pose 2 : il épaule et vise, pose 3 : le recul du tir, sans flamme ni projectile, c'est
le jeu qui les affiche), Berim lance son grappin au bout de sa chaîne à l'abri de son bouclier, Duna frappe avec son
bâton à pince. La fumée du canon de Muryn n'est pas redessinée ; les joints orange chauffés à blanc et les cristaux
bleus font partie de l'équipement et restent.

```text
Animation pose sheet for a fantasy tactics video game: three characters, five poses each, 15 figures in total.
Use the three attached images as the exact character references: Muryn (the round gnome with the big launcher),
Berim (the tall one with the deer-skull shield and the chained hook) and Duna (the thin old one with the claw staff).

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape with a 3:2 aspect ratio, not a wide banner.
Top row = Muryn, middle row = Berim, bottom row = Duna. Each row shows the same character five times. The five
columns are the same five poses for every row, from left to right: 1) idle, 2) attack wind-up, 3) attack release,
4) hurt, 5) knocked out.

TOP ROW, Muryn: a short round gnome with long pointed ears, a big nose and a thick white beard, a tall floppy pointed
dark purple hat with a brass gear badge, a single round blue monocle lens over one eye, riveted gunmetal shoulder
plates with glowing orange heat seams, a barrel-shaped machine pack on his back with glowing orange slits, a teal
tunic, brown leather gloves, a belt carrying three round bombs with orange slits, heavy steel-capped boots, and a big
heavy launcher made of wood and riveted steel with a wide muzzle holding a blue crystal. He holds the launcher with
both hands in poses 1 to 4. No smoke at the muzzle in any pose, even though the reference shows some.
1) Idle: exactly the pose of his reference image, standing, the launcher held across his body with both hands.
2) Shot wind-up: feet planted wide apart, knees bent, the launcher raised onto his shoulder and aimed toward the
   bottom-right, head tilted down behind it with his monocle eye on the sights, beard pressed against the weapon.
3) Shot release: the recoil of the shot: the muzzle kicked upward, his whole body shoved backward toward the upper-left
   and leaning back, one foot lifting off the ground, the tip of his hat and his beard flung backward. No muzzle flash,
   no smoke and no projectile drawn.
4) Hurt: knocked backward toward the upper-left, torso leaning back, head turned away with the eyes squeezed shut and
   the teeth clenched, the launcher dropped low in one hand, the other arm raised in front of his face.
5) Knocked out: lying flat on his back on the ground, body horizontal, arms and legs spread, eyes closed, the hat
   still on his head, the launcher fallen flat on the ground right beside him.

MIDDLE ROW, Berim: a tall broad half-man half-gnome with long pointed ears, a big nose, a grey beard and glowing
orange eyes, an iron half-helm under a dark slate pointed hood, big spiked gunmetal shoulder plates with brass trims
and glowing orange cracks, a teal tunic crossed by leather straps, a wide belt with a brass buckle, pouches and a
brass gear, heavy boots. On one arm a big wooden shield with a riveted iron rim and a pale deer skull with antlers and
glowing orange eyes; in the other hand a short heavy iron chain ending in a big three-clawed iron grappling hook. The
chain is always short, no longer than his arm. He keeps the shield and the hook in every pose.
1) Idle: exactly the pose of his reference image, standing, the shield in front of his side, the hook hanging low on
   its chain from his other fist.
2) Attack wind-up: knees bent, the shield raised in front of his chest toward the bottom-right, the arm holding the
   chain pulled far back behind him, the hook swung up behind his shoulder, head lowered behind the shield rim.
3) Attack release: one heavy step forward, the chain arm whipped forward at full reach toward the bottom-right, the
   short chain stretched out straight with the hook at its end, claws forward, the shield swung out to the side, mouth
   open in a shout.
4) Hurt: pushed backward toward the upper-left, crouching behind the shield raised high, head ducked and turned away,
   eyes shut, the hook dangling low, one foot sliding backward.
5) Knocked out: collapsed on his back on the ground, body horizontal, eyes closed, the shield lying flat on the ground
   against him, the chain and the hook lying on the ground right beside him.

BOTTOM ROW, Duna: a thin wrinkled old gnome engineer with long pointed ears, a very long pointed nose, a grumpy squint
and an extremely long grey-white beard reaching the knees, a tall bent pointed dark purple hat with a brass band and a
pair of brass goggles with blue lenses, a long ragged dark purple cloak, gunmetal shoulder plates, a teal tunic, brown
leather gloves, a belt with a pouch and a big brass wrench, brown boots, and a tall staff of dark steel with brass
rings, topped with a two-pronged iron claw holding a blue crystal. The staff stays in hand in poses 1 to 4.
1) Idle: exactly the pose of the reference image, standing, one fist on the hip, the other hand holding the staff
   upright, planted on the ground.
2) Attack wind-up: the staff gripped with both hands and pulled back over the shoulder like a spear, the claw end
   pointing back toward the upper-left, knees bent, body twisted away from the bottom-right, head low.
3) Attack release: a long lunge toward the bottom-right, the staff thrust forward with both hands at full reach, the
   claw end pointing toward the bottom-right, beard, cloak and hat tip swept backward, mouth open in a shout.
4) Hurt: recoiling backward toward the upper-left, torso arched back, head snapped to the side, eyes shut, one hand
   clinging to the staff planted on the ground, the other arm raised in front of the face, the hat tipping backward.
5) Knocked out: lying on the side on the ground, body horizontal, eyes closed, the long beard spread on the ground,
   the hat still on the head, the staff fallen flat on the ground right beside the body.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same face, same body
proportions, same outfit, same colors, same weapon and accessories as its reference, nothing added, nothing removed,
and no item borrowed from another row. Same art style as the references: flat 2D vector illustration in a low-poly
faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients, no texture,
soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure touches
or overlaps another figure, and nothing crosses into another row or column: not a hat tip, the launcher, the chain and
hook, the shield antlers, the staff or a cloak. Within a row, all five poses are drawn at exactly the same scale and
rest on the same invisible horizontal ground line. The three characters do not need to share the same scale: size each
one so that its standing poses fill most of the height of its row. Every figure entirely visible, with a margin,
nothing cropped by the edges of the image.

Same camera for all 15 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no muzzle flash, no smoke, no steam, no projectile, no explosion, no sparks, no magic, no
motion lines, no speed streaks, no impact stars, no dust, no blood, no floating symbols (effects are added later by the
game engine). Keep only what is part of the equipment: the glowing orange heat seams and slits, the blue crystals and
lenses, and the glowing orange eyes of Berim and of his shield.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Planche de faction : Nalga (les trois héros en une seule image)

Un seul prompt, à coller tel quel, en joignant **les trois images de référence** : `nalga/aata-se.png`,
`nalga/hunapo-se.png`, `nalga/marama-se.png`. Intégration :
`python3 scripts/pose-sheet.py <planche> nalga aata hunapo marama`.

Tous frappent au corps à corps : Aata et Hunapo au trident, Marama avec ses deux lames de corail. Ils n'ont pas de
jambes : dans les poses 1 à 4 ils se tiennent dressés sur leur **queue enroulée sous eux**, jamais étalée (elle
toucherait la pose voisine). Les bulles, les éclaboussures et la fumée d'ombre de Marama ne sont pas redessinées ; la
chevelure d'écume d'Aata fait partie du personnage et reste.

```text
Animation pose sheet for a fantasy tactics video game: three characters, five poses each, 15 figures in total.
Use the three attached images as the exact character references: Aata (the huge bearded merman with a crown and a
trident), Hunapo (the hammerhead shark-man with a trident) and Marama (the naga woman with two curved blades). Ignore
any small stray fragment near the edges of a reference image: it is not part of the character.

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape with a 3:2 aspect ratio, not a wide banner.
Top row = Aata, middle row = Hunapo, bottom row = Marama. Each row shows the same character five times. The five
columns are the same five poses for every row, from left to right: 1) idle, 2) attack wind-up, 3) attack release,
4) hurt, 5) knocked out.

All three are sea creatures with a long thick tail instead of legs. In poses 1 to 4 each of them stands upright on
its tail, which stays coiled under and close behind the body and touches the ground; the tail is never stretched far
out to the side. They never have legs or feet.

TOP ROW, Aata: a massive heavy old merman with a huge barrel chest and enormous arms, grey-green skin with pale bony
studs on the shoulders and a ridge of pale bone spikes along his back, a long dark green seaweed beard, glowing orange
eyes, a jagged dark iron crown with white sea-foam flowing up and back from it like hair, a spiked dark iron bracer, a
leather belt with a pale shell buckle and a string of bone beads, a ragged muted violet loincloth, a thick grey fish
tail with pale spots and a pale fin, and a tall dark iron trident wrapped with a violet rag. His sea-foam hair is part
of him and stays in every pose, but there are no loose bubbles around him.
1) Idle: exactly the pose of his reference image, upright on his coiled tail, the trident held upright in one fist,
   its butt on the ground.
2) Attack wind-up: the trident gripped with both hands and pulled far back beside his hip, prongs pointing toward the
   bottom-right, torso twisted away from the bottom-right, head lowered, the tail coiled tighter under him.
3) Attack release: his whole torso thrown forward toward the bottom-right, the trident thrust out with both hands at
   full reach, prongs toward the bottom-right, mouth open in a roar, beard and foam hair swept backward.
4) Hurt: knocked backward toward the upper-left, torso leaning back, head turned away with the eyes shut and the teeth
   clenched, one forearm raised in front of his face, the trident lowered in the other fist.
5) Knocked out: collapsed on his side on the ground, body horizontal, eyes closed, the crown still on his head, the
   tail limp and curled close to his body, the trident fallen flat on the ground right beside him.

MIDDLE ROW, Hunapo: a lean muscular shark-man with a wide hammerhead shark head, a glowing yellow eye at each tip of
the head, a mouth of small jagged teeth and a dorsal fin on his back, grey-green skin, one dark iron shoulder plate
held by a leather strap across his chest, a brown leather bracer with small bone spikes, a ragged brick-red and dark
violet loincloth with a few hanging teeth, a long dark grey shark tail with pale spots ending in a forked fin, and a
long dark iron trident. No bubbles around him in any pose, even though the reference shows some.
1) Idle: exactly the pose of his reference image, upright on his coiled tail, the trident held across his body with
   both hands.
2) Attack wind-up: the trident raised above his shoulder like a harpoon and pulled far back, prongs pointing toward
   the bottom-right, the other arm stretched forward for balance, body coiled low on his tail, jaws shut.
3) Attack release: a fast dive forward toward the bottom-right, the trident thrust down and forward at full reach with
   both hands, jaws wide open showing all his teeth, the tail whipped up behind him but kept close.
4) Hurt: thrown backward toward the upper-left, torso arched back, hammerhead snapped to the side, eyes shut, one arm
   flung outward, the trident held low in the other hand.
5) Knocked out: lying on his back on the ground, body horizontal, arms limp, eyes closed, jaws half open, the tail
   limp and curled close to his body, the trident fallen flat on the ground right beside him.

BOTTOM ROW, Marama: a slender naga woman with grey skin, pale fin-shaped ears, sharp glowing yellow eyes, long black
dreadlocks bound with gold rings, a necklace and earrings of pearls, gold armbands and bracelets, a wrapped dark
wine-purple top, dark purple forearm wraps, a braided rope belt with a pale shell, a ragged wine-purple skirt, a long
deep green serpent tail with a pale belly and pale spots, and in EACH hand a short curved blade of pale coral. Both
blades must be visible in every pose. No bubbles and no dark shadow smoke around her in any pose.
1) Idle: exactly the pose of her reference image, upright on her coiled tail, one blade held low in each hand.
2) Attack wind-up: body coiled low on her tail like a spring, both blades drawn back together to one side of her
   hips, away from the bottom-right, torso twisted, head low, eyes fixed on the target.
3) Attack release: a long explosive lunge toward the bottom-right, the front arm fully extended slashing its blade
   toward the bottom-right, the other blade swept far behind her, dreadlocks flying backward, mouth open in a hiss.
4) Hurt: recoiling backward toward the upper-left, torso arched back, head snapped to the side, eyes shut, both
   forearms crossed in front of her chest with the blades still in her hands.
5) Knocked out: lying on her side on the ground, body horizontal, eyes closed, dreadlocks spread on the ground, the
   tail limp and curled close to her body, the two blades fallen flat on the ground right beside her hands.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same head, same body
proportions, same outfit, same colors, same tail, same weapon and accessories as its reference, nothing added, nothing
removed, and no item borrowed from another row. Same art style as the references: flat 2D vector illustration in a
low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no gradients,
no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure touches
or overlaps another figure, and nothing crosses into another row or column: not a trident, a tail fin, a blade, the
foam hair or the dreadlocks. Within a row, all five poses are drawn at exactly the same scale and rest on the same
invisible horizontal ground line. The three characters do not need to share the same scale: size each one so that its
upright poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped by the
edges of the image.

Same camera for all 15 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no bubbles, no water splashes, no sea foam on the ground, no shadow smoke, no mist, no
sparks, no magic, no motion lines, no speed streaks, no impact stars, no dust, no blood, no floating symbols (effects
are added later by the game engine). Keep only what is part of the characters: the glowing eyes and Aata's foam hair.
Do not use any pink or magenta color in the characters: their purple cloth stays a dark, muted wine-purple.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

### Planche de faction : Scribs (les trois héros en une seule image)

Un seul prompt, à coller tel quel, en joignant **les trois images de référence** : `scribs/sukel-se.png`,
`scribs/kujom-se.png`, `scribs/koav-se.png`. Intégration :
`python3 scripts/pose-sheet.py <planche> scribs sukel kujom koav`.

Sukel lance ses sorts avec son bâton à plume, Kujom tire à l'arc (son aigle passe sur son épaule pour libérer la
main), Koav lance une fiole de poison. Ne sont pas redessinés : les rubans d'écritures enflammées autour du bâton de
Sukel, la flèche et la fiole une fois parties (c'est le jeu qui les affiche). Les parchemins à la ceinture, celui que
Sukel tient en main et l'aigle de Kujom font partie des personnages et restent.

```text
Animation pose sheet for a fantasy tactics video game: three characters, five poses each, 15 figures in total.
Use the three attached images as the exact character references: Sukel (white feathers, staff and open scroll),
Kujom (brown feathers, bow and white eagle) and Koav (black feathers, snake on the arm).

Layout: a strict grid of 3 rows and 5 columns. Image format: landscape with a 3:2 aspect ratio, not a wide banner.
Top row = Sukel, middle row = Kujom, bottom row = Koav. Each row shows the same character five times. The five
columns are the same five poses for every row, from left to right: 1) idle, 2) attack wind-up, 3) attack release,
4) hurt, 5) knocked out.

All three are small, frail, bony creatures with grey-green skin, black tribal ink markings, thin stick-like limbs,
oversized clawed hands and feet, and a carved bone bird-skull mask with a tiny glowing yellow eye. They stay scrawny in
every pose, never muscular. Each one keeps the rolled parchment scrolls and the round bone medallion on its belt.

TOP ROW, Sukel: a huge war-bonnet of long white feathers fanning around his head and trailing down his back, a big
bone bird-skull mask with a hooked beak, small horns and dark red cords, a necklace of teeth, a burgundy and charcoal
loincloth, two scrolls on his belt, white feather shin wraps, a tall crooked wooden staff topped with a big black
quill feather, and in his other hand a half-unrolled parchment scroll covered with dark glyphs. He keeps the staff and
the scroll in hand in poses 1 to 4. There are no burning ribbons, no flaming glyphs and no sparks around the staff in
any pose, even though the reference shows some: the top of the staff is just the black quill.
1) Idle: the pose of his reference image, standing, the staff planted on the ground in one hand, the open scroll held
   up in front of him in the other.
2) Spell wind-up: knees bent, body twisted away from the bottom-right, the staff lifted off the ground and pulled back
   over his shoulder with the quill pointing backward, the scroll pressed against his chest, head lowered, beak shut.
3) Spell release: one long step forward, the staff thrust out at arm's length with the black quill pointing toward the
   bottom-right, the arm holding the scroll flung out behind him, the scroll streaming backward, beak wide open in a
   scream, the feather bonnet swept backward.
4) Hurt: recoiling backward toward the upper-left, torso arched back, masked head snapped to the side, the staff
   planted on the ground to stay standing, the scroll clutched against his chest, one foot lifting off the ground.
5) Knocked out: lying on his side on the ground, body horizontal, limbs limp, the eye of the mask dark, the feather
   bonnet spread on the ground, the staff and the scroll fallen flat on the ground right beside him.

MIDDLE ROW, Kujom: a mane of brown and tan feathers, a narrow bone bird-skull mask with a short sharp beak, a leather
quiver of arrows on his back held by a strap across his chest, a necklace of teeth, a burgundy and charcoal loincloth,
three scrolls on his belt, brown feather shin wraps, a thick brown leather falconer's glove on one hand, a crude bow of
bone and wood, and a white eagle with a yellow beak. The eagle is in every pose and never flies away.
1) Idle: exactly the pose of his reference image, the gloved arm stretched forward with the white eagle perched on
   the fist, the bow held low in the other hand.
2) Shot wind-up: the eagle now perched on his shoulder with its wings folded; he stands side-on, the bow raised in his
   front hand and aimed toward the bottom-right, the gloved hand drawing the string all the way back to his mask with
   an arrow nocked, knees bent, head low behind the arrow.
3) Shot release: the eagle still on his shoulder, its wings half spread; the bow arm fully extended toward the
   bottom-right, the gloved hand flung open behind his head, the bowstring straight and empty: the arrow has just left
   and is NOT drawn anywhere in the image.
4) Hurt: knocked backward toward the upper-left, torso arched back, masked head snapped to the side, the bow lowered
   in one hand, the gloved arm raised in front of his face, the eagle on his shoulder flapping its wings in alarm, one
   foot lifting off the ground.
5) Knocked out: lying on his back on the ground, body horizontal, limbs limp, the eye of the mask dark, the bow
   fallen flat on the ground right beside him, the white eagle standing on his chest with its wings folded.

BOTTOM ROW, Koav: the smallest of the three, always crouched; a wild mane of black jagged feathers, a bone bird-skull
mask with a jagged fanged beak, a necklace of teeth, a black snake coiled around one forearm, a burgundy and charcoal
loincloth, a curved bone dagger at his hip, two small glass vials of pale green poison and two scrolls on his belt,
black feather shin wraps, huge clawed hands. The snake stays coiled on the same forearm in every pose. He attacks by
throwing a third small glass vial of pale green poison, which appears in his hand only in pose 2.
1) Idle: exactly the pose of his reference image, crouched, both clawed hands open and empty at his sides.
2) Throw wind-up: crouched even lower, body twisted away from the bottom-right, the arm without the snake pulled far
   back behind his head, its hand holding a small glass vial of pale green poison, the snake arm stretched forward
   toward the bottom-right for balance, head low.
3) Throw release: body whipped forward toward the bottom-right, the throwing arm fully extended forward with the
   clawed hand open and EMPTY, the snake arm swung behind, the feather mane swept backward, beak wide open: the vial
   has just left and is NOT drawn anywhere in the image (the two vials on his belt are still there).
4) Hurt: thrown backward toward the upper-left, torso arched back, masked head snapped to the side, both empty hands
   flung outward with the claws spread, one foot lifting off the ground.
5) Knocked out: lying on his back on the ground, body horizontal, limbs limp, claws curled, the eye of the mask dark,
   the snake still coiled on his forearm, the two vials still on his belt.

Rules for the whole sheet. Within a row it must be exactly the same character in all five poses: same mask, same body
proportions, same feathers, same outfit, same colors, same weapon and accessories as its reference, nothing added,
nothing removed, and no item borrowed from another row. Same art style as the references: flat 2D vector illustration
in a low-poly faceted style, no outlines, 2 or 3 flat tones per material separated by hard straight edges, no
gradients, no texture, soft light from the upper left.

Spacing: wide empty magenta gaps between the columns and a wide empty magenta band between the rows. No figure touches
or overlaps another figure, and nothing crosses into another row or column: not a feather, the staff, the scroll, the
bow, a wing of the eagle or a claw. Within a row, all five poses are drawn at exactly the same scale and rest on the
same invisible horizontal ground line. The three characters do not need to share the same scale: size each one so that
its standing poses fill most of the height of its row. Every figure entirely visible, with a margin, nothing cropped
by the edges of the image.

Same camera for all 15 figures: 3/4 view seen from slightly above. Each character keeps the facing of its reference,
turned toward the right and bottom-right of the image, never mirrored toward the left, never seen from behind.

No visual effects at all: no fire, no flaming or floating glyphs, no ribbons of light, no sparks, no embers, no magic,
no smoke, no poison splash, no drips, no flying arrow, no flying vial, no motion lines, no speed streaks, no impact
stars, no dust, no blood, no floating symbols (effects are added later by the game engine). Keep only what is part of
the characters: the tiny glowing yellow eye of each mask and of the snake, and the pale green liquid inside the vials.

On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no contact shadow,
no scenery, no grid lines, no cell borders, no text, no labels, no numbers, no frame, no watermark.
```

## 6 bis. Planches de marche (5 pas par héros, une ligne par héros)

Pendant un déplacement à pied, le héros fait défiler ses 5 pas en boucle (95 ms par image) au lieu de glisser dans
sa pose de repos. Un bond, une poussée ou une téléportation gardent la pose. Fait : **Dévian** (2026-12-10).

Une planche par faction : **une ligne par héros, dans l'ordre des images jointes**, 5 pas par ligne, fond magenta,
format carré, la plus haute résolution proposée. Joindre les cinq images `-se` de la faction, dans l'ordre.

```text
Walk cycle animation sheet for a fantasy tactics video game. The attached images are the exact character references,
in order. Draw a grid of 5 rows and 5 columns: one row per attached character, top to bottom in the same order as the
attached images, and in each row the same character five times, as the five keyframes of a looping walk cycle, left
to right: 1) contact, left foot forward; 2) down, weight on the left leg; 3) passing, right leg swinging forward;
4) contact, right foot forward; 5) passing, left leg swinging forward (the loop goes back to 1 without a jump).
Every character walks toward the right of the image, three-quarter view, the same angle and facing as its reference,
same size, same proportions, same outfit, same weapon held the same way, every detail identical to its reference:
only the legs, arms and body sway change. A determined, steady march, not a run: one foot always on the ground.
All poses of a row stand on the same invisible ground line; every character is as large as possible in its cell,
complete from head (and weapon tip) to feet, never cropped, never touching or overlapping another pose, with a clear
gap between rows and columns. No motion lines, no dust, no effects, no shadow, no ground, no text.
Style: identical to the references (low-poly vector game art, large clean facets, crisp edges, bright readable
colors). Background: plain flat solid magenta (#FF00FF), no gradient.
```

Intégration (la pose de repos du héros doit déjà exister ; ajouter `--sans-rose` pour une faction sans rose ni violet) :

```bash
python3 scripts/pose-sheet.py --marche <planche> <faction> <héros 1> <héros 2> <héros 3> <héros 4> <héros 5>
# ex. python3 scripts/pose-sheet.py --marche devian-marche.png devian honur virgil frigg ulf stig
```

Le script écrit `<héros>-walk1…5.png` dans `poses/` et les ajoute à `poses.json` : chaque pas est calé sur le sol
commun de sa ligne et ramené à la taille du repos (`k`). Un pas mal calé : corriger `ax` / `ay` à la main et
ajouter `"manual": true`.

## 7. Planches d'effets de compétences (animations au sol)

Les poses de la section 6 animent le héros ; cette section fournit **ce qui se passe sur le plateau** quand une
compétence touche une zone : le sol qui se fend, l'explosion, la flaque de poison… Une planche = **6 effets × 5 images**
(une ligne par effet, les 5 images étant les étapes de l'animation : départ, montée, sommet, retombée, traces).

Principes :

- **Un effet sert à plusieurs compétences** (tableau ci-dessous) : on génère des familles d'effets, pas 120 planches.
- **Même style que les héros** : aplats facettés, bords nets, **aucune transparence, aucun halo, aucun flou** (la fumée
  et la poussière sont des formes pleines). C'est ce qui permet le détourage sur fond magenta ; le fondu, la mise à
  l'échelle sur la zone et l'éclat lumineux sont ajoutés par le jeu.
- **Vue du plateau** : un cercle au sol est une ellipse deux fois plus large que haute ; ce qui s'élève (flammes,
  rochers, éclairs) monte à la verticale.
- **Ni rose ni violet** dans les effets (effacés avec le fond) ; ni personnage, ni dalle de sol, ni ombre.
- Format **3:2**, résolution maximale. Joindre une illustration de héros (par ex. `nalga/aata-se.png`) comme
  référence de style uniquement.

### Recensement : quelle compétence utilise quel effet

| Effet | Compétences |
| --- | --- |
| 1. Tremblement de terre | **Saccageur** (Aata), Tremblements (Berim), Saut brutal (Hunapo), Bond dévastateur (Virgil), Casse genoux (Duna) |
| 2. Explosion | Pétarade (Baldur), Pluie explosive (Muryn), Bombardement (Jikh) |
| 3. Sol en flammes | Piège de feu (Trakna, Brakkar), Rayon brûlant (Kaliana), Souffle aveuglant et Feu de joie (Trakna) |
| 4. Poison | Pluie contagieuse (Sukel), Nid de vipères (Koav), Traquenard (Faria), Paralysie (Galmir) |
| 5. Onde de cri | Cri barbare (Thorak), Chef de meute (Bawal), Rugissement (Malfuri), Cri intimidant (Jikh) |
| 6. Foudre | Colère des dieux (Gramdah), Court-jus (Bawal) |
| Planche 2 (intégrée, prompt ci-dessous) | Givre (Brise glaciale), pluie de flèches (Tir multiple), racines (Enraciner), aura alliée (Frisson, Porte étendard, Feu de joie), vent (Vent violent), eau qui soigne (Eau de source, Purificateur, Regain) |
| Planche 3 (intégrée, prompt ci-dessous) | Sang (Bain de sang), ombre (Tempête de l'ombre, Tapi dans l'ombre), fumée (Brume, Enfumage), peinture (Éclaboussure, Gribouillage), coup tranchant (compétences de mêlée à cible unique : Balafre, Mutilation, Double lame, Griffes acérées…), malédiction (états et malus à cible unique : Mauvais présage, Hébétement, Dormez!…) |

### Intégrer une planche d'effets

```bash
python3 scripts/fx-sheet.py <planche> 5 seisme explosion brasier poison onde foudre
```

Un nom par ligne de la planche, de haut en bas. Le script écrit `src/assets/fx/<effet>.png` (les 5 images côte à
côte, calées entre elles) et `fx.json` : `ax`, `ay` = centre de la zone au sol dans une image, `rx` = demi-largeur
de l'effet à son apogée (plus `rx` est petit, plus l'effet est grand en jeu). Ces trois valeurs sont estimées : les
corriger à la main et ajouter `"manual": true`. Il reste à relier les compétences à l'effet dans `src/ui/skillFx.js`
(`SKILL_FX`, et `FX_STYLE` pour la mise en scène : devant les héros, lueur, secousse du plateau).

En jeu, l'effet est étiré sur la zone touchée ; la première et la dernière image sont dessinées sous les héros, les
trois autres les entourent (moitié arrière derrière eux, moitié avant devant) ou les recouvrent (explosion, foudre).

Retour de la planche n° 1 : grille, format 3:2, style et fond respectés, découpage sans retouche. Seul écart : la
trace de foudre est sortie **violette** malgré la consigne (elle survit au détourage parce qu'elle est sombre), d'où
la consigne de couleur répétée ligne par ligne dans la planche n° 2.

Retour de la planche n° 2 : tout est respecté. Découpée avec
`python3 scripts/fx-sheet.py <planche> 5 givre fleches racines aura vent eau`. L'aura sert aussi aux bonus que le
héros se donne à lui-même, le vent aux bonus de déplacement : voir `SKILL_FX` dans `src/ui/skillFx.js`.

Retour de la planche n° 3 : tout est respecté, y compris l'absence de violet (ombre en bleu nuit, malédiction en
vert-de-gris). Découpée avec `python3 scripts/fx-sheet.py <planche> 5 sang ombre fumee peinture taillade malediction`.

### Planche d'effets n° 1 : les six effets au sol

```text
Visual effects sprite sheet for a fantasy tactics video game: six ground effects, five animation frames each, 30
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 6 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, not a
wide banner. Each row is one effect. In every row the five columns are the five steps of the same animation, from left
to right: 1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises (flames, rocks, lightning, fumes)
goes straight up from that ellipse. In each cell the ellipse is centred, and its centre is at the same place in the
five cells of a row, so that the five frames line up when played one after the other. At its peak the effect fills
about 80% of the width of its cell. Same scale in all 30 cells.

ROW 1, earthquake: the ground cracks and heaves. Stone is warm grey-brown, cracks are very dark brown.
1) A few thin dark cracks starting from the centre of the ellipse, two or three small pebbles hopping up.
2) The cracks spread outward in a star to the rim of the ellipse, slabs of stone start tilting up along them, small
   puffs of dust.
3) Peak: the whole ellipse broken into jagged slabs of stone thrust upward, chunks of rock thrown into the air above
   it, a ring of dust puffs bursting out along the rim.
4) The slabs falling back flat, the rocks landing, the dust puffs drifting up and shrinking.
5) Only thin cracks and a few scattered pebbles left on the ground.

ROW 2, explosion: a bomb goes off on the ground. Fire is bright yellow, orange and deep red; debris and smoke are dark
charcoal grey.
1) A small bright yellow-white flash at the centre of the ellipse.
2) A fireball swelling up from the ground, made of jagged yellow and orange flame shards.
3) Peak: a big burst as wide as the ellipse, long jagged tongues of flame shooting outward and upward, small burning
   shards and dark debris flung away from it.
4) The fire breaking into separate shreds of flame, solid dark grey smoke puffs rising above it.
5) A dark scorched mark on the ground, two or three small smoke puffs and a few orange embers.

ROW 3, burning ground: a patch of ground on fire, like a fire trap.
1) A ring of glowing orange embers and thin burning cracks on the ellipse.
2) Small flames rising all over the ellipse.
3) Peak: the whole ellipse covered by a carpet of tall jagged flames, yellow at the base, orange and red at the tips,
   a few sparks above.
4) The flames shrinking and thinning, gaps appearing between them.
5) Scattered embers on the ground and two thin dark grey smoke wisps.

ROW 4, poison: a pool of toxic liquid. Poison is acid green and yellow-green; its fumes are pale green.
1) A small acid green puddle at the centre, with two bubbles.
2) The puddle spreading over half of the ellipse, more bubbles swelling on its surface.
3) Peak: a wide toxic green pool covering the ellipse, big bubbles bursting, drops splashing up, solid pale green fume
   puffs rising above it.
4) The pool shrinking back and breaking into smaller puddles, the fume puffs rising higher and getting smaller.
5) A few green drops on the ground and one thin fume puff.

ROW 5, shockwave of a war cry: a ring of blasted air and dust racing outward along the ground. Colors: cream white,
pale sand and light grey only.
1) A small bright ring at the centre of the ellipse, with a few dust kicks.
2) The ring twice as large, made of jagged crescent-shaped shards, small stones and dust pushed in front of it.
3) Peak: the ring as large as the ellipse, thick and jagged, dust puffs and pebbles thrown outward all around it, the
   inside of the ring empty.
4) The ring breaking into separate fragments, the dust puffs spreading and shrinking.
5) A few faint dust puffs along the rim of the ellipse.

ROW 6, lightning strike: bolts falling from the sky onto the ground. Lightning is white at its core with cyan and
electric blue edges; never purple.
1) One thin jagged bolt coming down from the top of the cell to the centre of the ellipse, a small spark where it
   lands.
2) A thick jagged main bolt with two side branches, a bright white star-shaped impact on the ground.
3) Peak: three bolts striking different points of the ellipse at once, arcs of electricity crawling across the ground
   between them, sparks jumping up.
4) The bolts thinning and breaking into segments, small arcs and sparks still hopping on the ground.
5) A dark scorched mark on the ground with two tiny sparks.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: fire, smoke, dust and fumes are drawn as solid opaque faceted shapes with sharp edges.
Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no weapon, no ground tiles, no
floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a spark, a rock or a puff of smoke; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

### Planche d'effets n° 2 : givre, flèches, racines, aura, vent, eau

Les couleurs sont rappelées dans chaque ligne ; l'aura et l'eau sont des effets bienveillants (dorés, bleus), à ne pas
confondre avec le poison vert de la planche n° 1.

```text
Visual effects sprite sheet for a fantasy tactics video game: six ground effects, five animation frames each, 30
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 6 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, not a
wide banner. Each row is one effect. In every row the five columns are the five steps of the same animation, from left
to right: 1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises or falls (ice spikes, arrows,
roots, light, water) is vertical above that ellipse. In each cell the ellipse is centred, and its centre is at the
same place in the five cells of a row, so that the five frames line up when played one after the other. At its peak
the effect fills about 80% of the width of its cell. Same scale in all 30 cells.

ROW 1, frost: the ground freezes. Colors: white, pale ice blue and cyan only.
1) A thin patch of white frost at the centre of the ellipse, with two small ice crystals.
2) The frost spreading in jagged star-shaped arms to half of the ellipse, short ice spikes starting to grow.
3) Peak: the whole ellipse covered by a sheet of ice, a crown of tall sharp ice spikes thrust upward, small snow
   shards flying above.
4) The spikes cracking and breaking into falling ice shards, the sheet of ice splitting.
5) A few small pieces of ice and a thin patch of frost on the ground.

ROW 2, rain of arrows: a volley of arrows falling from the sky. Arrows have light wooden shafts, grey steel heads and
white feathers; dust is pale sand.
1) Three arrows high in the cell, pointing straight down, still far above the ellipse.
2) Eight arrows falling, the first two already planted in the ground with small dust kicks.
3) Peak: a dozen arrows planted upright all over the ellipse, a few more still falling, dust kicks at every impact.
4) All the arrows planted in the ground, slightly tilted, the dust settling.
5) Four arrows left standing in the ground, two broken ones lying flat.

ROW 3, roots: roots burst out of the ground to grab what stands there. Roots are dark brown and brown, leaves are
green, soil is dark brown.
1) The soil cracking at the centre of the ellipse, two small root tips coming out.
2) Several thick twisted roots rising from the ground all around the centre, clods of soil pushed aside.
3) Peak: a cage of thick thorny roots curling upward and inward over the centre of the ellipse, a few green leaves,
   clods of soil thrown around.
4) The roots drying, sagging and sinking back toward the ground.
5) A few short root stumps and scattered clods of soil.

ROW 4, rallying aura: a blessing that strengthens allies. Colors: gold, warm yellow and cream white only.
1) A thin golden ring on the ground at the centre of the ellipse.
2) The golden ring twice as large, short vertical rays of light rising from it.
3) Peak: a wide golden ring as large as the ellipse, a crown of tall vertical shards of light rising from it, small
   golden diamond-shaped sparks floating above, the inside of the ring empty.
4) The ring breaking into separate golden segments, the shards of light shorter, the sparks rising higher.
5) A few golden sparks above the ground.

ROW 5, gust of wind: a whirlwind sweeping the ground. Colors: white, very pale grey and pale sand; leaves are green.
1) A small curl of wind at the centre of the ellipse, drawn as two thin solid white crescents, one leaf.
2) A low spiral of solid white wind streaks growing over half of the ellipse, three leaves and some dust carried
   along.
3) Peak: a wide whirlwind as large as the ellipse, made of long curved white streaks spiralling upward, leaves and
   small pebbles flying around it.
4) The spiral loosening into separate curved streaks, the leaves drifting away.
5) Two faint curved streaks and a couple of leaves falling.

ROW 6, healing water: a spring of pure water that heals. Colors: clear blue, turquoise and white only; never green.
1) A small blue puddle at the centre of the ellipse with one drop rising above it.
2) A ring of water spreading over half of the ellipse, a small jet of water rising at the centre.
3) Peak: a wide ring of clear water as large as the ellipse, a fountain of water rising at the centre and falling
   back in faceted drops, small white four-pointed sparkles above.
4) The fountain falling back, the ring of water breaking into separate puddles, the drops rising and shrinking.
5) Three small puddles and two drops.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: ice, light, wind, water and dust are drawn as solid opaque faceted shapes with sharp
edges. Light from the upper left.

Colors: do not use any pink, magenta, purple or violet anywhere, not even for shadows, dark marks or sparkles; dark
areas are dark brown or dark grey. No character, no creature, no bow, no ground tiles, no floor texture, no scenery
and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a spark, an arrow or a drop; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

Noms conseillés pour le découpage : `givre fleches racines aura vent eau`.

### Planche d'effets n° 3 : sang, ombre, fumée, peinture, coup tranchant, malédiction

Dernière planche : quatre effets de zone restants, plus deux effets génériques pour les compétences à cible unique
(un coup de mêlée, un état néfaste). L'ombre et la malédiction, qu'un générateur peint volontiers en violet, sont
imposées en bleu nuit et en vert-de-gris.

```text
Visual effects sprite sheet for a fantasy tactics video game: six ground effects, five animation frames each, 30
images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 6 rows and 5 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, not a
wide banner. Each row is one effect. In every row the five columns are the five steps of the same animation, from left
to right: 1) the very start, 2) growing, 3) the peak, at full size, 4) dying down, 5) the last traces, almost gone.

Camera and ground: every effect is seen from the same 3/4 view from above as an isometric game board. The effect
happens on flat ground: its footprint on the ground is always a flat ellipse about twice as wide as it is tall, never
a full round circle seen from the top and never a side view. Everything that rises (splashes, tendrils, smoke) goes
straight up from that ellipse. In each cell the ellipse is centred, and its centre is at the same place in the five
cells of a row, so that the five frames line up when played one after the other. At its peak the effect fills about
80% of the width of its cell. Same scale in all 30 cells.

ROW 1, blood: a savage blow splashes blood on the ground. Colors: bright red, deep red and dark crimson only; never
pink.
1) A few red drops at the centre of the ellipse.
2) A crown-shaped splash of red rising from the centre, drops flying outward.
3) Peak: a wide jagged red splash as large as the ellipse, long faceted streaks and drops flung in all directions, a
   red pool forming underneath.
4) The splash falling back, the pool spreading, a few last drops in the air.
5) A dark red pool on the ground with a few scattered drops.

ROW 2, shadow: living darkness rises from the ground. Colors: black, very dark navy blue and dark teal only; never
purple.
1) A small black stain at the centre of the ellipse.
2) The stain spreading in jagged pointed arms over half of the ellipse, two short black tendrils rising.
3) Peak: a wide pool of darkness covering the ellipse, a ring of tall sharp black tendrils clawing upward, small dark
   teal shards floating above.
4) The tendrils shrinking and curling back down, the pool breaking into separate stains.
5) A few small black stains on the ground.

ROW 3, smoke screen: a thick cloud of smoke that hides the ground. Colors: light grey, mid grey and dark charcoal
grey only.
1) A small puff of grey smoke at the centre of the ellipse.
2) Several solid faceted smoke puffs swelling over half of the ellipse.
3) Peak: a wide thick bank of solid faceted smoke puffs covering the whole ellipse and piling up above it.
4) The bank breaking into separate puffs that rise and shrink.
5) Three small grey puffs drifting above the ground.

ROW 4, paint splash: a burst of bright paint, like a thrown pot of ink. Colors: bright cyan, bright yellow and bright
orange, with a little black ink; never pink or purple.
1) A small blob of cyan paint at the centre of the ellipse.
2) A splash of cyan, yellow and orange paint bursting upward, blobs flying outward.
3) Peak: a wide star-shaped splash of the three colors as large as the ellipse, long faceted streaks and blobs flung
   in all directions, a few black ink drops.
4) The paint falling back into separate colored puddles, a few drops still in the air.
5) Colored paint stains on the ground.

ROW 5, slashing blow: the trace of a blade strike on one target. Colors: white, pale steel blue and a few small red
sparks.
1) A thin short white crescent, low above the centre of the ellipse.
2) A long sharp white crescent slashing across the ellipse, small sparks at its tip.
3) Peak: two wide sharp white crescents crossing each other above the centre of the ellipse, a white star-shaped
   impact where they cross, sparks and small red shards flying outward.
4) The crescents thinning and breaking into segments, the sparks falling.
5) Two thin fading streaks and a few sparks.

ROW 6, curse: an evil spell seizes one target. Colors: sickly grey-green, dark teal and bone white only; never
purple.
1) A thin grey-green ring on the ground at the centre of the ellipse, with one small bone-white skull-shaped spark.
2) The ring twice as large, three chain links and jagged shards rising from it.
3) Peak: a wide grey-green ring as large as the ellipse, a crown of dark teal chains and jagged thorns rising from it
   and closing inward above the centre, small bone-white shards floating, the inside of the ring empty.
4) The chains breaking into separate links that fall, the ring splitting into segments.
5) A few broken links and faint ring segments on the ground.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: blood, darkness, smoke and paint are drawn as solid opaque faceted shapes with sharp
edges. Light from the upper left.

Colors: do not use any pink, magenta, purple or violet anywhere, not even for shadows, darkness, magic or sparkles;
dark areas are black, dark navy, dark teal or dark grey. No character, no creature, no weapon, no ground tiles, no
floor texture, no scenery and no cast shadow: only the effect itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no effect touches or crosses into another
cell, not even a spark, a drop or a puff of smoke; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

Noms conseillés pour le découpage : `sang ombre fumee peinture taillade malediction`.

## 8. Boucles des pièges (zones qui restent sur le plateau)

Les effets de la section 7 se jouent **une fois**, au moment où la compétence touche. Un piège, lui, reste posé
jusqu'à ce qu'un ennemi y entre : il lui faut une animation **en boucle**, jouée sur toute sa zone tant qu'il est
actif. Aujourd'hui, seuls les pièges restent sur le plateau ; toutes les autres compétences de zone se résolvent sur
le coup et ont déjà leur effet de la section 7.

| Boucle | Fichier | Compétences | Zone | Ce qu'on voit |
| --- | --- | --- | --- | --- |
| Piège de feu | `piege-feu` | Piège de feu (Trakna, Brakkar) | carré 2×2 | un tapis de braises et de petites flammes basses qui vacillent |
| Traquenard | `piege-traquenard` | Traquenard (Faria) | carré 3×3 | des chausse-trapes de fer forgées par les nains, enduites d'un poison vert qui goutte et bouillonne (−3 MOUV et poison) |

Principes, en plus de ceux de la section 7 :

- **Boucle parfaite** : 4 images ; la 4ᵉ doit pouvoir enchaîner sur la 1ʳᵉ. Pas de départ ni de fin : toutes les
  images sont au même niveau d'intensité, seules les formes bougent (flammes qui changent de forme, bulles qui
  montent et éclatent, gouttes qui tombent).
- **Emprise carrée** : la zone est un carré de cases, vu sur le plateau comme un **losange deux fois plus large que
  haut** (et non une ellipse). L'effet remplit tout le losange, jusqu'aux pointes.
- **Bas et discret** : un piège ne doit pas cacher les héros. Les flammes montent au plus à un quart de la largeur du
  losange.
- En jeu, la bande est étirée sur la zone (2×2 ou 3×3) et les images se fondent l'une dans l'autre ; les hachures de
  la couleur de l'équipe restent dessous pour dire à qui est le piège.

Tant qu'une boucle manque, le jeu dessine à la main une version de secours (petites flammes, flaque verte et bulles).

### Intégrer la planche

```bash
python3 scripts/fx-sheet.py <planche> 4 piege-feu piege-traquenard
```

Le script écrit `src/assets/fx/piege-feu.png`, `src/assets/fx/piege-traquenard.png` et leur calage dans `fx.json`.
Vérifier en jeu que le losange couvre bien la zone : sinon corriger `ax`, `ay` (centre du losange dans une image) et
`rx` (demi-largeur du losange, pointe à pointe) dans `fx.json`, puis ajouter `"manual": true`. Une future compétence
qui laisse une zone sur le plateau se relie à sa boucle dans `ZONE_LOOP` (`src/ui/zoneLoops.js`).

### Planche des boucles de pièges

```text
Visual effects sprite sheet for a fantasy tactics video game: two looping ground traps, four animation frames each,
8 images in total. Use the attached image only as a reference for the art style; do not draw that character or any
character.

Layout: a strict grid of 2 rows and 4 columns of equal cells. Image format: landscape with a 3:2 aspect ratio, not a
wide banner. Each row is one trap. In every row the four columns are four frames of a seamless loop that plays
forever: frame 4 must lead smoothly back into frame 1. There is no start and no end: all four frames have the same
size and the same intensity, only the shapes move a little from one frame to the next.

Camera and ground: every trap is seen from the same 3/4 view from above as an isometric game board. The trap covers a
square patch of flat ground, seen as a flat diamond (rhombus) about twice as wide as it is tall, with its four points
left, right, top and bottom; never a circle, never seen from the top, never from the side. The effect fills the whole
diamond up to its four points. In each cell the diamond is centred, and it is exactly at the same place and the same
size in the four cells of a row, so that the frames line up when played one after the other. The diamond is about 80%
of the width of its cell. The traps stay low: nothing rises higher than a quarter of the width of the diamond.

ROW 1, fire trap: a carpet of glowing embers and low flames covering the diamond. Fire is bright yellow, orange and
deep red; embers are dark red and orange; a few charcoal grey cinders.
1) Low jagged flames spread evenly over the diamond, yellow at the base, orange and red at the tips, glowing orange
   cracks in the ground between them.
2) The same carpet, each flame leaning and changing shape slightly, a few sparks hopping up.
3) The same carpet, other flames slightly taller, others slightly shorter, sparks a little higher.
4) The same carpet, flames shifting back toward their shape in frame 1, sparks fading.

ROW 2, dwarven ambush trap: a field of small forged iron caltrops (four-pointed spikes) and jagged iron spikes
sticking out of the ground, coated with dripping toxic poison. Iron is dark steel grey with bronze rune marks; poison
is acid green and yellow-green; its fumes are pale green.
1) The caltrops and spikes scattered evenly over the whole diamond, small acid green puddles between them, two
   bubbles swelling on the puddles.
2) The same caltrops, green drops running down the spikes, one bubble bursting, a small pale green fume puff rising.
3) The same caltrops, other bubbles swelling, the fume puff higher and smaller, a drop falling from a spike.
4) The same caltrops, the puddles calm again, a new bubble starting, leading back into frame 1.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: fire, smoke and fumes are drawn as solid opaque faceted shapes with sharp edges.
Light from the upper left.

Do not use any pink, magenta or purple color in the effects. No character, no creature, no weapon, no ground tiles, no
floor texture, no scenery and no cast shadow: only the trap itself, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no trap touches or crosses into another
cell, not even a spark, a drop or a puff of fume; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

Noms pour le découpage : `piege-feu piege-traquenard`.

## 8 bis. Boucles des pièges, planche n° 2 : Péage, Sagaie, Mine magnétique (17 décembre)

Trois éléments qui restent au sol et qui n'avaient pas encore leur boucle (le jeu montrait la flaque verte du
Traquenard). Même principe que la planche n° 1 : **seulement l'élément, sans sol**, pour que celui de la carte reste
visible. Le jeu joue la boucle **case par case** sur toute la zone.

| Boucle | Fichier | Compétence | Zone | Ce qu'on voit |
| --- | --- | --- | --- | --- |
| Péage | `piege-peage` | Péage (Sirius) | 2 × 2, 2 tours | une barrière de péage étoilée posée au sol, ses pièces d'or étoilées qui scintillent |
| Sagaie | `piege-sagaie` | Sagaie (Dzata) | 1 case, jusqu'à ce qu'elle la ramasse | la grande sagaie plantée de biais dans le sol, qui vibre encore |
| Mine | `piege-mine` | Mine magnétique (objet du Hangar) | 1 case | une mine aimantée posée à plat, son voyant et de petits arcs électriques |

Joindre en référence de style **`src/assets/fx/piege-feu.png`** et **`src/assets/fx/bulle-air.png`** (« use the
attached images only as a reference for the art style and the framing »), et pour la sagaie l'image de Dzata
(`src/assets/heroes/zamba/dzata-se.png`, « only for the look of her spear »).

```bash
python3 scripts/fx-sheet.py <planche> 4 piege-peage piege-sagaie piege-mine
```

```text
Visual effects sprite sheet for a fantasy tactics video game: three looping ground elements, four animation frames
each, 12 images in total. Use the attached images only as a reference for the art style and the framing; do not
draw any character.

Layout: a strict grid of 3 rows and 4 columns of equal cells. Image format: landscape with a 4:3 aspect ratio. Each
row is one element. In every row the four columns are four frames of a seamless loop that plays forever: frame 4
must lead smoothly back into frame 1. There is no start and no end: all four frames have the same size and the same
intensity, only small parts move a little from one frame to the next.

Camera and ground: every element is seen from the same 3/4 view from above as an isometric game board. It stands on
one square floor tile, seen as a flat diamond (rhombus) about twice as wide as it is tall, with its four points left,
right, top and bottom; never a circle, never seen from the top, never from the side. In each cell the diamond is
centred, at exactly the same place and size in the four cells of a row, so that the frames line up. The diamond is
about 80% of the width of its cell. But do NOT draw the floor tile itself: no ground, no stone, no grass, no soil;
only the element, standing or lying inside the invisible diamond. The elements stay low, except the spear.

ROW 1, star toll barrier (a magical toll gate of a starry mage): a low striped barrier lying across the diamond from
its left point to its right point: a thin bar of deep indigo and pale gold stripes resting on two small gold posts,
a small gold star on each post; three small round gold coins stamped with a star lie flat on the diamond around it.
1) the coins and the stars glint softly, one tiny four-pointed sparkle above the first coin;
2) the sparkle moves to the second coin, the post stars a little brighter;
3) the sparkle on the third coin, a tiny star chip floating up;
4) the sparkles fade, back toward frame 1.
Colors: deep indigo, pale gold, warm gold, a little white for the sparkles.

ROW 2, a great hunting spear planted in the ground (the spear of a savanna huntress): a long spear stuck point down
at a slant in the middle of the diamond, its wide leaf-shaped blade buried in the ground up to half its length, its
shaft of pale wood wrapped with leather, the visible part of the blade painted red ochre with black triangles,
two short tufts of feathers tied under the blade. A few small chips of dry earth around its base, drawn as flat
faceted shapes; no ground under them. The spear is the only thing that rises: it can be about as tall as the width
of the diamond.
1) the spear still, slightly leaning to the right;
2) the shaft vibrating: leaning a little less, two short vibration ticks beside it, the feathers lifted;
3) leaning a little more than in frame 1, the feathers swinging back;
4) almost still again, back toward frame 1.
Colors: pale wood, brown leather, red ochre and black, beige feathers.

ROW 3, a magnetic mine (a steampunk gnome device): a flat round iron mine lying on the diamond, a brass rim with
rivets, a horseshoe magnet shape on top, a small round signal lamp at its center, four small brass claws around it.
1) the lamp dim red, two tiny bright blue electric arcs between the magnet's tips;
2) the lamp bright red, the arcs jumping to the brass claws;
3) the lamp bright red, other small arcs on the rim, a few tiny blue sparks;
4) the lamp dimming, the arcs fading, back toward frame 1.
Colors: dark iron, brass, red lamp, bright electric blue arcs.

Art style, for every cell: flat 2D vector illustration in a low-poly faceted style, every shape made of flat opaque
facets with hard straight edges, 2 or 3 flat tones per material, no outlines. No gradients, no soft glow, no halo, no
blur, no transparency, no haze: sparks, arcs and glints are drawn as solid opaque faceted shapes with sharp edges.
Light from the upper left.

Do not use any pink, magenta or purple color in the elements (deep indigo is fine). No character, no creature, no
ground tiles, no floor texture, no scenery and no cast shadow: only the elements, floating on the background.

Spacing: wide empty magenta gaps between the columns and between the rows; no element touches or crosses into
another cell, not even a sparkle, a feather or an arc; nothing is cropped by the edges of the image.

On a plain flat solid magenta (#FF00FF) background: no grid lines, no cell borders, no text, no labels, no numbers, no
frame, no watermark.
```

## 7. Animation signature (écran de sélection)

**Prompts de tous les héros : `docs/prompts-animations-selection.md`** (une planche de 5 poses par héros, même
méthode que les poses de combat du § 6). La suite de cette section garde l'historique (Hönur).

Une courte animation propre à chaque héros, jouée sur le plateau (à son activation, puis au hasard au repos).
L'écran de sélection et la fiche du héros gardent l'illustration fixe `-se`.

Version retenue : **une image par pose (6 poses)**, chacune générée à part avec la référence `-se` jointe, au moins
aussi grande que la référence. Pas de vidéo ni d'images interpolées : elles sortent floues (fourrure lissée, arêtes
fondues) et le héros perd la netteté de son illustration. Une planche de six images en une seule génération marche
aussi, mais chaque pose y est plus petite, donc moins nette.

Assemblage : le script détoure le fond magenta (trous fermés et liseré rose compris), cale chaque pose sur ses pieds,
rogne au plus juste, répète une pose qu'on veut tenir plus longtemps, plafonne la hauteur à 1024 px et encode en
WebP qualité 90 ; il range le résultat sous `src/assets/heroes/<faction>/anim/<nom>-selection-<N>-<ms>ms.webp` :

```text
node scripts/signature-sheet.mjs pose-1.png pose-2.png … pose-6.png <faction> <nom> --ms 140 --tenir 4:3
```

`--tenir 4:3` garde la pose 4 (le sommet du geste) trois fois plus longtemps ; `--echelle 3:0.95` corrige une pose
dessinée un peu trop grande ou trop petite (le script prévient si une pose s'écarte nettement de la pose 1).
Une planche déjà assemblée passe aussi : `node scripts/signature-sheet.mjs <planche> <faction> <nom> --images <N>`.

### Hönur : le cri de guerre

Prompt d'une pose (à lancer 6 fois, `honur-se.png` jointe, en remplaçant la ligne « Pose ») :

```text
Single animation keyframe for a fantasy tactics video game. Use the attached image as the exact character
reference: Hönur, a giant helmeted colossus in white wolf fur with an icy blue banner strapped on his back.
Redraw this exact same character, same three-quarter front view, in the pose described below.

Pose: [pose]

The character must be identical to the reference: same face and helmet, same body proportions and size, same fur,
straps, studded bracers, belt, blue cloth, banner and colors, nothing added, nothing removed. Same art style as the
reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3 flat tones per material
separated by hard straight edges, no gradients, no texture, soft light from the upper left. Crisp, sharp edges,
no blur, no motion blur, no painterly softening.

Framing: full body, feet on the same ground line as the reference, centered, the whole character visible with a
margin on every side (raised fists and banner included). Plain solid magenta background (#FF00FF), no floor, no
shadow, no other element. High resolution, at least 1024 px tall.
```

Poses : 1) `Exactly the pose of the reference image, unchanged.` · 2) `Anticipation: he crouches slightly, shoulders
hunched, both fists lowered and drawn back at his sides.` · 3) `He straightens up, chest pushed out, both huge fists
rising to shoulder height.` · 4) `Climax: both fists raised high above his helmet, arms wide in a V, chest out, head
tilted back as if roaring, fur bristling, banner flapping.` · 5) `He brings one fist down and pounds it against his
chest, the other fist still raised.` · 6) `Settling back: almost the reference pose again, fists lowering.`

Ancienne version (une planche de six images en une génération) :

```text
Animation keyframe sheet for a fantasy tactics video game. Use the attached image as the exact character reference:
Hönur, a giant helmeted colossus in white wolf fur with a banner strapped on his back. Draw this same character six
times, as six consecutive keyframes of one short "war cry" animation, from left to right:
1) Exactly the pose of the reference image, unchanged.
2) Anticipation: he crouches slightly, shoulders hunched, both fists lowered and drawn back at his sides.
3) He straightens up, chest pushed out, both huge fists rising to shoulder height.
4) Climax: both fists raised high above his helmet, arms wide in a V, chest fully out, head tilted back as if roaring,
   fur bristling, the banner on his back flapping.
5) He brings one fist down and pounds it against his chest, the other fist still raised.
6) Settling back: almost the reference pose again, fists lowering, so that the loop returns smoothly to image 1.

Rules for the whole sheet. It must be exactly the same character in all six images: same face, same helmet, same body
proportions, same outfit, same colors, same banner and accessories as the attached reference, nothing added, nothing
removed. Same art style as the reference: flat 2D vector illustration in a low-poly faceted style, no outlines, 2 or 3
flat tones per material separated by hard straight edges, no gradients, no texture, soft light from the upper left.
Crisp, sharp edges, high resolution, no blur.

Layout: the six images in a single horizontal row, evenly spaced, with wide empty gaps between them so that nothing
touches or overlaps, not even the raised fists, the banner or the fur; all six drawn at exactly the same scale; feet
always at the same place on the same invisible ground line (he does not walk or move sideways); every image entirely
visible, nothing cropped by the edges. Same camera for all six: same 3/4 view as the reference.

No visual effects at all: no motion lines, no speed streaks, no shout lines, no sparks, no frost breath, no snow, no
glow added. On a plain flat solid magenta (#FF00FF) background: no floor, no ground line drawn, no cast shadow, no
scenery, no text, no numbers, no frame, no watermark.
```
