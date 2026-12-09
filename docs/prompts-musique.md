# Musique des arènes

Une musique par arène, jouée en boucle pendant la partie, plus un thème pour l'écran de choix des factions.
Le jeu fait le reste : fondu enchaîné quand l'arène change (le gagnant de l'initiative peut en changer), volume et
coupure dans les outils en haut à droite (gardés d'une partie à l'autre).

## Où déposer les fichiers

Dans `src/assets/music/`, nommés d'après l'id de l'arène :

| Fichier | Joué |
| --- | --- |
| `menu.mp3` | écran de choix des factions |
| `nain.mp3` | Mines de mithril |
| `kawap.mp3` | Désert aride |
| `devian.mp3` | Lac givré |
| `elfe.mp3` | Clairière des anciens |
| `gnome.mp3` | Atelier à vapeur |
| `drakko.mp3` | Terres de lave |
| `nalga.mp3` | Marécage des profondeurs |
| `scribs.mp3` | Grande bibliothèque |
| `necro.mp3` | Ossuaire des âmes |
| `hexapoda.mp3` | Ruche d'ambre |

- **Variantes** : le générateur sort souvent deux versions. Pour garder les deux, nommer la seconde `necro-2.mp3`
  (puis `-3`…) : l'arène les enchaîne au lieu de boucler sur un seul morceau.
- Formats acceptés : mp3 (conseillé, 128 à 192 kb/s), ogg, m4a, wav (lourd : à éviter).
- Une arène sans fichier reste silencieuse : on peut générer les morceaux un par un.

## Réglages du générateur (Suno, Udio…)

- **Instrumental** coché : pas de voix, ni paroles ni chœurs chantés en mots (un chœur « ah / oh » sans paroles
  passe, s'il reste en fond).
- **Durée** : 2 à 3 minutes.
- Dans Suno : mode *Custom*, coller le bloc **Style** dans « Style of Music », le titre dans « Title », laisser les
  paroles vides. Le bloc **Description** sert si le générateur prend un texte libre (Udio, mode simple de Suno).
- Ce que le jeu attend de toutes les pistes : **musique de fond** d'un jeu tactique au tour par tour. On joue
  longtemps dessus en réfléchissant : énergie moyenne et régulière, pas de grosse montée ni de drop, pas d'intro
  ni de fin marquées (le morceau boucle), mélodie discrète qui ne fatigue pas à la dixième écoute.
- Si une piste finit sur un silence ou un accord final, la régénérer ou demander « seamless loop, no ending ».

Les blocs **Style** sont en anglais : les générateurs les comprennent mieux.

---

## Menu : choix des factions — `menu.mp3`

**Titre** : MDH Arène, le choix des héros

**Style**
```
epic fantasy orchestral, heroic main theme, warm brass, strings ostinato, light choir pads, frame drums, 90 bpm, instrumental, seamless loop, video game menu music
```

**Description** : thème principal d'un jeu de tactique médiéval-fantastique. Héroïque mais posé : cuivres chaleureux,
cordes en ostinato, tambours sur cadre, nappes de chœur sans paroles. Ambiance « on choisit son camp avant la
bataille ». Boucle sans fin marquée.

## Mines de mithril (Nains) — `nain.mp3`

**Titre** : Sous la montagne

**Style**
```
dwarven fantasy, deep male choir hums, low brass, taiko and anvil hits, cello drones, steady marching rhythm, 85 bpm, instrumental, seamless loop, underground cavern ambience
```

**Description** : une mine creusée dans la montagne, cristaux de mithril bleutés. Basses profondes, chœur d'hommes
qui fredonne, coups d'enclume et de marteau en rythme, cuivres graves. Fier, solide, un peu d'écho de caverne.

## Désert aride (Kawaps) — `kawap.mp3`

**Titre** : Sous le soleil blanc

**Style**
```
desert fantasy, oud and kanun, darbuka and frame drum groove, low ney flute, warm drones, phrygian dominant scale, 95 bpm, instrumental, seamless loop, battle in the dunes
```

**Description** : dunes brûlantes, vent de sable. Oud et kanun sur un groove de darbuka, flûte ney grave, bourdons
chauds. Gamme orientale (phrygien dominant). Tendu mais dansant.

## Lac givré (Dévians) — `devian.mp3`

**Titre** : La glace qui chante

**Style**
```
icy dark fantasy, glass harmonica and celesta, bowed cymbals, cold string pads, slow nordic drums, female choir oohs, 80 bpm, instrumental, seamless loop, frozen lake, mysterious
```

**Description** : lac gelé, brume givrante, créatures étranges. Sons cristallins (célesta, harmonica de verre),
cordes froides en nappe, cymbales frottées à l'archet, tambours nordiques lents. Mystérieux et glacial, jamais
lugubre.

## Clairière des anciens (Elfes) — `elfe.mp3`

**Titre** : Les arbres se souviennent

**Style**
```
elven forest fantasy, celtic harp, wooden flutes, light hand percussion, soft string ensemble, birdsong ambience, dorian mode, 90 bpm, instrumental, seamless loop, ancient grove
```

**Description** : clairière sacrée, arbres immenses, fleurs et papillons. Harpe celtique, flûtes en bois,
percussions à main légères, cordes douces. Lumineux et noble, avec une tension légère : on s'y bat quand même.

## Atelier à vapeur (Gnomes) — `gnome.mp3`

Installée le 9 décembre : « Steampunk Adventure Scherzo » de luis_humanoide (Pixabay), à la place du morceau généré.

**Titre** : Rouages et soupapes

**Style**
```
steampunk fantasy, playful clockwork percussion, pizzicato strings, bassoon and clarinet, accordion, ticking clocks, hissing steam accents, 105 bpm, instrumental, seamless loop, quirky inventive workshop
```

**Description** : atelier de gnomes inventeurs, machines à vapeur, engrenages. Cordes en pizzicato, basson,
clarinette, accordéon, percussions mécaniques (tic-tac, cliquetis), bouffées de vapeur. Malicieux et inventif,
avec du ressort.

## Terres de lave (Drakko) — `drakko.mp3`

**Titre** : Le sang du volcan

**Style**
```
volcanic dark fantasy, heavy taiko drums, distorted low brass, dragon roar textures, tribal percussion, menacing string ostinato, 100 bpm, instrumental, seamless loop, lava fields battle
```

**Description** : champs de lave, arbres en feu, peuple draconique. Gros tambours taiko, cuivres graves saturés,
cordes menaçantes en ostinato, percussions tribales. La plus intense des arènes, mais sans climax : une pression
constante.

## Marécage des profondeurs (Nalga) — `nalga.mp3`

**Titre** : Ce qui dort sous la vase

**Style**
```
swamp dark fantasy, murky didgeridoo drones, wooden log drums, bubbling water textures, low bass clarinet, eerie whistles, 75 bpm, instrumental, seamless loop, deep bayou mystery
```

**Description** : marécage profond, eau trouble, gaz qui remonte. Bourdons de didgeridoo, tambours de bois,
clarinette basse, sifflements étranges, textures de bulles. Poisseux, inquiétant, lent et hypnotique.

## Grande bibliothèque (Scribs) — `scribs.mp3`

**Titre** : Les pages tournent seules

**Style**
```
arcane library fantasy, harpsichord and music box, chamber strings, soft organ, magical chimes, page-turning textures, 88 bpm, instrumental, seamless loop, scholarly mystery
```

**Description** : bibliothèque immense, livres volants, magie des scribes. Clavecin, boîte à musique, quatuor à
cordes, orgue doux, carillons magiques. Savant et intrigant, comme une énigme à résoudre.

## Ossuaire des âmes (Nécro) — `necro.mp3`

**Titre** : La danse des os

**Style**
```
necromantic dark fantasy, low male choir chants without words, pipe organ, tolling bells, bone rattles and skeletal percussion, haunting violin, 80 bpm, instrumental, seamless loop, ossuary of souls
```

**Description** : ossuaire, tombes, gibets, âmes errantes bleu-vert. Chœur grave sans paroles, orgue, cloches qui
sonnent le glas, percussions d'os, violon hanté. Macabre avec une pointe d'ironie, comme une danse des morts.
