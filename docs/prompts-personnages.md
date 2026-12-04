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

### Style validé (d'après le rendu de Sukel) — à utiliser

Joins l'image de Sukel (`src/assets/heroes/scribs/sukel-se.webp`) comme **référence de style** quand l'outil le permet.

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

### Scribs — encre, peinture et harcèlement à distance
Accents : violet lavande `#a78bfa`, encre noire, taches de peinture.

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

### Nain — robustes, CàC et moyenne distance
Accents : bronze `#a16207`, acier, fourrure.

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

### Dévian — sacrifice de PV et entrave glaciale
Accents : violet `#8b5cf6`, glace, givre.

- **Hönur ★** (Tank, capitaine)
  `Character: Hönur, captain frost tank of the Devian, towering armored figure in frosted dark violet plate armor, carrying a tattered war banner on a pole, icy mist around the feet, horned captain helm with frost crystals.`
- **Virgil** (Guerrier)
  `Character: Virgil, Devian warrior, scarred face, dark violet and steel armor covered with frost, large jagged sword, ice wall shards on the shoulder guards, calm deadly stance.`
- **Frigg** (Mage)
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
