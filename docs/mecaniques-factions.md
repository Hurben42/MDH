# Mécaniques de faction : propositions (18 décembre)

Quatre mécaniques d'armée (Elfes, Gnomes, Nains, Kawaps) et trois compétences de faction (Nalga, Dévian, Nécro).
Rien n'est encore codé : chaque bloc dit ce que fait la mécanique, comment elle se lit à l'écran et ce qu'elle
demande au moteur.

Repères déjà en jeu, pour ne pas les doubler :
- **Lune des Kosmo** et **cycle de l'oiseau des Scribs** : une phase par tour de jeu, même effet pour toute l'armée.
  Les Scribs ont déjà +1 MOUV, +1 PV au début du tour, +1 ARMURE et +1D : les cycles ci-dessous évitent ces quatre effets.
- **Saisons de la Clairière** (arène elfe) : Printemps +2 MOUV, Été 5 PE au lieu de 10, Automne 1er critique à 2 XP,
  Hiver portée magique ÷ 2, pour tout le monde.
- **Étoiles des Kosmo** : chaque héros a sa compétence « Étoile de … » à 1 PE. C'est le modèle des trois compétences
  de faction demandées.

---

## 1. Elfes : le Cycle des saisons (passif d'armée)

Une saison par tour de jeu, du printemps à l'hiver, puis de nouveau le printemps (comme la lune). **Sur la Clairière
des saisons, le cycle des Elfes suit la saison de l'arène** : les deux effets s'ajoutent (l'arène pour tous, le cycle
pour les Elfes seulement).

| Saison | Nom | Effet pour chaque Elfe en vie |
|---|---|---|
| Printemps | Éclosion | Ses soins rendent **+1 PV** (Eau de source, Sommeil réparateur, Aura naturelle…). |
| Été | Sève vive | **Désengagement gratuit** : il quitte le contact d'un ennemi sans attaque d'opportunité. |
| Automne | Feuilles mortes | Un ennemi qui l'attaque **à plus de 3 cases** jette **−1D**. |
| Hiver | Dormance | Il ne peut pas passer sous **1 PV** par une seule attaque (une fois par tour de jeu et par Elfe). |

Pourquoi ces quatre : régénération, mobilité, « difficiles à toucher » et une saison de résistance, soit les forces
de la faction, sans reprendre les effets des Scribs.

Moteur : même schéma que `scribs.js` (`seasonOf` existe déjà pour l'arène). Les soins, le désengagement et le dé
en moins ont déjà leurs crochets ; l'Hiver demande un nouveau test au moment des dégâts.

---

## 2. Gnomes : l'Établi (réparation mécanique)

Une réserve d'armée de **rouages** (0 à 3), montrée à côté des PE.

**Gagner un rouage :**
- +1 rouage au début de chaque tour de jeu ;
- +1 rouage quand un Gnome est mis KO : on récupère ses pièces.

**Dépenser des rouages** (pendant l'activation d'un Gnome, sans PE, une seule dépense par activation) :

| Coût | Action | Effet |
|---|---|---|
| 1 rouage | **Réparation** | Lui ou un Gnome au contact regagne **+2 ARMURE** (sans dépasser son maximum) et perd Immobilisation. |
| 2 rouages | **Surrégime** | Sa prochaine compétence de ce tour a **+1D** ou **+1 case** de portée (au choix du joueur). |
| 3 rouages | **Remise à neuf** | L'armée des Gnomes **regagne 2 PE** pour ce tour de jeu. |

Pourquoi : les Gnomes sont la faction de l'amélioration ; l'Établi leur donne une ressource qui grossit avec le temps
et un choix à faire (réparer tout de suite, ou garder pour un gros coup).

Moteur : une réserve par équipe (`s.rouages`), trois actions nouvelles et un compteur à l'écran.

---

## 3. Nains : Rancune (passif d'armée), à la place de la Forge

Un ennemi qui fait un **critique** sur un Nain est marqué **Rancune** jusqu'à ce qu'il tombe (l'état se voit sur lui).
Contre un ennemi marqué, chaque **critique** d'un Nain fait **+1 DMG**.

Moteur : `grudge` sur l'ennemi (combat.js, au compte des critiques), `grudgeBonus` (factions.js). Icône `nain/rancune`
à faire ([prompt](prompts-mecaniques-factions.md#rancune)).

## 3 bis. Nains : la Forge (passif d'armée), en pause

> **En pause (18 décembre)** : une autre mécanique est à trouver pour les Nains. Le code reste en place, mais
> aucun Nain n'a le passif.

Une jauge de **chaleur** de l'armée, de 0 à 5, montrée comme un foyer qui rougit.

**Elle monte :** +1 chaque fois qu'un Nain réussit une attaque au corps à corps (au plus +2 par activation).
**Elle descend :** −1 à la fin d'un tour de jeu où aucun Nain n'a frappé au corps à corps (la forge refroidit).

| Chaleur | Palier | Effet pour chaque Nain en vie |
|---|---|---|
| 2 et plus | **Métal chaud** | Chaque Nain peut **relancer 1D de défense** (une fois par tour de jeu et par Nain). |
| 3 et plus | **Métal rougi** | Chaque Nain a **+1 DMG sur un dé réussi** au corps à corps (une fois par tour de jeu et par Nain). |
| 5 | **Coulée** | Au début de son activation, un Nain peut **tremper** : toute la chaleur retombe à 0 et chaque Nain gagne **+2 ARMURE** (sans dépasser son maximum). |

Pourquoi : les Nains sont des bagarreurs lents et blindés ; plus ils frappent, plus ils cognent fort, puis ils
transforment la chaleur en armure. Brenna (Fille de la forge, Trempe) en devient la meilleure alliée, sans être
indispensable.

Moteur : un compteur par équipe (`s.forge`), un crochet sur l'attaque réussie au corps à corps, un bonus de dégâts
et un choix au début d'activation.

---

## 4. Kawaps : l'Harmonie élémentaire (passif d'armée)

Un élément par tour de jeu, toujours dans le même ordre : **Vent → Sable → Orage → Soleil**. L'élément du tour
renforce les compétences des Kawaps qui en relèvent, et donne un petit effet à toute l'armée (pour que Bawal,
Krimah et Komoh, qui ont peu de sorts élémentaires, en profitent aussi).

| Élément | Compétences renforcées (**+1 DMG** ou **+1 case** de zone ou de poussée) | Effet pour toute l'armée |
|---|---|---|
| Vent | Vent violent, À bout de souffle, Bourrasque, Esprit du vent, Lance des tempêtes | **+1 MOUV** |
| Sable | Dune, Tempête de sable, Ensevelissement, Bac à sable | Un ennemi au contact d'un Kawap a **−1 MOUV** |
| Orage | Foudre, Nuage d'orage, Brume, Grande brume | **+1 portée** aux sorts |
| Soleil | Rayon brûlant, Illumination, Purificateur | Le premier sort de l'armée dans le tour coûte **1 PE de moins** |

Pourquoi : faction de la grosse magie et des boosts ; l'élément du tour pousse à choisir qui joue quand, sans rien
retirer.

Moteur : même schéma que la lune (`kosmo.js`), plus une liste « compétence → élément » à tenir dans `skillDefs.js`.
Le classement ci-dessus est à valider : Brise-armure, Posture guerrière, les Battements de Komoh, Planté totémique
et Afflux de mana restent sans élément.

---

## Compétences de faction (rang I, 1 PE, une fois par tour de jeu pour toute la faction)

Chaque héros de la faction a la compétence, déjà éveillée (rang I). Dès qu'un héros l'a lancée, elle est grisée pour
tous les autres jusqu'au tour de jeu suivant.

### 5. Nalga : Courant marin

> Choisissez une direction : le lanceur et chaque **Nalga** à **4 cases ou moins** de lui **avancent de 3 cases**
> dans cette direction, aussitôt et sans dépenser de MOUV (chacun s'arrête devant un obstacle ou un héros).
> Utilisable une fois par tour de jeu pour toute l'armée.

À l'écran : la zone de 4 cases autour du lanceur en voile, les Nalga emportés cerclés, et les quatre sens possibles
en quatre couleurs (au sol et dans la barre d'action).

Pourquoi : les Nalga ont l'allonge et le corps à corps ; le courant emporte tout le groupe au contact.
Visuel : un ruban d'eau translucide en forme libre posé sur les cases, sans les remplir (on voit le plateau dessous).

### 6. Dévian : Plaque de givre

> Choisissez une case libre à **3 cases ou moins** : elle et ses voisines forment une plaque de givre de **2 × 2**,
> jusqu'à la fin du tour de jeu suivant.
> - Un ennemi qui **entre** sur la plaque ou y **commence** son activation a **−2 MOUV** pour cette activation (une fois).
> - Les Dévian y marchent sans malus.

Pourquoi : les Dévian jouent serré et vivent des malus de déplacement ; la plaque leur permet de fermer un passage.
Visuel : givre et cristaux posés en forme libre, jamais un losange plein.

### 7. Nécro : Sprit gardien

> Le héros invoque un **Sprit** sur une case libre juste autour de lui (carré de 3 × 3), en choisissant sa nature. Comme
> les Sprits d'Alfred, il **explose aussitôt** sur **1 case autour de lui** (carré de 3 × 3) :
> - **Sprit de pierre** : **+1 ARMURE** aux Nécro touchés, **−1 ARMURE** aux ennemis touchés ;
> - **Sprit de boue** : **+1 MOUV** aux Nécro touchés, **−1 MOUV** aux ennemis touchés.
>
> Durées des règles communes : le bonus dure jusqu'à la fin du tour de jeu, le malus jusqu'à la fin de la prochaine
> activation de l'ennemi.

Pourquoi : la faction des esprits invoqués et du contrôle ; le Sprit gardien reprend la famille des Sprits d'Alfred
(feu et air) avec deux natures de plus, pierre pour encaisser, boue pour engluer l'ennemi ou presser l'allié.
Visuel : les Sprits d'Alfred (`sprit-…`) et leur explosion, avec deux nouvelles natures, pierre et boue.

---

## Ordre de travail proposé

1. Les trois compétences de faction (Nalga, Dévian, Nécro) : même modèle que les étoiles Kosmo, le plus rapide.
2. La Forge des Nains : une jauge et deux paliers.
3. Le Cycle des saisons des Elfes et l'Harmonie élémentaire des Kawaps : même schéma que la lune.
4. L'Établi des Gnomes : une ressource et trois actions, le plus long.

Pour chacune : moteur et tests, affichage (compteur ou phase en haut du plateau, comme la lune), règles et
`docs/competences.md`, puis les prompts d'icônes.
