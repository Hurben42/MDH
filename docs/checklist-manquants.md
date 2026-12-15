# Ce qui reste à dessiner (état au 15 décembre 2026, en fin de journée)

Relevé fait par script sur les fichiers du jeu : pour chacun des 92 héros, l'image, les cinq poses de combat,
l'animation de sélection, les animations de compétence, les icônes. Cocher au fur et à mesure.

## En bref

| Élément | Fait | Manque |
| --- | --- | --- |
| Image du héros | 92 / 92 | rien |
| Poses de combat (repos, élan, frappe, touché, K.-O.) | 92 / 92 | rien |
| Icônes de compétence | toutes | rien |
| Animation de sélection | 42 / 92 | **50 héros** : les cinq premiers de dix factions |
| Animations de compétence | 42 héros complets | **93 compétences** sur 50 héros |
| Marche et course | 5 premiers héros de 7 factions | Dévian, Nécro, Hexapoda, Zamba, Kosmo, et tous les héros récents |
| Zones au sol | presque toutes | la nappe de miel de Mitsuki |

Fait le 15 décembre : **Wezen** au complet (image, 5 icônes, jeton du trou noir, poses, sélection, compétences) et
les **trois stalagmites d'Ymir**.

## 1. Priorité : petites pièces et compétences des héros récents

Deux petites images, les plus rapides à faire :

- [ ] **Mitsuki** : la nappe de miel au sol (zone 2 × 2 qui reste) : [prompt, ligne 286](prompts-zones.md:286)
- [ ] **Ruche d'ambre**, éveil de la ruche : illustrations d'annonce et nappe de miel installées ; reste la planche de la [nuée de lucioles](prompts-arenes.md:3912) (à brancher)

Planches de compétences (une par héros, une ligne par compétence). Aucune n'est dessinée ; prompts prêts dans
[prompts-competences-huitiemes.md](prompts-competences-huitiemes.md) :

- [ ] **Sobek** (zamba) : [prompt, ligne 32](prompts-competences-huitiemes.md:32)
- [ ] **Félix** (nécro) : [prompt, ligne 115](prompts-competences-huitiemes.md:115)
- [ ] **Wakinya** (kawap) : [prompt, ligne 210](prompts-competences-huitiemes.md:210)
- [ ] **Snaer** (dévian) : [prompt, ligne 295](prompts-competences-huitiemes.md:295)
- [ ] **Onu** (nalga) : [prompt, ligne 388](prompts-competences-huitiemes.md:388)
- [ ] **Mitsuki** (hexapoda) : [prompt, ligne 480](prompts-competences-huitiemes.md:480)
- [ ] **Brenna** (nain) : [prompt, ligne 584](prompts-competences-huitiemes.md:584)
- [ ] **Korso** (nain) : Pillage, Supplice de la planche, Abordage, Barre toute ! :
      [prompt, ligne 1408](prompts-animations-nouveaux-heros.md:1408)
- [ ] **Elyth** (elfe) : Pas de velours, Lianes étrangleuses (sa face de nuit) :
      [prompt, ligne 1229](prompts-animations-nouveaux-heros.md:1229)
- [x] **Wezen** (kosmo) : installé le 15 décembre

## 2. Animations de sélection : les 50 anciens héros

Confirmé : ce sont les cinq premiers héros de chacune des dix factions d'origine. Les Zamba, les Kosmo et tous les
héros ajoutés depuis (6ᵉ, 7ᵉ, 8ᵉ) ont la leur. Les prompts existent, un par héros :
[prompts-animations-selection.md](prompts-animations-selection.md).

- **Scribs** : [ ] Sukel [ ] Kujom [ ] Koav [ ] Blac [ ] Oka
- **Nalga** : [ ] Aata [ ] Hunapo [ ] Marama [ ] Kraama [ ] Vanatü
- **Nain** : [ ] Faria [ ] Baldur [ ] Thorak [ ] Frym [ ] Merlo
- **Kawap** : [ ] Gramdah [ ] Kaliana [ ] Bawal [ ] Krimah [ ] Séí
- **Gnome** : [ ] Muryn [ ] Berim [ ] Duna [ ] Brumin [ ] Groum
- **Elfe** : [ ] Malfuri [ ] Nerdaël [ ] Galmir [ ] Wyrn [ ] Elowen
- **Drakko** : [ ] Trakna [ ] Jikh [ ] Brakkar [ ] Kalha [ ] Flink
- **Dévian** : [ ] Hönur [ ] Virgil [ ] Frigg [ ] Ulf [ ] Stig
- **Nécro** : [ ] Alfred [ ] Herni [ ] Slam [ ] Philipp [ ] Oktav
- **Hexapoda** : [ ] Akito [ ] Shinzu [ ] Jindo [ ] Wagu [ ] Sono

## 3. Animations de compétence des autres héros

Compétences actives sans animation (les huitièmes héros sont au point 1). Tant qu'une animation manque, le héros joue
sa pose de frappe : rien n'est cassé, c'est du confort.

**Scribs**

- [ ] Kujom : Migration
- [ ] Koav : Vélocité

**Nalga**

- [ ] Aata : Souffre douleur
- [ ] Hunapo : Rage
- [ ] Marama : Poudre d'escampette
- [ ] Kraama : Pas de l'ombre
- [ ] Vanatü : Pluie battante

**Nain**

- [ ] Faria : Hébétement, Salve ravageuse
- [ ] Baldur : Tir frénétique, Brume
- [ ] Thorak : Allonge, Double tranchant
- [ ] Merlo : Vin renversé, Cadavre de bouteille

**Kawap**

- [ ] Gramdah : À bout de souffle, Illumination, Purificateur
- [ ] Séí : Dune

**Gnome**

- [ ] Muryn : Assaut, Détermination sanglante
- [ ] Berim : Coup de tête, Jeu de jambe
- [ ] Duna : Volte-face
- [ ] Brumin : Poing mécanique
- [ ] Groum : Drain mécanique

**Elfe**

- [ ] Nerdaël : Rapidité féline, Sommeil réparateur
- [ ] Galmir : Paralysie, Marcheur avisé, Visée chirurgicale
- [ ] Wyrn : Reflet sacrifié, Spores trompeuses, Volte-face
- [ ] Elowen : Œil du chasseur

**Drakko**

- [ ] Jikh : Enflammade
- [ ] Brakkar : Regain
- [ ] Kalha : Crevasse de lave
- [ ] Flink : Souffle de bannissement

**Dévian**

- [ ] Hönur : Chaud devant, Donnant donnant
- [ ] Virgil : Mutilation, Paix intérieure
- [ ] Frigg : Purgatoire, Dormez!
- [ ] Ulf : Poings glacés
- [ ] Stig : Morsure du gel

**Nécro**

- [ ] Alfred : Sprit errant, Téléportation majeure
- [ ] Herni : Hachoir
- [ ] Slam : Ruée
- [ ] Philipp : Dard spectral
- [ ] Oktav : Coup de pelle

**Hexapoda**

- [ ] Akito : Étau
- [ ] Shinzu : Toujours dans les pattes, Coup d'aiguillon
- [ ] Jindo : Embuscade
- [ ] Wagu : Précision chirurgicale, Cornes du bœuf
- [ ] Sono : Lanterne

## 4. Marche et course

Planches par faction ([prompts-animations-course.md](prompts-animations-course.md)).

Seuls les **cinq premiers héros** de sept factions en ont une ; aucun héros ajouté depuis (6ᵉ, 7ᵉ, 8ᵉ) n'en a.

- Faites (marche et course, 5 héros chacune) : Scribs, Nains, Kawaps, Gnomes, Elfes, Drakko
- [ ] Nalga : la course est faite pour les 5 premiers, la marche manque
- [ ] Dévian
- [ ] Nécro
- [ ] Hexapoda
- [ ] Zamba
- [ ] Kosmo
- [ ] Les 6ᵉ, 7ᵉ et 8ᵉ héros de chaque faction

## 5. Sons

Pas bloquant. Beaucoup de compétences jouent encore le son commun de leur effet ou de leur faction ; la liste se
relève à la demande.
