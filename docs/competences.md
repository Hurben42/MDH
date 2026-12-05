# Compétences : traduction en jeu

Généré par `npm run doc:skills` depuis `src/engine/skillDefs.js`. Pour corriger une interprétation, modifier ce fichier puis régénérer.

Règles communes : « −X PV » = dégâts directs (sans armure) ; « +X DMG sur un dé réussi » = une fois par attaque ; « sur chaque dé » = par dé ; les bonus sur soi durent jusqu'à la fin du tour, les malus infligés jusqu'à la fin de la prochaine activation de la cible ; chaque compétence 1 fois par activation ; les passives déclenchées 1 fois par tour.

## Scribs

### Sukel (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Gribouillage | Passif | Lorsqu'un allié est à distance, vos sorts de dégâts infligent +1 DMG à chaque ennemi touché. | ✦ Passive automatique | +1 DMG à chaque ennemi touché par ses sorts de dégâts, si un allié est dans sa portée DIST. |
| Pluie contagieuse | 4 PE | Vous incantez ce sort qui provoque -2 MOUV et la condition empoisonnement à tous les héros se trouvant autour de vous sur 2 pouces. | sur soi · zone : 2 case(s) autour du lanceur, tous (alliés compris) → -2 MOUV, Poison | « Tous les héros » autour de vous : alliés compris. |
| Piqure | Passif | Lorsqu'un ennemi blesse par un coup critique n'importe quel héros de votre équipe dans la limite de votre capacité de distance, vous lui infligez l'une des conditions suivantes au choix: aveuglement / empoisonnement / immobilisation. | ✦ Passive automatique | Choix automatique : Aveuglement si l'attaquant tirait à distance, sinon Immobilisation. 1 fois par tour. |
| Chemin de croix | 3 PE | Vous doublez votre capacité de MOUV et vous augmentez votre capacité de sortilège de +1D SORT durant ce tour de jeu. | sur soi · lanceur : x2 MOUV, +1 SORT | MOUV doublé (+MOUV de base) et +1D SORT jusqu'à la fin du tour. |
| Tempête de l'ombre | 5 PE | Vous sélectionnez un ennemi à porté et lui infligez -3 PV et la condition aveuglement. | un ennemi · portée DIST → -3 PV, Aveuglement |  |

### Kujom (Archer)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Oeil du faucon | 2 PE | Vous augmentez votre capacité d'attaque à distance de +2 TIR. | sur soi · lanceur : +2 TIR | +2 dés de tir. |
| Griffes acérées | 3 PE | Cela augmente votre distance de 2 pouces et vos dégâts de +2 DMG sur un dé réussi uniquement lors d'une attaque à distance. | sur soi · lanceur : +2 DIST, +2 DMG_ONCE (distance) |  |
| Bec et ongle | Passif | Lorsqu'un ennemi se trouve à 2 pouces ou moins, votre faucon l'attaque avec 2D ATT sans esquive passive. | ✦ Passive automatique | Quand un ennemi termine un déplacement à 2 cases ou moins : 2D ATT sans jet de défense. 1 fois par tour. |
| Migration | 2 PE | Vous augmenter votre capacité de déplacement de +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| Vol plané | 3 PE | Votre faucon plane et se jette sur votre cible à distance ce qui inflige -3 PV et -3 MOUV. | un ennemi · portée DIST → -3 PV, -3 MOUV |  |

### Koav (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Vélocité | 3 PE | Vous augmenter votre capacité de défense de +1D DEF et votre capacité d'attaque de +1D ATT. | sur soi · lanceur : +1 DEF, +1 ATT |  |
| Regard sournoi | Passif | Si un ennemi est à 2 pouces ou moins, vous lancer 1D6 pour tenter une esquive gratuite de 2 pouces. | ✦ Passive automatique | Quand un ennemi arrive à 2 cases ou moins : 1D6, sur 4+ recule automatiquement de 2 cases. 1 fois par tour. |
| Eclaboussure | 2 PE | Vous lancez de la peinture. Votre cible reçoit les conditions épuisement et immobilisation. | un ennemi · portée DIST → Epuisement, Immobilisation |  |
| Mauvais présage | 2 PE | Vous augmenter votre capacité de déplacement de +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| Nid de vipères | 4 PE | Inflige aux ennemis touchés -2 PV et la condition empoisonnement. | une case · portée DIST · zone 2×2 + jet de précision, ennemis → -2 PV, Poison | Taille non précisée : zone 2×2 visée. |

## Nalga

### Aata (Tank, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Souffre douleur | 4 PE | Vous sélectionnez un ennemi se trouvant à portée de CàC et vous lui infligez -2 PV et la condition immobilisation. | un ennemi · allonge CàC → -2 PV, Immobilisation |  |
| Regain victorieux | Passif | Lorsque vous réalisez un coup critique, vous régénérez +1 PV. | ✦ Passive automatique | +1 PV quand vous faites un critique. 1 fois par tour. |
| Saccageur | 2 PE | Tremblement de terre sur 2 pouces qui blesse l'intégralité des héros à distance de -2 PV. | sur soi · zone : 2 case(s) autour du lanceur, tous (alliés compris) → -2 PV | « L'intégralité des héros » à 2 cases : alliés compris. |
| Hurlements anciens | 4 PE | Vous régénérez votre armure de +1 ARM et vous augmentez votre allonge de +1 pouce. | sur soi · lanceur : +1 ARM, +1 CAC |  |
| Tranchoir courroucé | Passif | Au CàC : 1) 3D ATT gratuit, 2) -2 MOUV et -1PV, ou 3) +2D ATT. | un ennemi · allonge CàC — au choix : 1) 3D ATT gratuits ; 2) -2 MOUV et -1 PV ; 3) +2D ATT (prochaine attaque) | Passive à déclencher soi-même sur un ennemi au CàC, 1 fois par tour, gratuite. |

### Hunapo (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Saut brutal | 3 PE | Bond de 3 pouces et inflige la condition immobilisation. | une case libre · 3 case(s) · zone : 1 case(s) autour du lanceur, ennemis · bond sur la case → Immobilisation | Bond (ignore les obstacles) ; les ennemis adjacents à l'arrivée sont immobilisés. |
| Rage | 2 PE | Augmente le mouvement de +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| Regain victorieux | Passif | Lorsque vous réalisez un coup critique, vous régénérez +1 PV. | ✦ Passive automatique |  |
| Bain de sang | 3 PE | Zone CàC: -2 PV, -2 MOUV et saignement. Vous devenez immobilisé avec -1D DEF. | sur soi · zone : allonge autour du lanceur, ennemis → -2 PV, -2 MOUV, Saignement · lanceur : Immobilisation, -1 DEF |  |

### Marama (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Tapi dans l'ombre | 2 PE | Vous devenez invisible et augmentez votre capacité de mouvement de +2 MOUV. | sur soi · lanceur : invisible, +2 MOUV | Invisible : ne peut pas être ciblée jusqu'à sa prochaine activation ou jusqu'à ce qu'elle attaque. |
| Regain victorieux | Passif | Lorsque vous réalisez un coup critique, vous régénérez +1 PV. | ✦ Passive automatique |  |
| Poudre d'escampette | 2 PE | Vous prenez la fuite (distance 1D3, orientation 1D4). | sur soi · lanceur : fuite aléatoire | Fuite de 1D3 cases ; 1D4 : 1 = loin de l'ennemi le plus proche, 2 = vers lui, 3 = gauche, 4 = droite. |
| Griffes acérées | 2 PE | Vous augmentez votre force de frappe de +2 DEG sur un dé réussi au CàC. | sur soi · lanceur : +2 DMG_ONCE (CàC) |  |
| Sombre vengence | Passif | Action déclenchée chaque fois qu'un ennemi vous blesse. | ❌ **Non automatisée** | Effet non décrit sur la carte : non automatisé. |

## Nain

### Faria (Guerrier, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Riposte rageuse | Passif | Contre-attaque avec 2D ATT chaque ennemi rentrant dans votre zone de CàC. | ✦ Passive automatique | Un ennemi qui finit son déplacement dans votre allonge subit 2D ATT. 1 fois par tour. |
| Traquenard | 5 PE | Zone piégée de 3 pouces : inflige -3 MOUV et la condition empoisonnement. | une case · portée DIST · zone 3×3, ennemis · piège → -3 MOUV, Poison | Piège 3×3 posé à portée ; se déclenche sur le premier ennemi qui y entre. |
| Hébétement | 1 PE | Cible un ennemi à distance : condition épuisement. | un ennemi · portée DIST → Epuisement |  |
| Camouflage | 3 PE | Déplacement sous camouflage : +2 MOUV, +1 DMG sur un dé réussi et devient invisible. | sur soi · lanceur : +2 MOUV, +1 DMG_ONCE, invisible |  |
| Salve ravageuse | 5 PE | Cible à distance : condition saignement. Génère +2D ATT et +2 DIST sur la prochaine attaque. | un ennemi · portée DIST → Saignement · lanceur : prochaine attaque : +2D ATT, +2 DIST |  |

### Baldur (Archer)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Tir frénétique | 2 PE | Balles explosives : +1 DMG sur un dé réussi à distance. | sur soi · lanceur : +1 DMG_ONCE (distance) |  |
| Visée ajustée | Passif | Permet de relancer 1D ATT manqué à distance. | ✦ Passive automatique | Relance automatique d'1 dé d'ATT raté à distance. |
| Brume | 1 PE | Cible un ennemi à distance : condition aveuglement. | un ennemi · portée DIST → Aveuglement |  |
| Combustion | 3 PE | Augmente vos dégâts à distance de +1DMG sur chaque dé réussi. | sur soi · lanceur : +1 DMG_EACH (distance) |  |
| Pétarade | 3 PE | Rayon de 2 pouces : inflige -2 PV et la condition brûlure. | une case · portée DIST · zone 2×2 + jet de précision, tous (alliés compris) → -2 PV, Brûlure | Zone 2×2 visée ; touche tout le monde (règle des AOE). |

### Thorak (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Allonge | 3 PE | Augmente votre zone de corps à corps de 1 pouce supplémentaire. | sur soi · lanceur : +1 CAC |  |
| Cri barbare | 2 PE | Ennemis en zone de CàC battent en retraite de 3 pouces. | sur soi · zone : allonge autour du lanceur, ennemis → repousse de 3 |  |
| Double tranchant | 1 PE | Cible au CàC : condition saignement. | un ennemi · allonge CàC → Saignement |  |
| Frisson | 3 PE | Amélioration de +1D ATT pour tous les alliés à portée. | sur soi · zone : 3 case(s) autour du lanceur, alliés → +1 ATT | Thorak n'a pas de DIST : « à portée » = 3 cases. |

## Kawap

### Gramdah (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Vent violent | 2 PE | Vent tournoyant : vous gagner +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| À bout de souffle | 4 PE | Cible perd -3 MOUV et -1 PE. | un ennemi · portée DIST → -3 MOUV, -1 PE |  |
| Illumination | 1 PE | Cible à max 5 pouces : condition aveuglement. | un ennemi · 5 case(s) → Aveuglement |  |
| Purificateur | 3 PE | Enlève toutes les conditions actives d'un allié. Régénère +1 PV. | un allié · portée DIST → retire toutes les conditions · lanceur : +1 PV | Le +1 PV va au lanceur (cf. factions.json). |
| Colère des dieux | 5 PE | Explosion rayon 3 pouces : inflige -3 PV et la condition brûlure. | une case · portée DIST · zone 3×3 + jet de précision, tous (alliés compris) → -3 PV, Brûlure |  |

### Kaliana (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Rayon brûlant | 2 PE | Aura de 2 pouces : -1 PV à chaque ennemi dans la zone. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -1 PV |  |
| Totem ancestral | Passif | Sort d'un combat automatiquement après l'attaque ennemie. Recul jusqu'à 4 pouces. | ✦ Passive automatique | Après une attaque au CàC subie : se désengage et recule automatiquement (≤ 4). 1 fois par tour. |
| Afflux de mana | Passif | Vos sorts de dégâts infligent +2 DMG à chaque ennemi touché. | ✦ Passive automatique | +2 DMG à chaque ennemi touché par ses sorts de dégâts. |

### Bawal (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| insaisissable | Passif | Lancez 1D6 pour tenter d'annuler l'action de l'attaquant (+4). L'action est avortée et le coup en PE dépensé. | ✦ Passive automatique | 1D6 à chaque attaque subie (1 fois par tour) : sur 4+, l'attaque est annulée. |
| Chef de meute | 3 PE | Cri destabilisant qui pousse tous les ennemis de 2 pouces. | sur soi · zone : 3 case(s) autour du lanceur, ennemis → repousse de 2 | Rayon non précisé : ennemis à 3 cases ou moins. |
| Charge électrique | 1 PE | Augmente vos dégâts de +1 DMG sur un dé réussi. | sur soi · lanceur : +1 DMG_ONCE |  |
| Court-jus | 3 PE | Charge gratuite à max 5 pouces : inflige -1 PV et la condition épuisement. Ajoute +1D ATT. | un ennemi · 5 case(s) · charge à côté de la cible → -1 PV, Epuisement · lanceur : prochaine attaque : +1D ATT | Charge : bondit à côté de la cible (≤ 5). |

## Gnome

### Muryn (Archer, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Défense renforcée | Passif | Oblige l'ennemi à relancer un de ses dés réussis. | ✦ Passive automatique | L'attaquant relance automatiquement un de ses dés réussis. |
| Déluge | 4 PE | Augmente vos dégâts de +2 DMG sur un dé réussi et provoque la condition saignement. | sur soi · lanceur : prochaine attaque : +2 DMG, Saignement | S'applique à la prochaine attaque. |
| Assaut | 2 PE | Augmente capacité de mouvement de +1 MOUV et dégâts CàC de +1 DMG. | sur soi · lanceur : +1 MOUV, +1 DMG_ONCE (CàC) |  |
| Détermination sanglante | 4 PE | Augmente vos dégâts à distance de +2 DMG sur chaque dé réussi. | sur soi · lanceur : +2 DMG_EACH (distance) |  |
| Pluie explosive | 5 PE | Rayon de 3 pouces : inflige -3 PV et la condition brûlure. | une case · portée DIST · zone 3×3 + jet de précision, tous (alliés compris) → -3 PV, Brûlure |  |

### Berim (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Grappin | 3 PE | Tire l'ennemi (max 3 pouces) au CàC et lui inflige -1 PV. | un ennemi · 3 case(s) → attire au contact, -1 PV |  |
| Rage au ventre | Passif | Sur coup critique, ajoute +1 DMG au dé. | ✦ Passive automatique | +1 DMG par critique. |
| Coup de tête | 2 PE | Coup dévastateur : -1 PV et la condition saignement. | un ennemi · allonge CàC → -1 PV, Saignement |  |
| Jeu de jambe | 3 PE | Augmenter votre capacité de défense de +1D DEF. | sur soi · lanceur : +1 DEF |  |
| Tremblements | 4 PE | Cible à max 3 pouces : inflige -2 PV, -2 MOUV et la condition immobilisation. Gagne 1D DEF. | un ennemi · 3 case(s) → -2 PV, -2 MOUV, Immobilisation · lanceur : +1 DEF |  |

### Duna (Guerrière)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Double lame | 2 PE | Permet de relancer jusqu'à deux dés échoués lors d'une attaque. | sur soi · lanceur : +2 REROLL |  |
| Casse genoux | 3 PE | Charge un ennemi : inflige -1PV et -4 MOUV. | un ennemi · portée = MOUV · charge à côté de la cible → -1 PV, -4 MOUV | Charge à portée de MOUV. |
| Droit dans les yeux | 1 PE | Cible immobilisée par le regard : condition immobilisation. | un ennemi · 3 case(s) → Immobilisation | Duna n'a pas de DIST : portée 3 avec ligne de vue. |

## Elfe

### Malfuri (Tank, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Don de mère nature | Passif | À la fin de chaque activation, vous régénérez de +1 PV. | ✦ Passive automatique | +1 PV à la fin de chacune de ses activations. |
| Métamorphose | 3 PE | Forme d'ours : vous régénérez +2 PV, gagnez +2D ATT et +1 DEG sur chaque dé réussi durant le tour. | sur soi · lanceur : +2 PV, +2 ATT, +1 DMG_EACH | Forme d'ours : +2 PV, puis jusqu'à la fin du tour +2 dés d'ATT et +1 DEG sur chaque dé réussi (toutes ses attaques). |
| Enraciner | 1 PE | Cible à distance de MOUV : condition immobilisation. | un ennemi · portée = MOUV → Immobilisation |  |
| Griffure infectée | 3 PE | Attaque au CàC : inflige -1 PV et la condition saignement. | un ennemi · allonge CàC → -1 PV, Saignement |  |
| Rugissement | 5 PE | Autour de vous : inflige -2 PV et -2 MOUV à tous les ennemis à portée de CàC. | sur soi · zone : allonge autour du lanceur, ennemis → -2 PV, -2 MOUV |  |

### Nerdaël (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Eau de source | 3 PE | Enlève toutes les conditions actives à un allié à max 3 pouces. | un allié ou soi · 3 case(s) → retire toutes les conditions |  |
| Rapidité féline | 1 PE | Vous et votre cible augmentez votre capacité de déplacement de +2 MOUV. | un allié · portée DIST → +2 MOUV · lanceur : +2 MOUV |  |
| Aura naturelle | Passif | Alliés à distance augmentent leurs dégâts de +1 DMG sur un dé réussi. | ✦ Passive automatique | Les alliés dans sa portée DIST gagnent +1 DMG (une fois) par attaque. |
| Reflet lunaire | 3 PE | Augmente votre capacité de sortilège de +1D SORT. | sur soi · lanceur : +1 SORT | +1 dé pour le soin de ce tour. |
| Sommeil réparateur | 3 PE | Restaure +1 PV à un allié mais lui impose la condition immobilisation. | un allié · portée DIST → +1 PV, Immobilisation |  |

### Galmir (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Flèche mortelle | 3 PE | Prochaine attaque à distance : +1 DEG sur dé réussi et condition empoisonnement. | sur soi · lanceur : prochaine attaque : +1 DMG, Poison |  |
| Paralysie | 4 PE | Poussière paralysante rayon 3 pouces : ennemis perdent 1 PE et reçoivent condition immobilisation. | une case · portée DIST · zone 3×3 + jet de précision, ennemis → -1 PE, Immobilisation |  |
| Marcheur avisé | 2 PE | Augmentez votre capacité de mouvement de +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| Visée chirurgicale | 3 PE | Cible à distance : inflige -2 PV et la condition saignement. | un ennemi · portée DIST → -2 PV, Saignement |  |
| Tir multiple | 4 PE | Rayon 3 pouces : inflige -2 PV. Mouvement de retrait gratuit de 2 pouces. | une case · portée DIST · zone 3×3 + jet de précision, tous (alliés compris) → -2 PV · lanceur : repli gratuit 2 | Après le tir, un déplacement gratuit de 2 cases est disponible. |

## Drakko

### Trakna (Archer, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Piège de feu | 3 PE | Piège sur 2 pouces : inflige -1 PV et la condition brûlure. | une case · portée DIST · zone 2×2, ennemis · piège → -1 PV, Brûlure |  |
| Aura protectrice | Passif | Aucun coup critique ne peut être généré contre vous. | ✦ Passive automatique | Les critiques adverses comptent comme de simples touches. |
| Oeil du dragon | Passif | Ennemi à distance touché par un critique : vous gagnez +1 DEG sur un dé réussi. | ✦ Passive automatique | Après un critique à distance : +1 DMG à la prochaine attaque. 1 fois par tour. |
| Souffle aveuglant | 4 PE | Longueur 3 pouces : inflige -2 PV et condition aveuglement (ennemis et alliés). | une case · 3 case(s) · ligne de 3 case(s), tous (alliés compris) → -2 PV, Aveuglement | Ligne de 3 cases dans la direction visée, alliés compris. |
| Feu de joie | 5 PE | Vous inflige conditions brûlure et immobilisation. Alliés gagnent +3D ATT. | sur soi · zone : 99 case(s) autour du lanceur, alliés → +3 ATT · lanceur : Brûlure, Immobilisation |  |

### Jikh (Archer)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Enflammade | 1 PE | Cible à distance : condition brûlure. | un ennemi · portée DIST → Brûlure |  |
| Aura protectrice | Passif | Aucun coup critique ne peut être généré contre vous. | ✦ Passive automatique |  |
| Bombardement | 3 PE | Bombes sur 2 pouces : conditions brûlure et immobilisation, et -1 PV. | une case · portée DIST · zone 2×2 + jet de précision, tous (alliés compris) → Brûlure, Immobilisation, -1 PV |  |
| Fuite | Passif | Possibilité de fuir de 3 pouces sur un résultat 1D6 >= 4+. | ✦ Passive automatique | Quand un ennemi arrive à 2 cases ou moins : 1D6, sur 4+ fuit automatiquement de 3 cases. 1 fois par tour. |
| Cri intimidant | 3 PE | Ennemis sur 4 pouces : condition immobilisation. Force de frappe +1 DEG sur dé réussi. | sur soi · zone : 4 case(s) autour du lanceur, ennemis → Immobilisation · lanceur : +1 DMG_ONCE |  |

### Brakkar (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Piège de feu | 2 PE | Piège de feu sur 2 pouces : -1 PV et la condition brûlure. | une case · portée DIST · zone 2×2, ennemis · piège → -1 PV, Brûlure |  |
| Aura protectrice | Passif | Aucun coup critique ne peut être généré sur votre héros. | ✦ Passive automatique |  |
| Couverture émaillée | Passif | Vous ignorez l'armure de votre adversaire au corps à corps. | ✦ Passive automatique | Ignore l'armure au CàC. |
| Enfumage | 1 PE | Cible à distance : conditions aveuglement et immobilisation. | un ennemi · portée DIST → Aveuglement, Immobilisation |  |
| Regain | 4 PE | Cible à max 5 pouces : restaure +1 PV et enlève toutes les conditions actives. | un allié ou soi · 5 case(s) → +1 PV, retire toutes les conditions |  |

## Dévian

### Hönur (Tank, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Brise glaciale | Passif | Applique -4 MOUV à tous les ennemis à 1 pouce de vous lors de vos déplacements. | ✦ Passive automatique | Après son déplacement, les ennemis adjacents prennent -4 MOUV. 1 fois par tour. |
| Porte étendard | 3 PE | Alliés à max 3 pouces gagnent +1D ATT sur ce tour. | sur soi · zone : 3 case(s) autour du lanceur, alliés → +1 ATT |  |
| Chaud devant | 2 PE | Augmentez votre capacité de mouvement de +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| Hurlement barbare | 4 PE | Augmente vos dégâts de +2 DMG sur un dé réussi. | sur soi · lanceur : +2 DMG_ONCE |  |
| Donnant donnant | 5 PE | Ajoute les dés d'attaque de la cible à votre attaque. Inflige -2 PV et condition immobilisation. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible), -2 PV, Immobilisation | Attaque avec ATT + ATT de la cible, puis -2 PV et Immobilisation. |

### Virgil (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Balafre | 3 PE | Infligez-vous -2 PV pour gagner +3 DMG au CàC. Condition saignement pour l'ennemi. | sur soi · lanceur : -2 PV, prochaine attaque : +3 DMG, Saignement | Prochaine attaque : +3 DMG et Saignement. |
| Perse muraille | Passif | Ignorez un dé de défense lors d'une charge. | ✦ Passive automatique | Au CàC après s'être déplacé : un dé de défense adverse est ignoré. |
| Mutilation | 2 PE | Infligez-vous -1 PV pour gagner +2 DMG pour la prochaine attaque. | sur soi · lanceur : -1 PV, prochaine attaque : +2 DMG |  |
| Paix intérieure | 3 PE | Gagnez +1D ATT et +1 DMG on un dé réussi. Impose condition immobilisation. | sur soi · lanceur : +1 ATT, +1 DMG_ONCE, Immobilisation | L'immobilisation s'applique à Virgil. |
| Bond dévastateur | 4 PE | Bond vers cible (max 4 pouces) : inflige -2 PV et -4 MOUV dans un rayon de 2 pouces. | un ennemi · 4 case(s) · zone : 2 case(s) autour du lanceur, ennemis · charge à côté de la cible → -2 PV, -4 MOUV |  |

### Frigg (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Mauvais présage | 3 PE | Fait bouger un ennemi de 4 pouces et lui inflige la condition épuisement. | un ennemi · portée DIST · déplace la cible (4) → Epuisement |  |
| Purgatoire | 2 PE | Allié à portée : esquive de 2 pouces et enlève jusqu'à 2 conditions actives. | un allié ou soi · portée DIST · déplace la cible (2) → retire 2 condition(s) |  |
| Dormez! | 2 PE | Cible à distance : conditions immobilisation et épuisement. | un ennemi · portée DIST → Immobilisation, Epuisement |  |
| Chant envoutant | 3 PE | Contrôlez la cible et lui ordonner de se déplacer en suivant votre capacité maximale de MOUV. | un ennemi · portée DIST · déplace la cible (MOUV) | Vous déplacez la cible (jusqu'à votre MOUV). |

## Nécro

### Alfred (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Pas spectral | Passif | Alfred ne marche pas : il se téléporte sur une case libre à MOUV cases ou moins, par-dessus les obstacles et les héros. Il ignore l'engagement au corps à corps et les pièges. | ✦ Passive automatique | Se téléporte (jusqu'à MOUV cases, distance de déplacement) au lieu de marcher : ignore obstacles, héros, engagement et pièges. |
| Sprit errant | 2 PE | Alfred invoque 1 Sprit de feu ou d'air sur une case libre juste autour de lui (carré de 3 × 3 cases). Il explose aussitôt sur 1 case autour de lui : un Sprit de feu inflige -1 PV aux ennemis, un Sprit d'air rend +1 PV aux alliés. | une case libre · 1 case(s) | 1 Sprit (feu ou air) sur une case libre du carré 3×3 autour d'Alfred, sans ligne de vue ; explosion 3×3 : feu -1 PV aux ennemis, air +1 PV aux alliés. |
| Téléportation majeure | 3 PE | Alfred se téléporte sur n'importe quelle case libre du plateau. Il perd 1 PV et subit la condition immobilisation jusqu'à la fin du tour suivant. | une case libre · 99 case(s) · bond sur la case · lanceur : -1 PV, Immobilisation | N'importe quelle case libre ; -1 PV et Immobilisation jusqu'à la fin du tour de jeu suivant. |
| Marionnette | 3 PE | Les fils nécromantiques saisissent un ennemi à portée de DIST : Alfred le déplace de 3 cases où il veut. | un ennemi · portée DIST · déplace la cible (3) | Déplace la cible de 3 cases au choix (effet magique). |
| Pluie nécrotique | 4 PE | Alfred invoque 3 Sprits, un par un, sur des cases libres et différentes à 2 cases de lui au plus (carré de 5 × 5 cases), en choisissant pour chacun feu ou air. Une fois les trois posés, ils explosent ensemble sur 1 case autour d'eux : -1 PV aux ennemis par Sprit de feu, +1 PV aux alliés par Sprit d'air (les zones se cumulent). | une case libre · 2 case(s) | 3 Sprits sur 3 cases libres différentes du carré 5×5 autour d'Alfred ; ils explosent ensemble (3×3 chacun, les zones se cumulent). |

### Herni (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Grognement | Passif | Après avoir attaqué au corps à corps, Herni gagne +1D DEF jusqu'à la fin du tour de jeu. | ✦ Passive automatique | Après sa première attaque au CàC du tour : +1D DEF jusqu'à la fin du tour de jeu. |
| Croc de chaîne | 2 PE | Herni lance sa chaîne sur un ennemi en ligne de vue à 4 cases ou moins et le tire au contact : ils sont engagés au corps à corps. | un ennemi · 4 case(s) → attire au contact, {"engage":true} | Tire la cible au contact (ligne de vue, 4 cases) ; ils sont engagés. |
| Ventre spectral | 3 PE | Les tentacules de son ventre spectral attirent tous les ennemis à 2 cases ou moins d'1 case vers Herni et leur infligent -2 MOUV. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → {"pullBy":1}, -2 MOUV | Ennemis à 2 cases (distance de déplacement) : attirés d'1 case vers Herni, -2 MOUV. |
| Hachoir | 3 PE | Herni attaque au corps à corps avec +2D ATT et inflige +1 DMG par critique. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |
| Festin d'âmes | 4 PE | Herni attaque au corps à corps en ignorant l'armure. Si la cible est mise hors de combat, il récupère 4 PV. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |

### Slam (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Fracas | Passif | Quand Slam fait un critique au corps à corps, il inflige la condition immobilisation aux ennemis sur 3×3 cases autour de sa cible. | ✦ Passive automatique | Critique au CàC : Immobilisation aux ennemis sur 3×3 autour de la cible. |
| Ruée | 2 PE | Slam fond sur un ennemi à portée de MOUV, en ignorant l'engagement, et l'attaque au corps à corps. | un ennemi · portée = MOUV · charge à côté de la cible → attaque (ATT + ATT de la cible), {"engage":true} | Charge à portée de MOUV (ignore l'engagement), puis attaque au CàC. |
| Tourbillon rouillé | 3 PE | Slam fait tournoyer sa grande épée et attaque au corps à corps tous les ennemis à son contact. | sur soi · zone : allonge autour du lanceur, ennemis → attaque (ATT + ATT de la cible) |  |
| Exécution | 5 PE | Slam attaque au corps à corps avec +3D ATT ; ses dés font un critique sur 5+. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) | +3D ATT, critique sur 5+. |
