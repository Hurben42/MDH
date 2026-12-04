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
gardent leurs proportions, le plus grand fait la taille de base. Échelle par faction (`FACTION_SCALE` : Dévian ×1,25,
Nains ×0,8) et correction par héros (`HERO_SCALE`) dans `src/components/sprites.js`.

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

#### Exemple rempli : Scribs

```text
[FACTION] = Scribs
[FACTION LOOK] = Faction look (Scribs, voodoo tribe): grey-green skin, gaunt but long-armed hunched bodies with oversized clawed hands; faces hidden behind carved bone-colored bird-skull masks with beaks and tiny glowing yellow eyes; manes of black jagged feathers; tattered charcoal and faded burgundy loincloths, round bone medallion belts; black ink drips and pale green poison as the saturated accents.
[CHARACTER 1] = Sukel, the captain shaman, tallest of the three, the biggest crown of black feathers and small bones, holding a tall crooked wooden staff topped with a big black quill burning with pale green flame.
[CHARACTER 2] = Kujom, the archer, lean, a crude bone-and-wood bow in hand, a quiver of black-feathered arrows, a ragged grey hawk perched on his shoulder.
[CHARACTER 3] = Koav, the hunter, small and crouched ready to pounce, one clawed hand throwing a splash of pale green poison, a black snake coiled around the other arm, a curved bone dagger at the hip.
```

#### Exemple rempli : Dévian

```text
[FACTION] = Devian
[FACTION LOOK] = Faction look (Devian, frozen north): towering massive giants, the bulkiest of all factions, enormous shoulders and fists, short thick legs; huge mantles of dark charcoal fur drawn as big jagged shards; slate-grey stone-like skin and worn iron plates with a few dull copper rivets; faces hidden behind faceless iron helms, cracked stone masks or a band of dark blue war paint; tiny glowing icy cyan eyes; pale blue ice shards and a little white snow on shoulders and weapons; icy cyan runes as the saturated accents.
[CHARACTER 1] = Hönur, the captain and standard-bearer, the biggest of the three, a faceless iron helm with a glowing cyan slit and a crown of iron spikes, heavy iron plates on the arms covered in ice shards, planting a tall wooden pole topped with a spearhead that carries a tattered dark slate banner with a glowing cyan rune.
[CHARACTER 2] = Virgil, the warrior, hunched and ready to leap, a cracked iron mask with a red diagonal scar and two cyan eye dots, bandaged forearms, holding with both hands a huge stone war hammer crusted with ice shards and marked with a glowing cyan rune.
[CHARACTER 3] = Frigg, the frost seeress, a tall strong woman, long pale blond braids, a dark blue war-paint band across her glowing cyan eyes, mouth open in a chant with a puff of cold breath, fur mantle over a grey chainmail tunic, a tall wooden staff topped with a bird skull and icicles, her other hand raised releasing small floating cyan runes.
```

#### Exemple rempli : Nains

```text
[FACTION] = Dwarves
[FACTION LOOK] = Faction look (Dwarves, mountain clans): short and extremely wide, about three heads tall, much smaller than the other factions but built like boulders, enormous forearms and fists, tiny stubby legs; faces visible with big noses, bushy eyebrows and huge beards or thick braids drawn as chunky triangular shards; warm tan skin, rusty orange or ash-brown hair, steel-grey riveted iron pauldrons and spiked bracers, dark brown leather, a touch of teal cloth; oversized weapons almost as big as their owners; glowing teal runes as the saturated accents.
[CHARACTER 1] = Faria, the captain, a stout broad-shouldered dwarf woman with no beard, stern frowning face, platinum-blond hair in thick braids, a big brown bear pelt worn as a cloak with the bear's head over her shoulder like a hood, bulky ivory-white plate armor with dull gold trim and a round gold medallion on the belt, one fist resting on a massive square stone warhammer with a glowing teal rune at its center, the other hand holding a short golden clan sceptre.
[CHARACTER 2] = Baldur, the gunner, round and stocky, long braided ash-brown beard, round iron helmet with brass goggles pushed up, holding a short wide-mouthed hand cannon with a puff of grey smoke at the muzzle and teal runes on the barrel, a bandolier of round black powder bombs with small orange sparking fuses across his chest.
[CHARACTER 3] = Thorak, the berserker, the widest of the three, bare muscular chest with scars, bald head with a spiky crest and a huge braided rusty orange beard tied with iron rings, grim squinting glare, spiked iron bracers, carrying over his shoulder a gigantic double-bladed cleaver axe taller than himself, teal loincloth under a heavy leather belt.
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
Accents : cyan `#06b6d4`, plumes, totems.

- **Gramd'ah ★** (Mage, capitaine) — femme
  `Character: Gramd'ah, captain wind shaman of the Kawap, elderly wise woman with flowing white hair, feathered cyan robes swirling in a magical wind, tall totem staff topped with a glowing cyan orb, ornate feather headdress of a chief, swirling air around her.`
- **Kaliana** (Mage) — femme
  `Character: Kaliana, Kawap fire priestess, young woman in cyan and ember-orange robes, small carved ancestral totem on her back, palms holding a beam of burning light, feather earrings.`
- **Bawal** (Guerrier) — homme
  `Character: Bawal, Kawap pack-leader warrior, muscular man in light tribal armor with a wolf pelt over his head and shoulders, electrified spear crackling with cyan lightning, dynamic charging pose.`

### Gnome — défense tactique et explosifs
Accents : jaune moutarde `#eab308`, cuivre, champignons.

- **Muryn ★** (Archer, capitaine)
  `Character: Muryn, captain gnome grenadier-archer, small but confident, mushroom-cap shaped helmet with captain plume, mustard and copper armor, compact crossbow loaded with explosive bolts, belt of round bombs.`
- **Berim** (Tank)
  `Character: Berim, gnome tank, very round and sturdy, oversized riveted copper armor, grappling hook launcher on one arm, huge padded helmet, determined headbutt-ready posture.`
- **Duna** (Guerrière)
  `Character: Duna, female gnome warrior, small and fierce, two short blades crossed, mustard scarf, light copper armor with mushroom motifs, battle braids.`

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
