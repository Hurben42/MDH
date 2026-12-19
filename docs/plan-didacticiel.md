# Plan du didacticiel

Bouton « Didacticiel — Apprendre en jouant » de l'accueil (aujourd'hui marqué « Bientôt »).

## Principe

- **On apprend en jouant** : chaque leçon est une vraie petite partie avec le vrai moteur (`createGame`, `applyAction`).
- **Une notion par leçon**, de 2 à 4 minutes chacune.
- **Dés prévus** : `applyAction` accepte un générateur de dés. Chaque leçon fournit ses tirages, pour que la
  démonstration tombe juste (« ce 6 est un critique… »). Le combat final joue avec de vrais dés.
- **Adversaire scénarisé** : ses coups sont écrits dans la leçon, il ne fait que ce qui sert la leçon.
- **Terrain d'entraînement** : une petite arène (environ 10 × 10) sans règle spéciale. On n'y trouve ni bison, ni
  bannière, ni portail.
- **Toutes les factions, pas seulement les Kawap** (décision du 12 décembre 2026). Les premières leçons (0 à 5,
  faites) gardent le trio Kawap ci-dessous, pour ne pas changer de héros pendant qu'on apprend les bases. Les leçons
  suivantes prennent **d'autres factions et d'autres classes** (tank, archer, assassin, soutien, invocateur…), pour
  montrer la force de chacune : chaque leçon met en avant un ou deux héros d'une faction différente.
- **Plusieurs arènes** : le terrain d'entraînement pour les bases, puis de vraies arènes. Une leçon joue **un tour de
  jeu complet** sur une arène à effet d'entre-tours (saison de la Clairière, présage du Sanctuaire des augures, bison…)
  pour voir l'effet frapper au début du tour suivant.
- **Le trio des premières leçons, les Kawap :**
  - **Bawal**, le guerrier : corps à corps, charge (Court-jus), passif Insaisissable.
  - **Kaliana**, la mage : distance 5, aura (Rayon brûlant), totem, Afflux de mana à éveiller.
  - **Gramdah**, le soutien : soin et purification (Purificateur), état infligé (Illumination).
  - **Séí**, la bâtisseuse, arrive dans une leçon avancée (la 8). Elle montre les éléments posés au sol (dunes) et
    comment deux compétences s'enchaînent : la Tempête de sable fait exploser toutes ses dunes.
- **Chaque leçon renvoie au Livre des règles** par un lien « En savoir plus » vers la section qui convient.

## Les leçons

| # | Leçon | Ce qu'on fait | Notions | Livre des règles |
|---|---|---|---|---|
| 0 | Le but | Un survol du plateau (30 s) | 3 contre 3, K.O. ou points au tour 14 | `but` |
| 1 | Se déplacer | Bawal rejoint une case marquée, puis court | MOUV, diagonales, obstacles, course 1D6 | `deplacement`, `course` |
| 2 | Le corps à corps | Bawal frappe un mannequin | Dés d'ATT 4+, critique sur 6, parade, armure, dégâts, engagement | `cac`, `des`, `engagement` |
| 3 | La distance | Kaliana vise ; un rocher cache la cible, elle se replace | Portée DIST, ligne de vue, vue dégagée | `distance`, `vue-degagee` |
| 4 | Les compétences | Court-jus de Bawal (cible), Rayon brûlant de Kaliana (zone), un totem | Barre d'action, réserve de PE, ciblage, passif (Insaisissable déclenché par l'ennemi) | `competences`, `barre-action`, `pe` |
| 5 | Le tour de jeu | Deux tours complets contre l'adversaire scénarisé | Activations alternées, initiative, fin de tour | `deroulement`, `initiative`, `fin-de-tour` |
| 6 | États et soin | Bawal est empoisonné ; Gramdah le purifie, puis aveugle un ennemi (Illumination) | États, nettoyage en fin de tour, soin | `etats`, `soin` |
| 7 | Orbes et éveil | Ramasser un orbe, l'échanger, éveiller Afflux de mana | Orbes, boutique, XP, paliers | `orbes`, `xp` |
| 8 | Poser et combiner | Séí remplace Gramdah. Elle dresse des dunes pour fermer un couloir ; un ennemi en casse une d'un coup ; quand trois ennemis sont groupés, elle lance la Tempête de sable, qui aveugle et fait exploser les dunes restantes | Éléments au sol (case bloquante qui ne coupe pas la vue, 1 PV), préparer un tour à l'avance, enchaîner deux compétences | `competences` |
| 9 | Préparer une partie | Choisir une faction et ses héros, se placer | Sélection, zone de départ | `selection`, `placement` |
| 10 | Combat final | 3 contre 3 contre un bot facile, avec des conseils en cours de partie ; le joueur choisit son trio parmi les quatre Kawap vus | Tout | — |

Les héros des leçons 6 à 10 sont à revoir selon le principe « toutes les factions » : Séí (Kawap) reste pour la 8,
les autres leçons passent à d'autres factions et d'autres classes. À ajouter : une leçon **« Les arènes »**, qui joue un
tour complet sur une arène à effet d'entre-tours ; la fiche d'arène reste le rappel au début de chaque partie.

## Les factions (étape 2)

Une carte par faction (`src/tutorial/factionLessons.js`, écran `src/components/FactionCourse.jsx`) :

- **Le cours** : `docs/cours/<faction>.md`, lu dans le jeu. L'essentiel, la règle de faction, les capacités hors normes,
  les synergies, trois combos pas à pas, les faiblesses, comment la contrer, son arène, un trio pour débuter. Les notes
  « À vérifier : … » restent dans les fichiers pour l'équipe et ne s'affichent pas.
- **La leçon** : `src/tutorial/factions/<faction>.js` (et son test), jouée **chez elle, dans son arène** (`setup.map`,
  effets coupés au besoin par `setup.mapPatch`). Les Shado, sans arène à eux, jouent aux Mines de mithril. Les tests
  jouent chaque leçon de bout en bout, sans aucun dé laissé au hasard.
- Le moteur de leçon gère aussi les annonces d'arène (toujours permises, dés prévus par l'étape), les réponses demandées
  pendant le tour adverse (Rempart de plumes, Pattes collantes) et l'offrande au Soleil (`offering`, `enemyCleanup`).
- La leçon Gnome explique l'Établi sans le faire jouer : il n'a pas encore de boutons dans la barre d'action
  (`ETABLI_UI` dans `src/tutorial/factions/gnome.js`, à passer à `true` quand ils existeront).

## L'écran

- **Bandeau de consigne** en haut : l'objectif de la leçon, une coche quand il est atteint, puis « Suivant ».
- **Surbrillance** des cases et des boutons utiles. Les autres actions sont bloquées, avec un message court
  (« Pas maintenant : déplace Bawal d'abord »).
- **Liste des leçons** : progression enregistrée (localStorage), leçon passable, bouton « Rejouer ».

## Le code

- **Une leçon = un petit script** (`src/tutorial/lessons/*.js`) qui contient :
  - la situation de départ (héros, positions, PV, états, PE) ;
  - les dés prévus ;
  - les actions permises à chaque étape ;
  - une condition de réussite lue sur l'état ;
  - les coups de l'adversaire.
- **Un moteur de leçon** (`src/tutorial/runner.js`) qui :
  - filtre les actions avant `applyAction` ;
  - fournit les dés prévus ;
  - fait jouer l'adversaire ;
  - passe à l'étape suivante.
- **L'écran de jeu** réutilise `Arena.jsx`, avec un mode didacticiel : consigne, surbrillance, blocage.
- **Le bot du combat final** reprend celui du simulateur (`scripts/sim/bot.mjs`) en version allégée : moins de
  tirages, un peu de hasard dans ses choix.

## Étapes

1. **V1** : terrain d'entraînement, moteur de leçon, leçons 0 à 5. C'est le cœur : on sait jouer.
2. **V2** : leçons 6 à 9.
3. **V3** : combat final contre le bot facile. Plus tard, plusieurs niveaux de bot pour un mode solo.
