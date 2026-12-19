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
| Oeil du faucon | 2 PE | Vous augmentez votre capacité d'attaque à distance de +2 TIR. | sur soi · lanceur : +2 TIR | +2D de tir. |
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
| Nid de vipères | 4 PE | Inflige aux ennemis touchés -2 PV et la condition empoisonnement. | une case · portée DIST · zone 2×2, ennemis → -2 PV, Poison | Taille non précisée : zone 2×2 visée. |

### Blac (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Rature | Passif | Une fois par tour de jeu, Blac fait relancer le jet d'un ennemi qui l'affronte : son jet d'attaque quand il vise Blac, ou son jet de défense quand Blac l'attaque. Tous les dés sont relancés, le second résultat est gardé. | ✦ Passive automatique | Seulement pour Blac : jet d'attaque d'un ennemi qui le vise, ou jet de défense d'un ennemi qu'il attaque. Se déclenche sur le premier jet où au moins la moitié des dés réussissent. 1 fois par tour de jeu. |
| Biffure | 2 PE | Blac raye un ennemi à portée de DIST : -2D DEF jusqu'à la fin du tour de jeu. | un ennemi · portée DIST → -2 DEF |  |
| Papyrus volants | 3 PE | Une nuée de papyrus tranchants s'abat sur une zone de 3 × 3 cases à portée de DIST : -1 PV et -2 MOUV à chaque ennemi. | une case · portée DIST · zone 3×3, ennemis → -1 PV, -2 MOUV |  |
| Point final | 4 PE | Blac met un point final à un ennemi à portée de DIST qui n'a plus que 4 PV ou moins : la cible est mise KO sur le coup, quelle que soit son armure. Un ennemi à plus de 4 PV ne peut pas être visé. | un ennemi · portée DIST → {"ko":true} | Seulement sur un ennemi à 4 PV ou moins : il est mis KO, quelle que soit son armure. |

### Oka (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Plumage de l'oracle | Passif | Quand on tire sur Oka (tir ou attaque magique à distance), les critiques adverses sont annulés et il ignore les états que l'attaque lui infligerait. | ✦ Passive automatique | Attaques à distance seulement (tir, attaque magique) : critiques comptés comme touches simples, aucun état infligé par l'attaque. Les compétences ciblées ne sont pas concernées. |
| Coupe-papier | 2 PE | Oka attaque au corps à corps en ignorant l'armure. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |
| Vol silencieux | 3 PE | Oka se pose sur une case libre à 5 cases ou moins, par-dessus les obstacles et les héros, en ignorant l'engagement. | une case libre · 5 case(s) · sans ligne de vue · bond sur la case |  |
| Verdict gravé | 4 PE | Oka attaque au corps à corps avec +2D ATT ; ses dés font un critique sur 5+. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |

### Maboa (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Venin du boa | 2 PE | Au choix, sur tout le plateau et sans ligne de vue, choisissez 1 ou 2 héros et lancez un dé pour chacun. Antidote : sur 5+, l'allié récupère +1 PV. Morsure lente : sur 5+, l'ennemi subit la condition poison. |  — au choix : 1) Antidote ; 2) Morsure lente | Sur tout le plateau, sans ligne de vue. Un dé par héros choisi (2 au plus) : le 1er dé pour le 1er choisi, le 2e pour le 2e. |
| Constriction | 3 PE | Le boa s'enroule autour d'un ennemi au contact : -1 PV et la condition immobilisation. | un ennemi · allonge CàC → -1 PV, Immobilisation |  |
| Coup de boa | 2 PE | Le boa se détend et mord un ennemi à 2 cases ou moins : attaque au corps à corps ; si elle blesse, la cible subit la condition poison. | un ennemi · 2 case(s) → attaque (ATT + ATT de la cible) | Attaque au CàC à 2 cases, sans changer son allonge ; poison si elle blesse. |
| Envol du vautour | 2 PE | Maboa vole jusqu'à la fin de son activation et gagne +2 MOUV. | sur soi · lanceur : +2 MOUV, {"fly":true} | +2 MOUV ; il vole par-dessus héros et obstacles jusqu'à la fin de son activation. |
| Charognard | Passif | +1D ATT et +1D TIR contre un ennemi qui a perdu au moins la moitié de ses PV. | ✦ Passive automatique | +1D ATT et +1D TIR contre un ennemi à la moitié de ses PV ou moins. |

### Skara (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Pacte de sang | Passif | Chaque critique d'attaque d'un allié scarifié lui rend +1 PV, sans dépasser les PV perdus par sa scarification, jusqu'à la fin du tour de jeu. | ✦ Passive automatique | Chaque critique d'attaque d'un allié scarifié lui rend 1 PV, dans la limite des PV de sa scarification, jusqu'à la fin du tour de jeu. |
| Cicatrisation | 2 PE | Skara ou un allié à portée de DIST récupère +1 PV et perd la condition saignement. | un allié ou soi · portée DIST → +1 PV, {"cleanseCond":"Saignement"} |  |
| Parade de l'ara | 2 PE | Skara déploie sa coiffe : la condition aveuglement aux ennemis à 2 cases ou moins. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → Aveuglement |  |
| Scarification | 3 PE | Skara entaille un allié, n'importe où sur le plateau : il perd des PV et subit saignement, mais gagne des dés d'attaque jusqu'à la fin du tour de jeu. Au choix : -1 PV pour +1 dé ; -2 PV pour +1 à 3 dés ; -3 PV pour +2 à 4 dés. Une seule fois par allié et par tour de jeu ; l'allié garde toujours au moins 1 PV. |  — au choix : 1) -1 PV : +1D ; 2) -2 PV : +1 à 3 dés ; 3) -3 PV : +2 à 4 dés | Sur tout le plateau, sans ligne de vue. Dés pour l'ATT (Tank, Guerrier, Assassin), le TIR (Archer) ou le SORT (Mage) ; Chasseur et Soutien : chacune de leurs attaques. Une seule par allié et par tour de jeu ; l'allié doit garder au moins 1 PV. |
| Poupée d'encre | 3 PE | Skara pique une poupée à l'effigie d'un ennemi à portée de DIST : -1 PV et la condition saignement. | un ennemi · portée DIST → -1 PV, Saignement |  |

### Kuntur (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Rempart de plumes | Passif | Quand un ennemi attaque au corps à corps un allié situé à 3 cases ou moins de Kuntur, son joueur choisit s'il intercepte : Kuntur bondit sur la case de l'allié, l'envoie sur une case libre à 3 cases ou moins de là, et subit l'attaque à sa place. Une fois par tour. | ✦ Passive automatique | Attaque de base au corps à corps d'un ennemi sur un allié à 3 cases ou moins de lui (diagonales comprises) : la question est posée avant les dés. Refuser ne dépense pas le Rempart. Ni l'allié ni Kuntur ne subissent l'engagement en bougeant. |
| Grande envergure | 2 PE | Kuntur ouvre ses ailes sur l'une des quatre zones de 3 cases sur 2 qui l'entourent, jusqu'à sa prochaine activation ou son prochain déplacement. Les alliés de cette zone sont couverts : quand un tir ou une attaque magique vise l'un d'eux, lance 1D6 : sur 3+, Kuntur la subit à sa place, avec la moitié des dés (arrondie au supérieur). |  — au choix : 1) Zone 1 ; 2) Zone 2 ; 3) Zone 3 ; 4) Zone 4 | Les quatre zones se partagent le carré de 2 cases autour de lui. Tirs et attaques magiques (attaque de base ou compétence qui lance des dés) ; les dégâts directs d'une compétence ne sont pas détournés. Le jet se fait à chaque attaque. |
| Curée | 2 PE | Kuntur picore un ennemi au contact. Lance 3 dés : chaque 4 ou 5 lui rend 1 PV, chaque 6 lui rend 2 PV. | un ennemi · 1 case(s) | L'ennemi ne perd pas de PV. Jamais plus que ses PV de départ. |
| Sifflement du condor | 3 PE | Tous les ennemis à 4 cases ou moins de Kuntur, diagonales comprises, perdent 3 points d'armure jusqu'à la fin du tour de jeu. | sur soi · zone 9×9, ennemis → {"shredArmor":3} | L'armure retirée revient à la fin du tour de jeu. |

## Nalga

### Aata (Tank, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Souffre douleur | 4 PE | Vous sélectionnez un ennemi se trouvant à portée de CàC et vous lui infligez -2 PV et la condition immobilisation. | un ennemi · allonge CàC → -2 PV, Immobilisation |  |
| Regain victorieux | Passif | Passif d'armée des Nalga : tous les Nalga l'ont. Lorsque vous réalisez un coup critique, vous régénérez +1 PV (1 fois par tour). | ✦ Passive automatique | +1 PV quand vous faites un critique. 1 fois par tour. |
| Saccageur | 2 PE | Tremblement de terre sur 2 pouces qui blesse l'intégralité des héros à distance de -2 PV. | sur soi · zone : 2 case(s) autour du lanceur, tous (alliés compris) → -2 PV | « L'intégralité des héros » à 2 cases : alliés compris. |
| Hurlements anciens | 4 PE | Vous régénérez votre armure de +1 ARM et vous augmentez votre allonge de +1 pouce. | sur soi · lanceur : +1 ARM, +1 CAC |  |
| Tranchoir courroucé | Passif | Au CàC : 1) Attaque gratuite à 3D ATT, 2) -2 MOUV et -1PV, ou 3) Attaque à 5D ATT pour 2 PE. | ✦ À choisir au début de l'activation, pour son attaque au CàC du tour : 1) Attaque gratuite — Son attaque au CàC ne coûte pas de PE et se lance à 3 dés. ; 2) -2 MOUV et -1 PV — Si son attaque au CàC passe, la cible subit aussi -2 MOUV et -1 PV. ; 3) Attaque à 5D ATT pour 2 PE — Son attaque au CàC se lance à 5 dés et coûte 2 PE au lieu de 1. | À choisir au début de l'activation d'Aata, gratuitement : vaut pour son attaque au CàC de ce tour, pas une attaque en plus. |

### Hunapo (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Saut brutal | 3 PE | Bond de 3 pouces et inflige la condition saignement. | une case libre · 3 case(s) · sans ligne de vue · zone : 1 case(s) autour du lanceur, ennemis · bond sur la case → Saignement | Bond (ignore les obstacles) ; les ennemis adjacents à l'arrivée saignent. |
| Rage | 2 PE | Augmente le mouvement de +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| Regain victorieux | Passif | Passif d'armée des Nalga : tous les Nalga l'ont. Lorsque vous réalisez un coup critique, vous régénérez +1 PV (1 fois par tour). | ✦ Passive automatique |  |
| Bain de sang | 3 PE | Zone CàC: -2 PV, -2 MOUV et saignement. Vous devenez immobilisé avec -1D DEF. | sur soi · zone : allonge autour du lanceur, ennemis → -2 PV, -2 MOUV, Saignement · lanceur : Immobilisation, -1 DEF |  |

### Marama (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Tapi dans l'ombre | 2 PE | Vous devenez invisible et augmentez votre capacité de mouvement de +2 MOUV. | sur soi · lanceur : invisible, +2 MOUV | Invisible : ne peut pas être ciblée jusqu'à sa prochaine activation ou jusqu'à ce qu'elle attaque. |
| Regain victorieux | Passif | Passif d'armée des Nalga : tous les Nalga l'ont. Lorsque vous réalisez un coup critique, vous régénérez +1 PV (1 fois par tour). | ✦ Passive automatique |  |
| Poudre d'escampette | 2 PE | Vous quittez le corps à corps et prenez la fuite : 1D3 cases, sur la case libre de votre choix. | sur soi · fuite : 1D3 cases, téléportation sur une case libre au choix | Quitte le corps à corps, puis 1D3 : Marama se téléporte sur la case libre de votre choix, à ce nombre de cases ou moins (diagonales comprises). |
| Griffes acérées | 2 PE | Vous augmentez votre force de frappe de +2 DEG sur un dé réussi au CàC. | sur soi · lanceur : +2 DMG_ONCE (CàC) |  |
| Sombre vengence | Passif | Chaque fois qu'un ennemi vous blesse, il subit aussitôt une attaque à 2D ATT sans défense (1 fois par tour). | ✦ Passive automatique | Un ennemi qui la blesse subit aussitôt 2D ATT sans défense. 1 fois par tour. |
| Folie furieuse | 3 PE | Marama se jette sur un ennemi au contact : une attaque au corps à corps qui lance autant de dés que de PV qu'elle a perdus. Cette attaque ne fait aucun critique. | un ennemi · allonge CàC → attaque LOST_PVD | Autant de dés que de PV perdus (PV de départ moins PV actuels). Aucun critique : les 6 comptent comme des touches simples. |
| Pluie sanglante | 4 PE | Une attaque au corps à corps avec +2D ATT ; chaque critique inflige +2 DEG. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) | Attaque au corps à corps avec +2D ATT ; +2 dégâts sur chaque critique. |

### Kraama (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Regain victorieux | Passif | Passif d'armée des Nalga : tous les Nalga l'ont. Lorsque vous réalisez un coup critique, vous régénérez +1 PV (1 fois par tour). | ✦ Passive automatique |  |
| Pas de l'ombre | 2 PE | Vous vous téléportez sur une case libre à 3 cases au plus, même engagé au corps à corps. Vous pouvez surgir à côté d'un ennemi invisible : il redevient aussitôt visible. | une case libre · 3 case(s) · sans ligne de vue · bond sur la case | Téléportation : ignore les obstacles et quitte le corps à corps. Seul moment où Kraama perçoit l'invisible : les cases voisines d'un ennemi invisible à portée sont signalées, et cet ennemi redevient visible si elle s'y pose. |
| Bombe d'encre | 2 PE | Petite bombe lancée à 2 cases au plus : -1 PV et la condition aveuglement. | un ennemi · 2 case(s) → -1 PV, Aveuglement |  |
| Lacération | 2 PE | Au CàC : -1 PV et la condition saignement. | un ennemi · allonge CàC → -1 PV, Saignement |  |
| Danse des abysses | 4 PE | Zone de 4 × 4 cases : vous vous téléportez sur chaque ennemi de la zone et le frappez, l'un après l'autre (-2 PV chacun), puis revenez à votre point de départ. | une case · 3 case(s) · zone 4×4, ennemis → -2 PV | Zone de 4 × 4 visée à 3 cases au plus ; Kraama revient à son point de départ, il ne change donc pas de case. |

### Vanatü (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Carapace de récif | Passif | Chaque fois qu'un tir vous vise, lancez 1D6 : sur 5+, vous l'ignorez. | ✦ Passive automatique | 1D6 à chaque tir ou attaque magique subi : sur 5+, l'attaque est annulée. |
| Force des marées | Passif | Chaque fois que vous devriez subir une condition, lancez 1D6 : sur 4+, vous l'ignorez. | ✦ Passive automatique | 1D6 à chaque condition reçue : sur 4+, elle est ignorée. |
| Lame de fond | 2 PE | Vague à 2 cases autour de vous : -1 PV à chaque ennemi, repoussé d'1 case. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -1 PV, repousse de 1 |  |
| Pluie battante | 3 PE | Pluie à 2 cases autour de vous : -1 PV et -2 MOUV à chaque ennemi. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -1 PV, -2 MOUV |  |
| Donnant donnant | 4 PE | Vous frappez le sol, à 2 cases autour de vous : -2 PV à chaque ennemi. Chaque allié dans la zone récupère autant de PV que vous avez infligé de dégâts. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -2 PV | Chaque allié de la zone récupère le total des PV perdus par les ennemis. Vanatü ne se soigne pas lui-même. |

### Tavaké (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Sonar | 2 PE | Zone de 5 × 5 cases n'importe où sur le plateau, sans ligne de vue : les ennemis invisibles qui s'y trouvent redeviennent visibles. | une case · 99 case(s) · sans ligne de vue · zone 5×5, ennemis → {"reveal":true} | Zone de 5 × 5 n'importe où, sans ligne de vue : les ennemis invisibles redeviennent visibles. |
| Onde mentale | 3 PE | Zone de 2 × 2 cases à portée : -2 PV et -1D ATT durant ce tour de jeu. | une case · portée DIST · zone 2×2, ennemis → -2 PV, -1 ATT |  |
| Suggestion | 3 PE | Tavaké s'insinue dans l'esprit d'un ennemi à portée et le déplace de 2 cases où il veut. | un ennemi · portée DIST · déplace la cible (2) | Vous déplacez la cible de 2 cases. |
| Coup de melon | 3 PE | Attaque au corps à corps avec +1D ATT ; si elle blesse, la cible recule d'1 case et subit la condition aveuglement. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |
| Écholocation | Passif | Tavaké ne peut pas être aveuglé, et il voit (et peut viser) les ennemis invisibles à 3 cases ou moins. | ✦ Passive automatique | Jamais aveuglé ; il voit et vise les ennemis invisibles à 3 cases ou moins. |

### Toa (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Peau neuve | Passif | L'axolotl se régénère : au début de chaque tour de jeu, Toa récupère +1 PV. | ✦ Passive automatique | +1 PV au début de chaque tour de jeu. |
| Barrière de corail | 2 PE | Toa fait pousser jusqu'à 3 coraux d'un coup, sur des cases libres à 2 cases ou moins, où il veut. Un corail bloque le passage, pas la vue ; Toa et ses alliés le traversent (sans s'y arrêter), les ennemis non. Il reste 2 tours de jeu et est armé dès la fin de l'activation de Toa : il éclate dès qu'un ennemi est sur une case voisine, -1 PV à chaque ennemi voisin et +1 PV à chaque allié voisin. Il n'a que 1 PV : une attaque adverse réussie ou des dégâts de zone le brisent. 5 coraux en jeu au plus : au-delà, les plus anciens tombent. | une case libre · 2 case(s) · sans ligne de vue | Cases libres, pas forcément voisines. Obstacles bas : ils bloquent le passage, pas la vue, et Toa et ses alliés les traversent. 1 PV chacun : une attaque adverse réussie (un dé à 4+) ou des dégâts de zone le brisent, sans le faire éclater. Armé dès la fin de l'activation de Toa : il éclate dès qu'un ennemi est sur une case voisine (diagonales comprises), -1 PV aux ennemis voisins, +1 PV aux alliés voisins. Sinon il disparaît à la fin du tour N+1. |
| Remous | 2 PE | Un coup de conque : un ennemi à 3 cases ou moins est repoussé de 2 cases. | un ennemi · 3 case(s) → repousse de 2 |  |
| Chant de la conque | 3 PE | Toa souffle dans sa conque : chaque allié à 3 cases ou moins gagne +1D DEF jusqu'à la fin du tour de jeu et perd 1 état. | sur soi · zone : 3 case(s) autour du lanceur, alliés → +1 DEF, retire 1 condition(s) |  |
| Marée de corail | 4 PE | Tous les coraux de Toa en jeu éclatent sur-le-champ, où qu'ils soient : -2 PV à chaque ennemi voisin d'un corail, +1 PV à chaque allié voisin. | sur soi | Tous ses coraux en jeu éclatent, armés ou non : -2 PV aux ennemis voisins, +1 PV aux alliés voisins (par corail voisin). |

### Onu (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| À contre-courant | Passif | Aucun ennemi ne peut le repousser, l'attirer ni le déplacer. | ✦ Passive automatique |  |
| Bulle d'air | 2 PE | Pose une bulle d'air à 4 cases ou moins : elle couvre 3 × 3 cases. C'est un piège, sans PV, qui reste jusqu'à ce qu'il se referme. Deux bulles au plus : avec deux bulles en jeu, il choisit d'abord laquelle disparaît (ou les deux), sans éclater ni blesser. | une case · 4 case(s) · sans ligne de vue · zone 3×3, undefined | La bulle se pose sur n'importe quelle case, occupée ou non. Elle ne fait rien tant qu'un courant d'Onu n'y jette personne. Une bulle posée par activation. Avec deux bulles en jeu, on désigne d'abord celle qui disparaît, ou les deux. |
| Ressac | 2 PE | Désignez une de ses bulles : tous les ennemis à 4 cases ou moins de son centre avancent d'eux-mêmes de 3 cases vers elle (le plateau montre leur arrivée). Ceux qui finissent dedans perdent 1 PV et, sur 4+, sont immobilisés ; la bulle éclate. | une case · sans ligne de vue | On désigne une de ses bulles, où qu'elle soit. Chaque ennemi avance tout seul, case par case, vers le centre de la bulle (les plus proches d'abord) : on ne choisit pas sa case d'arrivée, le plateau la montre avant de lancer. Un obstacle ou un héros sur sa route l'arrête ; un inébranlable ne bouge pas ; un ennemi déjà dans la bulle est pris aussi. Un dé par ennemi pris. La bulle n'éclate que si elle a pris quelqu'un. |
| Marteau de corail | 3 PE | Attaque au corps à corps. Si elle blesse, la cible est repoussée de 2 cases. Repoussée dans une de ses bulles, elle la fait éclater : -1 PV et, sur 4+, immobilisée. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |
| Maelström | 4 PE | Toutes ses bulles aspirent en même temps : chaque ennemi à 3 cases ou moins d'une bulle est tiré de 2 cases vers elle, et pris comme avec le Ressac s'il finit dedans. Chaque allié dans une bulle regagne 1 PV. | sur soi | Les alliés (Onu compris) qui se tiennent dans une bulle regagnent 1 PV avant qu'elle n'aspire. |

## Nain

### Faria (Guerrier, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Riposte rageuse | Passif | Contre-attaque avec 2D ATT chaque ennemi rentrant dans votre zone de CàC. | ✦ Passive automatique | Un ennemi qui finit son déplacement dans votre allonge subit 2D ATT. 1 fois par tour. |
| Traquenard | 5 PE | Zone piégée de 3 pouces : -3 MOUV et la condition empoisonnement aux ennemis dans la zone à la pose, puis au premier ennemi qui y entre. | une case · portée DIST · zone 3×3, ennemis · piège → -3 MOUV, Poison | Piège 3×3 posé à portée : frappe les ennemis déjà dedans, puis le premier ennemi qui y entre. |
| Hébétement | 1 PE | Cible un ennemi à distance : condition épuisement. | un ennemi · portée DIST → Epuisement |  |
| Oracle de l'Ours | 3 PE | Déplacement sous camouflage : +2 MOUV et +1 DMG sur un dé réussi. | sur soi · lanceur : +2 MOUV, +1 DMG_ONCE |  |
| Salve ravageuse | 5 PE | Cible à distance : condition saignement. Génère +2D ATT et +2 DIST sur la prochaine attaque. | un ennemi · portée DIST → Saignement · lanceur : prochaine attaque : +2D ATT, +2 DIST |  |

### Baldur (Archer)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Tir frénétique | 2 PE | Balles explosives : +1 DMG sur un dé réussi à distance. | sur soi · lanceur : +1 DMG_ONCE (distance) |  |
| Visée ajustée | Passif | Permet de relancer 1D ATT manqué à distance. | ✦ Passive automatique | Relance automatique d'1 dé d'ATT raté à distance. |
| Brume | 1 PE | Cible un ennemi à la moitié de votre portée (arrondie au-dessus) : condition aveuglement. | un ennemi · DIST/2 case(s) → Aveuglement |  |
| Combustion | 3 PE | Augmente vos dégâts à distance de +1DMG sur chaque dé réussi. | sur soi · lanceur : +1 DMG_EACH (distance) |  |
| Pétarade | 3 PE | Rayon de 2 pouces : inflige -2 PV et la condition brûlure. | une case · portée DIST · zone 2×2, tous (alliés compris) → -2 PV, Brûlure | Zone 2×2 visée ; touche tout le monde (règle des AOE). |

### Thorak (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Allonge | 3 PE | Votre allonge passe à 3 cases jusqu'à la fin du tour de jeu. | sur soi · lanceur : +2 CAC, +1 CAC_MAX | Allonge de 3 cases jusqu'à la fin du tour de jeu. |
| Cri barbare | 2 PE | Ennemis en zone de CàC battent en retraite de 3 pouces. | sur soi · zone : allonge autour du lanceur, ennemis → repousse de 3 |  |
| Double tranchant | 1 PE | Cible au CàC : condition saignement. | un ennemi · allonge CàC → Saignement |  |
| Frisson | 3 PE | Amélioration de +1D ATT pour tous les alliés à portée. | sur soi · zone : 3 case(s) autour du lanceur, alliés → +1 ATT | Thorak n'a pas de DIST : « à portée » = 3 cases. |

### Frym (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Cœur de braise | Passif | Frym ignore la condition immobilisation. | ✦ Passive automatique | Seule l'immobilisation est ignorée ; les malus de MOUV s'appliquent. |
| Sang bouillant | Passif | À 7 PV ou moins, Frym attaque au corps à corps avec +2D ATT. | ✦ Passive automatique | +2D ATT au corps à corps tant qu'il a 7 PV ou moins. |
| Hache embrasée | 3 PE | La prochaine attaque de Frym critique sur 5+ et inflige la condition brûlure. | sur soi · lanceur : prochaine attaque : Brûlure | S'applique à la prochaine attaque. |
| Cornes du balrog | 3 PE | Frym charge un ennemi à 2 cases ou moins et l'attaque au corps à corps. Si l'attaque blesse la cible, elle est repoussée de 2 cases. | un ennemi · 2 case(s) · sans ligne de vue · charge à côté de la cible → attaque (ATT + ATT de la cible) | Charge jusqu'au contact, puis attaque ; la Rage dévorante s'applique. |
| Souffle du balrog | 4 PE | Les cornes crachent le feu sur une ligne de 4 cases : -3 PV et condition brûlure à chaque ennemi. | une case · 4 case(s) · ligne de 4 case(s), ennemis → -3 PV, Brûlure | Ligne de 4 cases dans la direction visée ; les alliés sont épargnés. |

### Merlo (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Vendange | Passif | Merlo recueille le sang pour en faire du vin : une fois par tour de jeu, quand son crochet fait saigner un ennemi, son équipe gagne 1 PE. | ✦ Passive automatique | +1 PE pour son équipe quand la Main-crochet réussit son jet, 1 fois par tour de jeu. |
| Tournée générale | 2 PE | Merlo sert son vin : les alliés à 1 case autour de lui gagnent +1D ATT jusqu'à la fin du tour de jeu, et leur prochaine attaque critique sur 5+. | sur soi · zone 3×3, alliés → +1 ATT, prochaine attaque :  | Alliés voisins, diagonales comprises ; pas Merlo. Leur prochaine attaque critique sur 5+. Utilisable après une course. |
| Vin renversé | 3 PE | Merlo verse son tonneau sur une ligne de 3 cases : l'équipe adverse perd 1 PE par ennemi touché. | une case · 3 case(s) · ligne de 3 case(s), ennemis → Epuisement | Ligne de 3 cases dans la direction visée : Épuisement (-1 PE) par ennemi touché. |
| Grand cru | 4 PE | Sur un ennemi qui saigne, à son contact : -3 PV, et Merlo récupère 3 PV. | un ennemi · allonge CàC → -3 PV · lanceur : +3 PV | La cible doit saigner. |
| Cadavre de bouteille | 2 PE | Merlo lance une bouteille de vin vide sur un ennemi à 3 cases au plus : -1 PV et la condition saignement. | un ennemi · 3 case(s) → -1 PV, Saignement | Ligne de vue requise. Le saignement vient de la bouteille, pas du crochet : pas de Vendange. |

### Bromm (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Sceau de pureté | 3 PE | Un sceau sur vous ou un allié à portée : +1 PV et une condition retirée. | un allié ou soi · portée DIST → +1 PV, retire 1 condition(s) |  |
| Sceau de protection | 2 PE | Un sceau sur vous ou un allié à portée : +1D DEF et +1 ARMURE jusqu'à la fin du tour de jeu. | un allié ou soi · portée DIST → +1 DEF, {"tempArm":1} |  |
| Marteau consacré | 2 PE | Attaque au corps à corps. Si elle blesse, l'allié le plus mal en point à 2 cases ou moins récupère +2 PV (à défaut, vous-même). | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) | Si l'attaque blesse, l'allié le plus mal en point à 2 cases ou moins récupère +2 PV (à défaut, Bromm s'il est blessé). |
| Sceau du châtiment | 3 PE | Sceau-piège sur une case à portée : le premier ennemi qui y entre subit -2 PV et la condition aveuglement. | une case · portée DIST · zone 1×1, ennemis · piège → -2 PV, Aveuglement | Sceau-piège sur une case : le premier ennemi qui y entre subit -2 PV et aveuglement. |
| Grand sceau sacré | 5 PE | Vous et tous les alliés à 2 cases ou moins récupérez +1 PV et gagnez +1D ATT et +1D DEF durant ce tour de jeu. | sur soi · zone : 2 case(s) autour du lanceur, alliés → +1 PV, +1 ATT, +1 DEF · lanceur : +1 PV, +1 ATT, +1 DEF |  |

### Korso (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Sabre et pistolet | Passif | Corsaire aux deux armes : s'il tire puis frappe au corps à corps pendant la même activation (ou l'inverse), la seconde attaque gagne +1D. | ✦ Passive automatique | Après un tir, sa première attaque au corps à corps de l'activation gagne +1D ; après une attaque au corps à corps, son premier tir. |
| Pied marin | Passif | Campé comme sur un pont en pleine tempête : il ne peut pas être repoussé ni déplacé par un ennemi. | ✦ Passive automatique |  |
| Pillage | Coût du butin | Il vole un butin : il choisit un ennemi à portée de tir, en vue, et une de ses compétences actives éveillées, puis la lance aussitôt comme la sienne, au même coût en PE. Le rang volé ne dépasse jamais le plus haut rang que Korso a lui-même éveillé. Une fois par activation. | un ennemi · portée DIST | Ne se volent pas : les passifs, les postures, et les compétences liées à un état propre à leur héros (double, Sprits, fosses, coraux, totems, faces, fuite, options au choix). |
| Supplice de la planche | 3 PE | À la pointe du sabre : un ennemi au contact perd -2 PV et recule de 2 cases. | un ennemi · allonge CàC → -2 PV, repousse de 2 |  |
| Abordage | 3 PE | Il bondit sur un ennemi à 3 cases ou moins et le frappe au corps à corps, avec +1D. | un ennemi · 3 case(s) · sans ligne de vue · charge à côté de la cible → attaque (ATT + ATT de la cible), engagés au CàC |  |
| Barre toute ! | 4 PE | Il fait tourner la barre : chaque ennemi à 2 cases ou moins perd -2 PV et est repoussé de 2 cases. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -2 PV, repousse de 2 |  |

### Brenna (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Fille de la forge | Passif | Élevée devant les fourneaux : elle ignore les conditions aveuglement et immobilisation. | ✦ Passive automatique | Ni aveuglement ni immobilisation ; les malus de MOUV s'appliquent. |
| Rosée | 2 PE | Des gouttelettes s'accrochent à vous ou à un allié à portée, jusqu'à la fin du tour de jeu : chaque critique qu'il réussit en attaquant lui rend +1 PV. Une seule Rosée à la fois. | un allié ou soi · portée DIST → {"rosee":true} | Jusqu'à la fin du tour de jeu : +1 PV par critique réussi en attaquant (corps à corps ou tir). Une seule Rosée par lanceuse : la précédente tombe. |
| Souffle de braise | 2 PE | Elle souffle le feu sur une ligne de 3 cases : -2 PV à chaque héros touché, alliés compris. Sur 3+, il subit la condition brûlure. | une case · 3 case(s) · ligne de 3 case(s), tous (alliés compris) → -2 PV, Brûlure | Ligne de 3 cases dans la direction visée ; les alliés sont touchés aussi. Un dé par héros touché. |
| Danse des enclumes | 3 PE | Marteaux et enclumes dansent autour d'elle : chaque allié à 2 cases ou moins regagne +1 ARMURE. | sur soi · zone : 2 case(s) autour du lanceur, alliés → +1 ARM | Alliés à 2 cases ou moins, sans dépasser leur armure de départ. Brenna n'a pas d'armure : elle n'y gagne rien. |
| Trempe | 4 PE | Le feu puis l'eau, sur un autre héros à portée. Ennemi : -2 PV, et -2 PV de plus s'il brûle (la brûlure s'éteint). Allié : +2 PV et ses conditions sont retirées. | portée DIST → {"trempe":{"dmg":2,"burning":2,"heal":2}} | Ennemi : -2 PV, et -2 de plus s'il brûle (la Brûlure est retirée). Allié : +2 PV et toutes ses conditions retirées. Pas sur elle-même. |

## Kawap

### Gramdah (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Vent violent | 2 PE | Vent tournoyant : vous gagner +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| À bout de souffle | 4 PE | Cible perd -3 MOUV et -1 PE. | un ennemi · portée DIST → -3 MOUV, -1 PE |  |
| Illumination | 2 PE | Cible à max 5 pouces : condition aveuglement. | un ennemi · 5 case(s) → Aveuglement |  |
| Purificateur | 3 PE | Enlève toutes les conditions actives d'un allié. Régénère +1 PV. | un allié · portée DIST → retire toutes les conditions · lanceur : +1 PV | Le +1 PV va au lanceur (cf. factions.json). |
| Colère des dieux | 5 PE | Explosion rayon 3 pouces : inflige -3 PV et la condition brûlure. | une case · portée DIST · zone 3×3, tous (alliés compris) → -3 PV, Brûlure |  |

### Kaliana (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Rayon brûlant | 2 PE | Aura de 2 pouces : -1 PV à chaque ennemi dans la zone. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -1 PV |  |
| Totem ancestral | Passif | Sort d'un combat automatiquement après l'attaque ennemie. Recul jusqu'à 4 pouces. | ✦ Passive automatique | Après une attaque au CàC subie : se désengage et recule automatiquement (≤ 4). 1 fois par tour. |
| Afflux de mana | Passif | Vos sorts de dégâts infligent +1 DMG à chaque ennemi touché. | ✦ Passive automatique | +1 DMG à chaque ennemi touché par ses sorts de dégâts. |
| Planté totémique | 3 PE | Kaliana plante un totem sur une case libre juste autour d'elle, du type de son choix. Ses alliés à 2 cases ou moins du totem (elle comprise) gagnent : feu +1 ATT, eau +1 SORT, foudre +1 dégât par critique, terre +1 DEF. Le totem bloque le passage mais pas la vue et reste en jeu ; en planter un nouveau retire l'ancien. | une case libre · 1 case(s) · sans ligne de vue — au choix : 1) Totem de feu ; 2) Totem d'eau ; 3) Totem de foudre ; 4) Totem de terre | Sur une case libre juste autour d'elle (diagonales comprises). Le totem bloque le passage, pas la vue ; il a 1 PV (une attaque ennemie qui touche l'abat), sinon il reste. Un totem par tour de jeu, jamais deux du même type en jeu. Bonus aux alliés (Kaliana comprise) à 2 cases ou moins, tant qu'ils y sont. |

### Bawal (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| insaisissable | Passif | Lancez 1D6 pour tenter d'annuler l'action de l'attaquant (5+). L'action est avortée et le coup en PE dépensé. | ✦ Passive automatique | 1D6 à chaque attaque subie (1 fois par tour) : sur 5+, l'attaque est annulée. |
| Chef de meute | 3 PE | Cri destabilisant qui pousse tous les ennemis de 2 pouces. | sur soi · zone : 3 case(s) autour du lanceur, ennemis → repousse de 2 | Rayon non précisé : ennemis à 3 cases ou moins. |
| Charge électrique | 1 PE | Augmente vos dégâts de +1 DMG sur un dé réussi. | sur soi · lanceur : +1 DMG_ONCE |  |
| Court-jus | 3 PE | Charge gratuite à max 5 pouces : inflige -1 PV et la condition épuisement. Ajoute +1D ATT. | un ennemi · 5 case(s) · sans ligne de vue · charge à côté de la cible → -1 PV, Epuisement · lanceur : prochaine attaque : +1D ATT | Charge : bondit à côté de la cible (≤ 5). |

### Krimah (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Bouclier vivant | Passif | Chaque fois qu'un allié dans la zone de 3 × 3 autour de vous est visé par une attaque (CàC, tir ou sort), lancez 1D6 : sur 5+, vous l'absorbez et elle est annulée. Ne bloque pas les conditions. | ✦ Passive automatique | Protège ses alliés adjacents (diagonales comprises), pas lui-même : l'attaque absorbée est annulée, dégâts des compétences compris. Un jet par attaque. |
| Brise-armure | 3 PE | Vous retirez toute l'armure d'un ennemi à 1 case autour de vous, jusqu'à la fin du tour de jeu : elle lui revient ensuite. | un ennemi · 1 case(s) · sans ligne de vue → {"breakArmor":true} |  |
| Posture guerrière | 2 PE | Krimah se campe sur ses appuis : +5 armure et il ignore les sorts ennemis sur 5+ (1D6), jusqu'à la fin du tour de jeu. | sur soi · lanceur : {"tempArm":5}, {"veil":true} | +5 armure (le maximum monte d'autant) et magie ennemie ignorée sur 5+, jusqu'à la fin du tour de jeu. |

### Séí (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Corps de sable | Passif | Vous vous déplacez en vous téléportant : ni les obstacles ni les héros ne vous gênent. | ✦ Passive automatique | Se téléporte (jusqu'à MOUV cases) au lieu de marcher : ignore obstacles, héros, engagement et pièges. |
| Dune | 1 PE | Vous dressez jusqu'à 2 dunes sur des cases libres à 3 cases au plus, chacune sur sa case. Une dune est bloquante mais ne coupe pas la vue, et reste toute la partie. Elle a 1 PV : une attaque qui la touche la détruit, et un héros imposant juste à côté peut la casser pour 1 PE (une fois par tour de jeu). Une Tempête de sable la fait exploser : -1 PV par dune à chaque ennemi pris dans la tempête. | une case libre · 3 case(s) · sans ligne de vue | Jusqu'à 2 dunes par lancer, chacune sur sa case. On ne peut ni la traverser à pied ni s'y poser ; bonds et téléportations passent par-dessus. Sans limite de durée. 1 PV : une attaque de base qui touche la détruit ; un héros imposant voisin peut aussi la casser (1 PE, une fois par tour de jeu). |
| Tempête de sable | 3 PE | Tempête sur 2 cases pleines autour de vous (carré de 5 × 5) : condition aveuglement à chaque ennemi pris dedans. Toutes vos dunes du plateau explosent et disparaissent : chaque ennemi de la tempête perd 1 PV par dune, où qu'elle soit. | sur soi · zone 5×5, ennemis → Aveuglement | Carré de 5 × 5 centré sur Séí. Chaque ennemi dedans perd 1 PV par dune de Séí sur le plateau ; toutes ses dunes disparaissent. |
| Ensevelissement | 4 PE | Vous abattez vos deux poings sur un ennemi à votre allonge : -3 PV et la condition immobilisation. | un ennemi · allonge CàC → -3 PV, Immobilisation |  |
| Bac à sable | 2 PE | Séí choisit une de ses dunes, où qu'elle soit, et la fait glisser sur une case libre à 4 cases ou moins de lui. Autant de fois que vous le voulez pendant son activation, 2 PE à chaque fois. | une case · sans ligne de vue | Choisissez une de ses dunes, où qu'elle soit, puis une case libre à 4 cases ou moins de Séí : la dune s'y déplace. Autant de fois que voulu pendant l'activation, 2 PE à chaque fois. |

### Nahuk (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Esprit du vent | 3 PE | Il devient invisible et, jusqu'à la fin de son activation, se téléporte au lieu de marcher (jusqu'à sa MOUV). Il ne peut pas réapparaître à 2 cases ou moins d'un ennemi. | sur soi · lanceur : invisible, {"windWalk":true} | Invisible ; jusqu'à la fin de son activation il se téléporte au lieu de marcher, jamais à 2 cases ou moins d'un ennemi. |
| Collet du vent | 3 PE | Piège sur une case à portée : le premier ennemi qui y entre est pris dans un tourbillon, -2 PV et la condition immobilisation. | une case · portée DIST · zone 1×1, ennemis · piège → -2 PV, Immobilisation |  |
| Lance des tempêtes | 3 PE | Il lance une lance portée par le vent : attaque à distance avec +2 DMG ; si elle blesse, la cible est repoussée de 2 cases. | un ennemi · portée DIST → attaque (ATT + ATT de la cible) |  |
| Bourrasque | 2 PE | Ligne de 3 cases : les ennemis touchés reculent d'1 case et subissent -2 MOUV. | une case · 3 case(s) · ligne de 3 case(s), ennemis → repousse de 1, -2 MOUV |  |
| Traqueur | Passif | Quand il attaque alors qu'il est invisible, cette attaque gagne +1D et +1 DMG. | ✦ Passive automatique | Attaque lancée en étant invisible : +1D et +1 DMG. |

### Komoh (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Cadence | Passif | Au début de chaque tour de jeu, la cadence de Komoh monte d'1 cran (elle part d'1 cran : 2 crans dès le premier tour) : son aura s'étend d'1 case autour de lui. Les alliés dans l'aura (lui compris) reçoivent alors +1 MOUV pour le tour ; à partir de 2 crans, aussi +1 armure pour le tour ; à partir de 3 crans, aussi +1 PV. Chaque attaque qui lui inflige un critique fait retomber la cadence d'1 cran. | ✦ Passive automatique | Aura en carré autour de lui (diagonales comprises). Bonus donnés au début du tour, aux alliés qui s'y trouvent alors. |
| Langue fourchue | Passif | Komoh flaire les ennemis invisibles dans son aura : il les voit, les montre à son équipe et peut les viser. | ✦ Passive automatique | Comme les Oreilles dressées de Kito, sur toute l'aura. |
| Battement de marche | 2 PE | Les alliés dans l'aura (lui compris) gagnent +2 MOUV jusqu'à la fin du tour de jeu. | sur soi · zone : CADENCE case(s) autour du lanceur, alliés → +2 MOUV · lanceur : +2 MOUV |  |
| Battement de guerre | 3 PE | Les alliés dans l'aura (lui compris) gagnent +1D ATT au corps à corps jusqu'à la fin du tour de jeu. | sur soi · zone : CADENCE case(s) autour du lanceur, alliés → +1 ATT (CàC) · lanceur : +1 ATT (CàC) |  |
| Roulement final | 5 PE | Il faut 3 crans de cadence. Un allié dans l'aura qui n'a pas encore joué ce tour pourra frapper deux fois au corps à corps pendant son activation. La cadence retombe de 2 crans. | un allié · CADENCE case(s) · sans ligne de vue → {"extraMelee":true} | L'allié doit encore avoir son activation à jouer ce tour. |

### Wakinya (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Nuage d'orage | Passif | Assis sur son nuage, il vole : il passe par-dessus les héros et tous les décors, et voit par-dessus tout. Son attaque magique n'a pas besoin de ligne de vue. | ✦ Passive automatique | Il traverse héros et décors, hauts comme bas, et finit sur une case libre ; il reste soumis à l'engagement. Avec la bannière, il marche comme tout le monde. |
| Brume | 2 PE | 1D6 : sur 3+, une brume couvre une zone de 2 × 2 cases à portée. Lui et ses alliés qui s'y trouvent deviennent invisibles. | une case · portée DIST · sans ligne de vue · zone 2×2, alliés | Sur 1 ou 2, la brume ne prend pas et les PE sont dépensés. L'invisibilité suit la règle habituelle : jusqu'à la prochaine activation de chacun, ou sa prochaine attaque. |
| Foudre | 3 PE | Vise une zone de 6 × 6 cases à portée : trois éclairs y tombent, chacun sur un carré de 2 × 2 cases. Tout héros pris sous un éclair, allié comme ennemi, perd 1 PV. Un seul dé par éclair : sur 4+, tous ceux qu'il a touchés sont aveuglés. | une case · portée DIST · sans ligne de vue · zone 6×6, tous (alliés compris) → -1 PV | Les trois éclairs tombent au hasard dans la zone, sans se recouvrir. Wakinya lui-même n'est pas touché. Un dé par éclair, lancé seulement s'il touche quelqu'un. |
| Grande brume | 4 PE | La même brume sur une zone de 4 × 4 cases, sans jet : lui et ses alliés qui s'y trouvent deviennent invisibles. | une case · portée DIST · sans ligne de vue · zone 4×4, alliés |  |

## Gnome

### Muryn (Archer, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Défense renforcée | Passif | Oblige l'ennemi à relancer un de ses dés réussis. | ✦ Passive automatique | L'attaquant relance automatiquement un de ses dés réussis. |
| Déluge | 4 PE | Augmente vos dégâts de +2 DMG sur un dé réussi et provoque la condition saignement. | sur soi · lanceur : prochaine attaque : +2 DMG, Saignement | S'applique à la prochaine attaque. |
| Assaut | 2 PE | Augmente capacité de mouvement de +1 MOUV et dégâts CàC de +1 DMG. | sur soi · lanceur : +1 MOUV, +1 DMG_ONCE (CàC) |  |
| Détermination sanglante | 4 PE | Augmente vos dégâts à distance de +2 DMG sur chaque dé réussi. | sur soi · lanceur : +2 DMG_EACH (distance) |  |
| Pluie explosive | 5 PE | Rayon de 3 pouces : inflige -2 PV et la condition brûlure. | une case · portée DIST · zone 3×3, tous (alliés compris) → -2 PV, Brûlure |  |

### Berim (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Grappin | 3 PE | Tire l'ennemi (max 3 pouces) au CàC et lui inflige -1 PV. | un ennemi · 3 case(s) → attire au contact, -1 PV |  |
| Rage au ventre | Passif | Sur coup critique, ajoute +1 DMG au dé. | ✦ Passive automatique | +1 DMG par critique. |
| Coup de tête | 2 PE | Coup dévastateur : -1 PV et la condition saignement. | un ennemi · allonge CàC → -1 PV, Saignement |  |
| Jeu de jambe | 3 PE | Augmenter votre capacité de défense de +1D DEF. | sur soi · lanceur : +1 DEF |  |
| Tremblements | 4 PE | Cible à max 3 pouces : inflige -2 PV, -2 MOUV et la condition immobilisation. Gagne 1D DEF. | un ennemi · 3 case(s) → -2 PV, -2 MOUV, Immobilisation · lanceur : +1 DEF |  |

### Duna (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Double lame | Passif | À chacune de ses attaques, relance jusqu'à deux dés ratés. | ✦ Passive automatique | Deux dés ratés relancés à chacune de ses attaques, de base ou par compétence. |
| Casse genoux | 3 PE | Charge un ennemi : inflige -1PV et -4 MOUV. | un ennemi · portée = MOUV · sans ligne de vue · charge à côté de la cible → -1 PV, -4 MOUV | Charge à portée de MOUV. |
| Droit dans les yeux | 1 PE | Cible immobilisée par le regard : condition immobilisation. | un ennemi · 3 case(s) → Immobilisation | Duna n'a pas de DIST : portée 3 avec ligne de vue. |
| Volte-face | 3 PE | Frappe devant et derrière elle, sur 2 cases de chaque côté : une attaque au CàC contre chaque ennemi de la ligne. Les alliés ne sont pas touchés. | une case · 2 case(s) · ligne de 2 case(s), ennemis → attaque (ATT + ATT de la cible) | Ligne droite qui la traverse : 2 cases devant, 2 cases derrière. Son allonge passe à 2 pour cette frappe ; Double lame relance à chaque attaque. |

### Brumin (Archer)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Inébranlable | Passif | Ignore tout effet ennemi qui le repousse, l'attire ou le déplace. | ✦ Passive automatique | Aucun ennemi ne peut le repousser, l'attirer ni le déplacer. |
| Salve rotative | 4 PE | Ligne de 4 cases : inflige -2 PV à chaque ennemi touché. | une case · 4 case(s) · ligne de 4 case(s), ennemis → -2 PV | Ligne de 4 cases dans la direction visée ; les alliés sont épargnés. |
| Poing mécanique | 2 PE | Cible au CàC : inflige -1 PV et la repousse de 2 cases. | un ennemi · allonge CàC → -1 PV, repousse de 2 |  |
| Ancrage | 2 PE | S'ancre au sol : +2D DEF jusqu'à la fin du tour et la condition immobilisation. | sur soi · lanceur : +2 DEF, Immobilisation |  |

### Groum (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Flaque gluante | 2 PE | Zone de 2 × 2 cases à 4 cases au plus : condition immobilisation, et empoisonnement sur 4+ (1D6). | une case · 4 case(s) · zone 2×2, ennemis → Immobilisation, Poison | Empoisonnement : 1D6 par ennemi touché, réussi sur 4+. |
| Drain mécanique | 2 PE | Un ennemi à 4 cases au plus perd 2 PV ; un allié à 4 cases au plus, Groum compris, les récupère. | un ennemi · 4 case(s) → -2 PV | Les PV drainés vont à un allié à 4 cases de Groum au plus, Groum compris. |
| Immunisé | Passif | Ignore la condition empoisonnement. | ✦ Passive automatique | Ne peut pas être empoisonné. |
| Bottes à ressort | 1 PE | Augmente la capacité de mouvement de +2 MOUV et quitte le corps à corps sans se désengager. | sur soi · lanceur : +2 MOUV, {"disengage":true} |  |
| Surpression | 3 PE | Ligne de 4 cases : inflige -1 PV et la condition empoisonnement à chaque ennemi. | une case · 4 case(s) · ligne de 4 case(s), ennemis → -1 PV, Poison |  |

### Fenka (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Fumigène à vapeur | 2 PE | Un fumigène sur une zone de 2 × 2 cases à portée. Jusqu'à la fin du tour de jeu, elle traverse les terrains bloquants de la zone et voit à travers. Les ennemis pris dans la fumée subissent la condition aveuglement. | une case · portée DIST · zone 2×2, ennemis → Aveuglement | Jusqu'à la fin du tour de jeu, Fenka traverse les obstacles de la zone (sans s'y arrêter) et voit à travers. |
| Lame à ressort | 3 PE | Le poignard se détend : attaque au corps à corps à 2 cases d'allonge (au lieu de 1), avec +1 DMG. | un ennemi · 2 case(s) → attaque (ATT + ATT de la cible) | Attaque au CàC à 2 cases, +1 DMG. |
| Visée mécanique | 2 PE | Attaque au corps à corps avec la moitié de ses dés d'ATT, arrondie au supérieur, mais ses dés font un critique sur 3+. | un ennemi · allonge CàC → attaque HALFD | Moitié de ses dés d'ATT (arrondie au-dessus), critique sur 3+. |
| Jet de vapeur | 2 PE | Un jet de vapeur brûlante au visage d'un ennemi à 2 cases ou moins : -1D DEF et -2 MOUV durant ce tour de jeu. | un ennemi · 2 case(s) → -1 DEF, -2 MOUV |  |
| Vol à la tire | Passif | Une fois par tour de jeu, quand elle blesse un ennemi au corps à corps, l'équipe adverse perd 1 PE et la sienne en gagne 1. | ✦ Passive automatique | 1 fois par tour de jeu, en blessant au CàC : vole 1 PE à l'équipe adverse. |
| Tapis dans l'ombre | Passif | Si elle a fait au moins un critique en attaquant un ennemi (corps à corps, Lame à ressort, Visée mécanique) durant un tour de jeu, elle se tapit dans l'ombre : +1D DEF pendant tout le tour de jeu suivant. | ✦ Passive automatique | Un critique sur un ennemi durant un tour de jeu : +1D DEF pendant tout le tour de jeu suivant. |

### Zefyn (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Nacelle | Passif | Porté par son ballon, il survole les décors bas et les héros en se déplaçant. Il doit finir sur une case libre, et reste soumis à l'engagement. | ✦ Passive automatique | Il traverse les décors bas et les héros sans s'y arrêter. Avec la bannière, il marche comme tout le monde. |
| Échange | 2 PE | Change de place avec un héros en vue à 3 cases ou moins, sans jet. Sur un ennemi, il en coûte 3 PE, et il arrive engagé avec vos alliés voisins de sa nouvelle case. Sans effet sur un ennemi que rien ne déplace, ni sur l'allié qui porte la bannière. | 3 case(s) | 2 PE sur un allié, 3 PE sur un ennemi. Les deux héros quittent leurs corps à corps ; un ennemi échangé est aussitôt engagé avec les alliés de Zefyn voisins de sa case d'arrivée. Inébranlable et Insensible au charme y résistent ; un héros immobilisé peut être échangé. Jamais avec l'allié qui porte la bannière, ni quand Zefyn la porte. |
| Caisse larguée | 2 PE | Largue une caisse sur une case libre à portée : elle bloque le passage, pas la vue, et reste tant qu'elle n'est pas brisée. Trois caisses au choix, une seule de chaque en jeu : +1 dé au corps à corps, +1 dé au tir ou +1 dégât si l'attaque passe, pour les alliés à 2 cases ou moins d'elle. Une caisse par tour de jeu. Brisée par l'adversaire, elle explose : -1 PV à tout héros sur les 8 cases autour d'elle. | une case libre · portée DIST — au choix : 1) Caisse d'assaut ; 2) Caisse de visée ; 3) Caisse de munitions | Une caisse par tour de jeu, une seule de chaque sorte en jeu. Obstacle bas à 1 PV : il bloque le passage, pas la vue, et reste tant qu'il n'est pas brisé (attaque ennemie au corps à corps, ou zone à dégâts directs). Bonus pour Zefyn et ses alliés à 2 cases ou moins de la caisse, diagonales comprises. Brisée par une attaque ou une zone (pas par Zefyn), elle explose : -1 PV à tout héros sur les 8 cases autour d'elle. Jamais sur une bannière au sol ni sur une orbe. |
| Siphon | 2 PE | Un ennemi à portée, jusqu'à la fin de sa prochaine activation : ses critiques d'attaque deviennent des touches normales, et chacun de ses critiques, d'attaque comme de défense, donne son XP à Zefyn au lieu de lui. | un ennemi · portée DIST → {"siphon":true} | Jusqu'à la fin de la prochaine activation de la cible. Un critique siphonné ne compte pour rien d'autre (Chant de la terre, Rage au ventre, Tapis dans l'ombre…). Sans effet si Zefyn est hors de combat. |
| Bombardement | 4 PE | Marque en secret une zone de 3 × 3 cases à 5 cases au plus : l'adversaire ne la voit pas. La bombe attend. À partir du tour de jeu suivant, Zefyn la largue quand il veut, gratuitement, pendant son activation : -3 PV et la condition brûlure à tout héros dans la zone, alliés compris. Une seule bombe à la fois ; elle est perdue si Zefyn est hors de combat. | une case · 5 case(s) · zone 3×3, tous (alliés compris) → -3 PV, Brûlure | La case visée est le centre de la zone de 3 × 3. Pas de jet de précision. La zone est secrète : seul le camp de Zefyn la voit. La bombe attend : pendant une de ses activations, à partir du tour de jeu suivant, Zefyn la largue gratuitement en recliquant sur la compétence. Une seule bombe à la fois ; elle le touche aussi s'il est dedans. |
| Détonateur | Passif | Gratuit, autant de fois qu'il le veut : il fait sauter une de ses caisses, où qu'elle soit, pour pouvoir la larguer ailleurs. Jamais une caisse posée pendant ce tour de jeu. | ✦ Passive automatique | Gratuit, sans limite de portée ni de nombre : il fait sauter une de ses caisses posée à un tour de jeu précédent (pas celle du tour en cours). La caisse disparaît sans blesser personne et sa sorte redevient disponible. |

### Ohma (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Batterie | Passif | Chaque fois qu'Ohma lance ses dés d'attaque, un 6 et un 1 obtenus sont copiés dans sa besace, sans rien retirer à son jet. La besace garde 5 dés au plus, d'un tour à l'autre, et commence la partie avec un 6. | ✦ Passive automatique | Un 6 et un 1 obtenus à ses jets d'attaque sont copiés dans sa besace (5 dés au plus). |
| Arc électrique | 2 PE | Ohma lance son attaque magique sur un ennemi à portée. S'il est blessé, l'éclair saute sur l'ennemi le plus proche à 2 cases de lui, avec 1 dé de moins, puis une fois encore : 3 ennemis au plus. | un ennemi · portée DIST → {"arc":{"jumps":2,"reach":2}} | Attaque magique qui saute sur 2 autres ennemis à 2 cases, un dé de moins à chaque saut, tant qu'elle blesse. |
| Décharge | 3 PE | Ohma dépense un 6 de sa besace sur un allié à portée (ou sur elle-même) : à son prochain jet d'attaque, son plus mauvais dé devient un 6. Vaut pour un tir, une attaque au corps à corps ou une attaque magique. | un allié ou soi · portée DIST → {"spend":6} |  |
| Court-circuit | 3 PE | Ohma dépense un 1 de sa besace sur un ennemi à portée : son prochain critique devient un 1. | un ennemi · portée DIST → {"spend":1} |  |
| Surtension | 4 PE | Ohma vide sa besace sur un ennemi à portée : chaque 6 lui retire 2 PV, chaque 1 lui retire 1D DEF jusqu'à la fin du tour. | un ennemi · portée DIST → {"surge":2} |  |
| Marchandage | 0 PE | Ohma marchande un dé de sa besace : un 6 contre +1 PE pour son équipe, ou un 1 contre +1 orbe. Gratuite, une fois par activation. | sur soi — au choix : 1) Un 6 contre 1 PE ; 2) Un 1 contre 1 orbe | Gratuite. Un 6 de la besace contre +1 PE pour l'équipe, ou un 1 contre +1 orbe. Une fois par activation. |

## Elfe

### Malfuri (Tank, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Don de mère nature | Passif | À la fin de chaque activation, vous régénérez de +1 PV. | ✦ Passive automatique | +1 PV à la fin de chacune de ses activations. |
| Métamorphose | 4 PE | Forme d'ours : vous régénérez +2 PV, gagnez +2D ATT et +1 DEG sur chaque dé réussi durant le tour. | sur soi · lanceur : +2 PV, +2 ATT, +1 DMG_EACH | Forme d'ours : +2 PV, puis jusqu'à la fin du tour +2D d'ATT et +1 DEG sur chaque dé réussi (toutes ses attaques). |
| Enraciner | 1 PE | Cible à distance de MOUV : condition immobilisation. | un ennemi · portée = MOUV → Immobilisation |  |
| Griffure infectée | 3 PE | Attaque au CàC : inflige -1 PV et la condition saignement. | un ennemi · allonge CàC → -1 PV, Saignement |  |
| Âme de l'ours | Passif | L'ours ne le quitte plus : Malfuri gagne +1D ATT en permanence, et ses attaques sont critiques sur 5+. | ✦ Passive automatique | Passif de rang III : à éveiller avec un point du palier de 6 XP. Ensuite permanent : +1D d'ATT, critique sur 5+ (cumulable avec les autres bonus de critique). |

### Nerdaël (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Eau de source | 2 PE | Enlève toutes les conditions actives à un allié à max 3 pouces et lui rend +1 PV. | un allié ou soi · 3 case(s) → retire toutes les conditions, +1 PV |  |
| Rapidité féline | 1 PE | Vous et votre cible augmentez votre capacité de déplacement de +2 MOUV. | un allié · portée DIST → +2 MOUV · lanceur : +2 MOUV |  |
| Aura naturelle | Passif | Alliés à distance augmentent leurs dégâts de +1 DMG sur un dé réussi. | ✦ Passive automatique | Les alliés dans sa portée DIST gagnent +1 DMG (une fois) par attaque. |
| Reflet lunaire | 3 PE | Augmente votre capacité de sortilège de +1D SORT. | sur soi · lanceur : +1 SORT | +1D pour le soin de ce tour (le soin reste permis après une course). |
| Sommeil réparateur | 3 PE | Restaure +1 PV à un allié mais lui impose la condition immobilisation. | un allié · portée DIST → +1 PV, Immobilisation |  |

### Galmir (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Flèche mortelle | 3 PE | Prochaine attaque à distance : +1 DEG une seule fois (sur un dé réussi, pas sur chacun) et condition empoisonnement. | sur soi · lanceur : prochaine attaque : +1 DMG, Poison |  |
| Paralysie | 4 PE | Poussière paralysante rayon 3 pouces : ennemis perdent 1 PE et reçoivent condition immobilisation. | une case · portée DIST · zone 3×3, ennemis → -1 PE, Immobilisation |  |
| Marcheur avisé | 2 PE | Augmentez votre capacité de mouvement de +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| Visée chirurgicale | 2 PE | Cible à distance : inflige -2 PV et la condition saignement. | un ennemi · portée DIST → -2 PV, Saignement |  |
| Tir multiple | 4 PE | Rayon 3 pouces : inflige -2 PV. Mouvement de retrait gratuit de 2 pouces. | une case · portée DIST · zone 3×3, tous (alliés compris) → -2 PV · lanceur : repli gratuit 2 | Après le tir, un déplacement gratuit de 2 cases est disponible. |

### Wyrn (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Force du double | Passif | Tant que son double est en jeu, Wyrn double ses dés d'ATT au corps à corps. | ✦ Passive automatique |  |
| Dédoublement | 2 PE | Un double de Wyrn apparaît sur une case libre voisine, puis vous choisissez lequel des deux est le vrai. Pendant votre tour, la pastille verte 🟢 marque le vrai Wyrn et la rouge 🔴 son double (l'adversaire ne les voit pas). Les deux corps se déplacent chacun de leur côté (cliquez sur l'un ou l'autre pour choisir celui qui bouge), mais Wyrn n'a qu'une attaque pour les deux. Un ennemi qui attaque le double ne fait aucun dégât ; le double pare avec 3 dés de DEF, et ne disparaît que s'il est touché. Si un ennemi touche le vrai Wyrn, le double disparaît aussi. Le vrai comme le double ramassent les orbes, mais tant que Wyrn est dédoublé, aucun des deux ne prend la bannière ni un portail. Un seul double à la fois. | une case libre · 1 case(s) · sans ligne de vue |  |
| Reflet sacrifié | 2 PE | Jusqu'à la fin du tour de jeu, la première attaque qui vise Wyrn frappe son double à sa place : le double disparaît, Wyrn ne subit rien. Il faut que le double soit en jeu. | sur soi | Jusqu'à la fin du tour de jeu : la première attaque ou compétence ennemie qui vise Wyrn frappe son double à sa place. Le double disparaît, Wyrn ne subit rien. |
| Spores trompeuses | 3 PE | Le double éclate : -2 PV et condition aveuglement à chaque ennemi à 1 case du double. Le double disparaît. | sur soi → -2 PV, Aveuglement |  |
| Essaim de papillons | 4 PE | Chaque ennemi au contact de Wyrn ou de son double subit une attaque au corps à corps de Wyrn. | sur soi |  |
| Volte-face | 2 PE | Wyrn et son double échangent leurs places, en ignorant l'engagement : le vrai prend la place du faux. | sur soi | Wyrn quitte ses corps à corps en changeant de case ; son double garde les siens. |

### Elowen (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Garde du loup | Passif | Une fois par tour de jeu, un ennemi qui termine son déplacement au contact d'Elowen est mordu par son loup : attaque à 2D ATT. | ✦ Passive automatique |  |
| Appel de la meute | 2 PE | Un allié à portée de DIST gagne +1D ATT jusqu'à la fin du tour de jeu. | un allié · portée DIST → +1 ATT |  |
| Œil du chasseur | 3 PE | Un allié à portée de DIST, ou Elowen elle-même, fait un critique sur 5+ quand il attaque ou quand il soigne, jusqu'à la fin du tour de jeu. | un allié ou soi · portée DIST → +1 CRIT |  |
| Lâcher le loup | 4 PE | Le loup bondit sur un ennemi à portée de DIST : -3 PV, puis 1D6 : sur 4+, condition immobilisation. | un ennemi · portée DIST → -3 PV, Immobilisation | Les 3 PV sont perdus à coup sûr ; l'immobilisation se joue sur 1D6 : 4 ou plus. |

### Vivécorce (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Lancer de tronc | Passif | Son tir : il lance un tronc arraché. Une fois par tour de jeu, son premier critique à distance rapporte 2 XP au lieu d'1. | ✦ Passive automatique | Premier critique à distance du tour de jeu : 2 XP au lieu d'1. |
| Piétinement | 3 PE | Il piétine tout autour de lui (1 case, diagonales comprises) : chaque ennemi touché subit -2 PV, et son équipe perd 1 PE. | sur soi · zone 3×3, ennemis → -2 PV, -1 PE | Ennemis voisins, diagonales comprises : -2 PV, et -1 PE à leur équipe par ennemi touché. |
| Racines | 3 PE | Des racines jaillissent sous un ennemi à portée : condition immobilisation et -1D DEF durant ce tour de jeu. | un ennemi · portée DIST → Immobilisation, -1 DEF |  |
| Étreinte des branches | 2 PE | Ses branches saisissent un ennemi à son allonge : -2 MOUV, et il ne peut pas se désengager de lui durant ce tour de jeu. | un ennemi · allonge CàC → -2 MOUV, engagés au CàC, {"hold":true} | La cible ne peut pas se désengager de Vivécorce jusqu'à la fin du tour de jeu. |
| Bois sec | Passif | Faiblesse. Quand il subit la condition brûlure, il perd 2 PV par tour de jeu au lieu d'1. | ✦ Passive automatique | Faiblesse : la brûlure lui coûte 2 PV par tour de jeu. |

### Elyth (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Esprit du renard | Passif | Elyth a deux faces, imposées par le tour de jeu : jour aux tours impairs, nuit aux tours pairs. De jour : +2 MOUV. De nuit : +2D DEF. Ses compétences de jour ne se lancent que de jour, celles de nuit que de nuit. Éveil jumelé : un seul point d'éveil éveille à la fois Bond du renard (jour) et Lianes étrangleuses (nuit). En contrepartie, ses paliers d'éveil sont à 4 et 7 XP au lieu de 3 et 6. | ✦ Passive automatique | Jour aux tours de jeu impairs (+2 MOUV), nuit aux tours pairs (+2D DEF). La face se règle au début du tour de jeu. Éveil jumelé : ses deux compétences de rang II s'éveillent ensemble, pour un seul point ; ses paliers d'éveil sont à 4 et 7 XP (Maîtrise toujours à 10). |
| Lames de belladone | Passif | Chaque attaque au corps à corps qui fait au moins un critique inflige la condition poison à sa cible. | ✦ Passive automatique | Au moins un dé critique sur une attaque au CàC (de base ou de compétence) : poison, même si l'attaque ne blesse pas. |
| Frappe éclair | 3 PE | De jour. Une attaque au corps à corps à 3 dés, critique sur 3+. | un ennemi · allonge CàC → attaque 3D | Toujours 3 dés, quels que soient ses dés d'ATT ; chaque 3 ou plus est un critique. |
| Bond du renard | 3 PE | De jour. Elyth bondit au contact d'un ennemi à 4 cases ou moins, sans se désengager, puis l'attaque au corps à corps. | un ennemi · 4 case(s) · sans ligne de vue · charge à côté de la cible → attaque (ATT + ATT de la cible), engagés au CàC | Bondit au contact (ignore l'engagement), puis attaque au CàC. Éveil jumelé : s'éveille avec Lianes étrangleuses, pour un seul point. |
| Pas de velours | 2 PE | De nuit. Elyth devient invisible : il ne peut plus être ciblé jusqu'à sa prochaine activation, ou jusqu'à ce qu'il attaque. Il peut ensuite se déplacer gratuitement de 4 cases au plus, dans la direction de son choix. | sur soi · lanceur : invisible, repli gratuit 4 | Invisible : ne peut pas être ciblé jusqu'à sa prochaine activation ou jusqu'à ce qu'il attaque. Puis 4 cases de déplacement gratuit, même engagé ou déjà déplacé. |
| Lianes étrangleuses | 3 PE | De nuit. Ses lianes frappent un ennemi à 2 cases ou moins : -2 PV, conditions poison et immobilisation. | un ennemi · 2 case(s) → -2 PV, Poison, Immobilisation | Éveil jumelé : s'éveille avec Bond du renard, pour un seul point. |
| Crépuscule | 4 PE | Elyth prend son autre face jusqu'à la fin du tour de jeu (bonus, apparence et compétences), et sa prochaine attaque au corps à corps de ce tour est gratuite. Vers le jour : cette attaque gagne +2D ATT. Vers la nuit : elle est critique sur 5+. À lancer avant d'attaquer. | sur soi · lanceur : {"dusk":true} | Change de face jusqu'à la fin du tour de jeu ; sa prochaine attaque de base au CàC de ce tour ne coûte pas de PE. La bascule arme sa prochaine attaque de ce tour : +2D ATT en passant au jour, critique sur 5+ en passant à la nuit. Impossible s'il a déjà attaqué pendant cette activation. |

### Lirièn (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Aura étincelante | Passif | Sa lumière ne la quitte jamais : elle ignore la condition aveuglement. Les alliés qui se tiennent sur une case voisine de la sienne, diagonales comprises, l'ignorent aussi tant qu'ils y restent. | ✦ Passive automatique | Elle n'est jamais aveuglée. Un allié à 1 case d'elle (diagonales comprises) ignore l'Aveuglement tant qu'il y reste : la condition demeure et reprend s'il s'éloigne. |
| Drain de lumière | 2 PE | Elle choisit un ennemi et un allié, chacun à 4 cases ou moins d'elle (elle-même compte), puis lance 3 dés : chaque 4+ retire 1 PV à l'ennemi et le rend à l'allié. | un ennemi · 4 case(s) | 3 dés, 1 PV drainé par 4+. Les PV vont à un allié à 4 cases de Lirièn au plus, Lirièn comprise. PV directs, sans armure. |
| Éclat d'aube | 2 PE | Un éclair blanc frappe les yeux d'un ennemi à portée : condition aveuglement. | un ennemi · portée DIST → Aveuglement |  |
| Prisme | 3 PE | Sa lumière se brise sur un ennemi à portée : elle lance autant de dés qu'il porte d'états, bonus et malus compris. Chaque 5+ lui retire 1 PV. | un ennemi · portée DIST | États comptés : chaque condition active, plus chaque bonus et chaque malus de caractéristique en cours (un par caractéristique et par sens). Sans état sur la cible, la compétence ne se lance pas. PV directs, sans armure. |
| Aube blanche | 4 PE | L'aube se lève autour d'elle, sur 2 cases : elle et ses alliés regagnent +2 PV et sont purifiés de toutes leurs conditions ; les ennemis subissent la condition aveuglement. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → Aveuglement | Lirièn et ses alliés à 2 cases : +2 PV et toutes leurs conditions retirées. Ennemis à 2 cases : Aveuglement. |

## Drakko

### Trakna (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Piège de feu | 3 PE | Piège sur 2 pouces : -1 PV et la condition brûlure aux ennemis dans la zone à la pose. Le piège reste ensuite : le premier ennemi qui y entre reçoit la brûlure. | une case · portée DIST · zone 2×2, ennemis · piège → -1 PV, Brûlure |  |
| Aura protectrice | Passif | Aucun coup critique ne peut être généré contre vous. | ✦ Passive automatique | Les critiques adverses comptent comme de simples touches. |
| Oeil du dragon | Passif | Ennemi à distance touché par un critique : vous gagnez +1 DEG sur un dé réussi. | ✦ Passive automatique | Après un critique à distance : +1 DMG à la prochaine attaque. 1 fois par tour. |
| Souffle aveuglant | 4 PE | Longueur 3 pouces : inflige -2 PV et condition aveuglement (ennemis et alliés). | une case · 3 case(s) · ligne de 3 case(s), tous (alliés compris) → -2 PV, Aveuglement | Ligne de 3 cases dans la direction visée, alliés compris. |
| Feu de joie | 5 PE | Vous inflige conditions brûlure et immobilisation. Alliés gagnent +3D ATT. | sur soi · zone : 99 case(s) autour du lanceur, alliés → +3 ATT · lanceur : Brûlure, Immobilisation |  |

### Jikh (Archer)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Enflammade | 1 PE | Cible à distance : condition brûlure. | un ennemi · portée DIST → Brûlure |  |
| Aura protectrice | Passif | Aucun coup critique ne peut être généré contre vous. | ✦ Passive automatique |  |
| Bombardement | 3 PE | Bombes sur 2 pouces : conditions brûlure et immobilisation, et -1 PV. | une case · portée DIST · zone 2×2, tous (alliés compris) → Brûlure, Immobilisation, -1 PV |  |
| Fuite | Passif | Possibilité de fuir de 3 pouces sur un résultat 1D6 >= 4+. | ✦ Passive automatique | Quand un ennemi arrive à 2 cases ou moins : 1D6, sur 4+ fuit automatiquement de 3 cases. 1 fois par tour. |
| Cri intimidant | 3 PE | Ennemis sur 4 pouces : condition immobilisation. Force de frappe +1 DEG sur dé réussi. | sur soi · zone : 4 case(s) autour du lanceur, ennemis → Immobilisation · lanceur : +1 DMG_ONCE |  |

### Brakkar (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Piège de feu | 2 PE | Piège de feu sur 2 pouces : -1 PV et la condition brûlure aux ennemis dans la zone à la pose. Le piège reste ensuite : le premier ennemi qui y entre reçoit la brûlure. | une case · portée DIST · zone 2×2, ennemis · piège → -1 PV, Brûlure |  |
| Aura protectrice | Passif | Aucun coup critique ne peut être généré sur votre héros. | ✦ Passive automatique |  |
| Couverture émaillée | Passif | Vous ignorez l'armure de votre adversaire au corps à corps. | ✦ Passive automatique | Ignore l'armure au CàC. |
| Enfumage | 2 PE | Tous les ennemis à 2 cases autour de vous : conditions aveuglement et immobilisation. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → Aveuglement, Immobilisation |  |
| Regain | 4 PE | Cible à max 5 pouces : restaure +1 PV et enlève toutes les conditions actives. | un allié ou soi · 5 case(s) → +1 PV, retire toutes les conditions |  |

### Kalha (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Aura protectrice | Passif | Aucun coup critique ne peut être généré contre elle. | ✦ Passive automatique |  |
| Crevasse de lave | 2 PE | Kalha frappe le sol de sa massue : des crevasses de lave s'ouvrent sur une ligne de 2 cases devant elle. -1 PV et condition brûlure à chaque ennemi. | une case · 2 case(s) · ligne de 2 case(s), ennemis → -1 PV, Brûlure |  |
| Coup de massue | 3 PE | Kalha attaque au corps à corps avec +1D ATT ; la cible blessée est repoussée de 2 cases. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |
| Éruption | 4 PE | La lave jaillit sur toutes les cases autour d'elle : -2 PV et condition brûlure à chaque ennemi, repoussé d'1 case. | sur soi · zone 3×3, ennemis → -2 PV, Brûlure, repousse de 1 |  |

### Flink (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Aura protectrice | Passif | Aucun coup critique ne peut être généré contre lui. | ✦ Passive automatique |  |
| Souffle de bannissement | 2 PE | Flink souffle sur une ligne de 3 cases : chaque ennemi subit -1D ATT et -1D DEF, et recule d'1 case. | une case · 3 case(s) · ligne de 3 case(s), ennemis → -1 ATT, -1 DEF, repousse de 1 |  |
| Tourbillon de colère | 3 PE | Un tourbillon noir et rouge sang s'abat sur une zone de 2 × 2 cases à 4 cases ou moins : -2 PV à tous les héros présents, amis comme ennemis, et -1 PE à chaque équipe touchée. | une case · 4 case(s) · zone 2×2, tous (alliés compris) → -2 PV |  |
| Lame ensorcelée | 4 PE | Flink attaque au corps à corps avec +2D ATT ; il récupère 1 PV par PV retiré. C'est sa dernière attaque de l'activation : il ne peut plus attaquer ensuite, ni de base ni avec une autre compétence. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |

### Mouza (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Aura protectrice | Passif | Aucun coup critique ne peut être généré contre lui. | ✦ Passive automatique |  |
| Étincelle | Passif | Ses dés d'attaque font un critique sur 5+, tout le temps. | ✦ Passive automatique | Critique sur 5+ (cumulable avec les autres bonus de critique). |
| Saut du pétard | 3 PE | Il bondit au contact d'un ennemi à 4 cases ou moins, en ignorant l'engagement, et l'attaque au corps à corps. | un ennemi · 4 case(s) · sans ligne de vue · charge à côté de la cible → attaque (ATT + ATT de la cible), engagés au CàC | Bondit au contact (ignore l'engagement), puis attaque au CàC. |
| Griffes de lanterne | 2 PE | Sa prochaine attaque au corps à corps inflige +2 DMG une fois, et la condition brûlure si elle blesse. | sur soi · lanceur : prochaine attaque : +2 DMG, Brûlure | S'applique à la prochaine attaque. |
| Nuage de poudre | 2 PE | Un pétard éclate en fumée rouge : il quitte le corps à corps, devient invisible et gagne +2 MOUV. | sur soi · lanceur : {"disengage":true}, invisible, +2 MOUV |  |

### Azrok (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Aura protectrice | Passif | Aucun coup critique ne peut être généré contre lui. | ✦ Passive automatique |  |
| Braise au bec | Passif | Un ennemi blessé par son tir à 2 cases ou moins reçoit la condition brûlure. | ✦ Passive automatique | Tir de base ou par compétence, dès qu'il fait perdre de l'armure ou des PV à 2 cases ou moins (diagonales comprises). |
| Recul | 1 PE | Il tire au sol et le recul le propulse sur une case libre à 2 cases ou moins, où il veut. Il quitte le corps à corps. | une case libre · 2 case(s) · sans ligne de vue · bond sur la case | Bond : ignore les obstacles et l'engagement. |
| Coup de crosse | 2 PE | Un ennemi sur l'une des 8 cases autour de lui est repoussé de 2 cases. Aucun dégât. | un ennemi · 1 case(s) · sans ligne de vue → repousse de 2 | Diagonales comprises. Sans effet sur un ennemi que rien ne déplace. |
| Double détente | 3 PE | Les deux canons, l'un après l'autre : deux attaques de tir, la première à 4 dés, la seconde à 3 dés, sur le même ennemi ou sur deux ennemis à portée. | un ennemi · portée DIST → attaque (ATT + ATT de la cible) | Deux jets séparés, chacun avec sa défense. Une seule cible choisie : elle reçoit les deux tirs. 4 puis 3 dés, quels que soient ses dés de tir. |
| Gueule de l'enfer | 4 PE | Décharge en éventail devant lui, 3 cases de large sur 2 de profondeur : -2 PV, la condition brûlure sur 3+ et un recul d'1 case pour tous les héros de la zone, amis comme ennemis. Lui-même recule d'1 case. | une case · 2 case(s) · ligne de 2 case(s), tous (alliés compris) → -2 PV, Brûlure | On vise une case droit devant lui pour donner la direction. Tous les héros de la zone sont repoussés d'1 case dans le sens du tir, alliés compris ; lui recule d'1 case dans l'autre sens. |

### Malkhor (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Aura protectrice | Passif | Aucun coup critique ne peut être généré contre lui. | ✦ Passive automatique |  |
| Compteurs ouverts | Passif | Les états qu'il maudit se cumulent sur la cible : chaque charge lui coûte 1 PV à la fin du tour. Retirer l'état (1 PE) retire toutes ses charges. | ✦ Passive automatique | Les états maudits s'empilent : 1 PV par charge à la fin du tour (core.js, addCondition). |
| Malédiction | 2 PE | Malkhor maudit un ennemi à portée et choisit poison ou saignement : la cible subit cet état (une charge de plus si elle le porte déjà). Jusqu'à la fin du tour, chaque critique qu'un Drakko lui inflige ajoute 1 charge de cet état, et chaque brûlure qu'on lui inflige s'empile aussi (3 charges au plus par état). |  — au choix : 1) Poison ; 2) Saignement |  |
| À la curée | 3 PE | Malkhor désigne un ennemi à portée, puis un allié qui peut le frapper : cet allié l'attaque aussitôt avec son attaque de base, même s'il a déjà été activé. | un ennemi · portée DIST | L'ennemi, puis l'allié qui le frappe aussitôt de son attaque de base (allyStrikeKind). |
| Triple malédiction | 4 PE | Malkhor maudit un ennemi à portée des trois états à la fois : brûlure, poison et saignement. Jusqu'à la fin du tour, chaque critique qu'un Drakko lui inflige ajoute 1 charge à chacun (2 au plus par état). | un ennemi · portée DIST → {"curse":["Brûlure","Poison","Saignement"],"cap":2} |  |

## Dévian

### Hönur (Tank, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Brise glaciale | Passif | Applique -4 MOUV à tous les ennemis à 1 pouce de vous lors de vos déplacements. | ✦ Passive automatique | Après son déplacement, les ennemis adjacents prennent -4 MOUV. 1 fois par tour. |
| Porte étendard | 3 PE | Hönur et ses alliés à max 3 pouces gagnent +1D ATT sur ce tour. Si au moins un allié en profite, Hönur gagne aussi +1 DMG sur chaque dé réussi. | sur soi · zone : 3 case(s) autour du lanceur, alliés → +1 ATT · lanceur : +1 ATT · lanceur, si un allié est dans la zone : +1 DMG_EACH |  |
| Chaud devant | 2 PE | Augmentez votre capacité de mouvement de +2 MOUV. | sur soi · lanceur : +2 MOUV |  |
| Hurlement barbare | 4 PE | Augmente vos dégâts de +2 DMG sur un dé réussi. | sur soi · lanceur : +2 DMG_ONCE |  |
| Donnant donnant | 5 PE | Ajoute les dés d'attaque de la cible à votre attaque. Inflige -2 PV et condition immobilisation. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible), -2 PV, Immobilisation | Attaque avec ATT + ATT de la cible, puis -2 PV et Immobilisation. |

### Virgil (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Balafre | 3 PE | Infligez-vous -2 PV pour gagner +3 DMG au CàC. Condition saignement pour l'ennemi. | sur soi · lanceur : -2 PV, prochaine attaque : +3 DMG, Saignement | Prochaine attaque : +3 DMG et Saignement. |
| Perse muraille | Passif | Ignorez deux dés de défense lors d'une charge. | ✦ Passive automatique | Au CàC après s'être déplacé : deux dés de défense adverses sont ignorés. |
| Mutilation | 2 PE | Infligez-vous -1 PV pour gagner +2 DMG pour la prochaine attaque. | sur soi · lanceur : -1 PV, prochaine attaque : +2 DMG |  |
| Paix intérieure | 3 PE | Gagnez +1D ATT et +1 DMG on un dé réussi. Impose condition immobilisation. | sur soi · lanceur : +1 ATT, +1 DMG_ONCE, Immobilisation | L'immobilisation s'applique à Virgil. |
| Bond dévastateur | 4 PE | Bond vers cible (max 4 pouces) : inflige -2 PV et -4 MOUV dans un rayon de 2 pouces. | un ennemi · 4 case(s) · sans ligne de vue · zone : 2 case(s) autour du lanceur, ennemis · charge à côté de la cible → -2 PV, -4 MOUV |  |

### Frigg (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Mauvais présage | 3 PE | Fait bouger un ennemi de 4 pouces et lui inflige la condition épuisement. | un ennemi · portée DIST · déplace la cible (4) → Epuisement |  |
| Purgatoire | 2 PE | Allié à portée : esquive de 2 pouces et enlève jusqu'à 2 conditions actives. | un allié ou soi · portée DIST · déplace la cible (2) → retire 2 condition(s) |  |
| Dormez! | 2 PE | Cible à distance : conditions immobilisation et épuisement. | un ennemi · portée DIST → Immobilisation, Epuisement |  |
| Chant envoutant | 3 PE | Contrôlez la cible et lui ordonner de se déplacer en suivant votre capacité maximale de MOUV. | un ennemi · portée DIST · déplace la cible (MOUV) | Vous déplacez la cible (jusqu'à votre MOUV). |

### Ulf (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Un-deux | Passif | Après avoir lancé une compétence sur un ennemi, la prochaine attaque au corps à corps d'Ulf pendant cette activation gagne +2D ATT. | ✦ Passive automatique |  |
| Poings glacés | 2 PE | Ulf lance ses poings de glace sur un ennemi à portée de DIST. 1D6 : sur 3+, condition immobilisation. | un ennemi · portée DIST → Immobilisation | 1D6 : sur 3+, la cible est immobilisée. |
| Uppercut givré | 3 PE | Ulf attaque au corps à corps avec +2D ATT ; la cible perd 2 MOUV et, si elle est blessée, est repoussée de 2 cases. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible), -2 MOUV |  |
| L'heure du gel | 4 PE | La montre d'Ulf s'arrête : zone de 3 × 3 cases à portée de DIST, -3 PV et condition immobilisation à chaque ennemi. | une case · portée DIST · zone 3×3, ennemis → -3 PV, Immobilisation |  |

### Stig (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Rage des dieux | Passif | Dès que Stig a perdu 5 PV ou plus, il est enragé : +2D ATT, et +2 DEG sur un critique, une fois par tour de jeu. | ✦ Passive automatique |  |
| Morsure du gel | 2 PE | Stig fige un ennemi à 3 cases ou moins : -1 PV et -3 MOUV. | un ennemi · 3 case(s) → -1 PV, -3 MOUV |  |
| Fauchaison | 3 PE | Un grand coup de faux : Stig attaque au corps à corps chaque ennemi à son allonge, chacun avec son jet. | sur soi · zone : allonge autour du lanceur, ennemis → attaque (ATT + ATT de la cible) |  |
| Mort blanche | 4 PE | Stig attaque au corps à corps avec +2D ATT en ignorant l'armure ; s'il met sa cible hors de combat, il récupère 3 PV. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |

### Ymir (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Muraille de stalagmites | 3 PE | Une stalagmite surgit sur chaque case libre autour de lui (les 8 cases à 1 case). Chacune a 1 PV, bloque le déplacement de tous les héros sauf lui, et ne bloque pas la vue. Elles fondent après 2 tours de jeu (celui de la pose et le suivant). Tant qu'une stalagmite est debout à son contact, un ennemi qui le vise au tir ou à la magie ne lance que la moitié de ses dés, arrondie au supérieur. | sur soi | Une stalagmite sur chaque case libre autour de lui (diagonales comprises) : 1 PV, bloque le passage (sauf pour Ymir), pas la vue ; elles fondent après 2 tours de jeu (celui de la pose et le suivant). Tant qu'il en reste une à son contact : tirs et magie qui le visent à la moitié de leurs dés, arrondie au supérieur (6 dés → 3, 7 dés → 4). |
| Chute de stalactites | 3 PE | Jusqu'à 2 ennemis à 2 cases ou moins de lui : des stalactites tombent sur eux, -2 PV et la condition immobilisation. | un ennemi · 2 case(s) · sans ligne de vue → -2 PV, Immobilisation | Jusqu'à 2 ennemis à 2 cases ou moins, sans ligne de vue. |
| Runes de givre | Passif | Chaque stalagmite encore debout à son contact (diagonales comprises) lui donne +1 ARMURE. | ✦ Passive automatique | +1 ARMURE par stalagmite encore debout à son contact. |
| Sang glacé | Passif | Chaque fois qu'un ennemi est immobilisé par ses stalactites, il récupère +2 PV. | ✦ Passive automatique | +2 PV par ennemi immobilisé par ses stalactites. |
| Poings de glace | 2 PE | Ses poings se couvrent de glace jusqu'à la fin du tour de jeu : chaque critique au corps à corps inflige +2 DMG. | sur soi · lanceur : +2 CRIT_DMG (CàC) | +2 DMG par critique au corps à corps, jusqu'à la fin du tour de jeu. |

### Grim (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Aveugle au présent | Passif | Il ne voit que le passé et l'avenir : il ignore les conditions aveuglement et immobilisation. | ✦ Passive automatique | Aveuglement et immobilisation ne prennent jamais sur lui. |
| Œil de Skuld | 2 PE | Son œil rouge lit l'avenir : il annonce le coup à venir sur un ennemi à portée. Jusqu'à la fin du tour de jeu, chaque attaque contre lui relance un dé raté. | un ennemi · portée DIST → {"foreseen":true} | Un dé raté relancé par attaque, de base ou par compétence, quel que soit l'attaquant. |
| Œil d'Urd | 2 PE | Son œil noir lit le passé : un héros à portée retourne sur la case où il se trouvait au début du tour de jeu, si elle est libre. Sur un ennemi, il en coûte 3 PE. Sans effet sur le porteur de la bannière, ni sur un ennemi que rien ne déplace. | portée DIST | 2 PE sur un allié, 3 PE sur un ennemi. La case du début du tour de jeu doit être libre ; le héros quitte son corps à corps. Inébranlable y résiste. |
| Déjà-vu | 3 PE | Un ennemi à portée revit la dernière attaque qui l'a touché pendant ce tour de jeu : il en subit de nouveau les dégâts, 3 au plus. | un ennemi · portée DIST | Compte la dernière attaque (jet de dés) qui lui a retiré de l'armure ou des PV pendant ce tour de jeu. Dégâts directs, sans jet. |
| Cercle des Nornes | 4 PE | Le cercle de runes grandit autour de lui, à 2 cases : chaque ennemi dedans perd 2 PV. Jusqu'à la fin du tour de jeu, lui et ses alliés dans le cercle gagnent +1D DEF et ignorent aveuglement et immobilisation. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -2 PV | Les alliés dans le cercle au moment du lancer gardent le bonus jusqu'à la fin du tour de jeu, même s'ils en sortent. |

### Snaer (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Patte de velours | Passif | Après une attaque au corps à corps où il fait au moins un critique : 1D6, sur 4+ il devient invisible ; puis il se désengage et se déplace gratuitement de sa MOUV. Une fois par tour de jeu. | ✦ Passive automatique | Attaque de base ou compétence, pendant son activation. Le déplacement gratuit vaut même engagé. Il ne devient pas invisible s'il porte la bannière ou s'il a été débusqué. |
| Crocs de givre | 2 PE | Attaque au corps à corps. La cible, prise par le gel, subit -2 MOUV. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible), -2 MOUV | Le malus tombe même si l'attaque est parée. |
| Lames au venin | 2 PE | Attaque au corps à corps. Si elle blesse, la cible est empoisonnée. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |
| Saut des cimes | 3 PE | Bondit sur une case libre à 4 cases ou moins, par-dessus les obstacles. Chaque ennemi au contact de son arrivée : 1D6, sur 4+ il est immobilisé, les pattes prises dans la glace. | une case libre · 4 case(s) · sans ligne de vue · zone : 1 case(s) autour du lanceur, ennemis · bond sur la case → Immobilisation | Bond (ignore les obstacles) ; un dé par ennemi au contact de sa case d'arrivée. |
| Tempête blanche | 4 PE | Une bourrasque de neige à 2 cases autour de lui : chaque ennemi perd 1 PV et est aveuglé ; Snaer devient invisible. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -1 PV, Aveuglement · lanceur : invisible |  |

## Nécro

### Alfred (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Pas spectral | Passif | Alfred ne marche pas : il se téléporte sur une case libre à MOUV cases ou moins, par-dessus les obstacles et les héros. Il ignore l'engagement au corps à corps et les pièges. | ✦ Passive automatique | Se téléporte (jusqu'à MOUV cases, distance de déplacement) au lieu de marcher : ignore obstacles, héros, engagement et pièges. |
| Sprit errant | 2 PE | Alfred invoque 1 Sprit de feu ou d'air sur une case libre juste autour de lui (carré de 3 × 3 cases). Il explose aussitôt sur 1 case autour de lui : un Sprit de feu inflige -1 PV aux ennemis, un Sprit d'air rend +1 PV aux alliés. | une case libre · 1 case(s) · sans ligne de vue | 1 Sprit (feu ou air) sur une case libre du carré 3×3 autour d'Alfred, sans ligne de vue ; explosion 3×3 : feu -1 PV aux ennemis, air +1 PV aux alliés. |
| Téléportation majeure | 3 PE | Alfred se téléporte sur n'importe quelle case libre du plateau. Il perd 1 PV et subit la condition immobilisation jusqu'à la fin du tour suivant. | une case libre · 99 case(s) · sans ligne de vue · bond sur la case · lanceur : -1 PV, Immobilisation | N'importe quelle case libre ; -1 PV et Immobilisation jusqu'à la fin du tour de jeu suivant. |
| Marionnette | 3 PE | Les fils nécromantiques saisissent un ennemi à portée de DIST : Alfred le déplace de 3 cases où il veut. | un ennemi · portée DIST · déplace la cible (3) | Déplace la cible de 3 cases au choix (effet magique). |
| Pluie nécrotique | 4 PE | Alfred invoque 3 Sprits, un par un, sur des cases libres et différentes à 2 cases de lui au plus (carré de 5 × 5 cases), en choisissant pour chacun feu ou air. Une fois les trois posés, ils explosent ensemble sur 1 case autour d'eux : -1 PV aux ennemis par Sprit de feu, +1 PV aux alliés par Sprit d'air (les zones se cumulent). | une case libre · 2 case(s) · sans ligne de vue | 3 Sprits sur 3 cases libres différentes du carré 5×5 autour d'Alfred ; ils explosent ensemble (3×3 chacun, les zones se cumulent). |

### Herni (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Grognement | Passif | Après avoir attaqué au corps à corps, Herni gagne +1D DEF jusqu'à la fin du tour de jeu. | ✦ Passive automatique | Après sa première attaque au CàC du tour : +1D DEF jusqu'à la fin du tour de jeu. |
| Croc de chaîne | 2 PE | Harponne un ennemi à 4 cases ou moins, à travers les obstacles, et le tire au contact (de face ou en diagonale). La cible subit saignement. | un ennemi · 4 case(s) · sans ligne de vue → attire au contact (diagonales comprises), engagés au CàC (même en diagonale), Saignement | Sans ligne de vue. La cible arrive sur la case libre la plus proche autour d'Herni ; les deux sont engagés. |
| Ventre spectral | 3 PE | Les tentacules de son ventre spectral attirent tous les ennemis à 2 cases ou moins d'1 case vers Herni et leur infligent -3 MOUV et -1 PV. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → {"pullBy":1}, -3 MOUV, -1 PV | Ennemis à 2 cases (distance de déplacement) : attirés d'1 case vers Herni, -3 MOUV et -1 PV. |
| Hachoir | 3 PE | La prochaine attaque au corps à corps d'Herni fait un critique sur 5+ et inflige +1 DMG par critique. | sur soi · lanceur : prochaine attaque : +1 DMG par critique | Bonus préparé pour sa prochaine attaque au CàC : critique sur 5+ et +1 DMG par critique. Ce n'est pas une attaque en plus. |
| Festin d'âmes | 4 PE | Herni attaque au corps à corps en ignorant l'armure. S'il obtient au moins un critique, il récupère 4 PV. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |

### Slam (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Fracas | Passif | Quand Slam fait un critique au corps à corps, il inflige la condition immobilisation aux ennemis sur 3×3 cases autour de sa cible. | ✦ Passive automatique | Critique au CàC : Immobilisation aux ennemis sur 3×3 autour de la cible. |
| Ruée | 2 PE | Slam fond sur un ennemi à portée de MOUV, en ignorant l'engagement, et l'attaque au corps à corps. | un ennemi · portée = MOUV · sans ligne de vue · charge à côté de la cible → attaque (ATT + ATT de la cible), engagés au CàC | Charge à portée de MOUV (ignore l'engagement), puis attaque au CàC. Une seule de ses trois attaques spéciales (Ruée, Tourbillon rouillé, Exécution) par activation ; son attaque au CàC reste possible. |
| Tourbillon rouillé | 5 PE | Slam fait tournoyer sa grande épée et attaque au corps à corps tous les ennemis à son contact. | sur soi · zone : allonge autour du lanceur, ennemis → attaque (ATT + ATT de la cible) | Une seule de ses trois attaques spéciales (Ruée, Tourbillon rouillé, Exécution) par activation ; son attaque au CàC reste possible. |
| Exécution | 5 PE | Slam attaque au corps à corps avec +3D ATT ; ses dés font un critique sur 5+. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) | +3D ATT, critique sur 5+. Une seule de ses trois attaques spéciales (Ruée, Tourbillon rouillé, Exécution) par activation ; son attaque au CàC reste possible. |

### Philipp (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Âme en paix | Passif | Philipp ignore tous les états. Au début de chacune de ses activations, il récupère 1 PV. | ✦ Passive automatique | Ignore toutes les conditions (pas les déplacements forcés ni les malus de dés). +1 PV au début de chacune de ses activations. |
| Dard spectral | 2 PE | Philipp lance un aiguillon sur un ennemi à portée de DIST : -1 PV. Sur 5+, la cible subit la condition immobilisation. | un ennemi · portée DIST → -1 PV, Immobilisation |  |
| Essaim d'aiguillons | 3 PE | Une nuée d'aiguillons s'abat sur une zone de 3 × 3 cases à portée de DIST : -2 PV à chaque ennemi. | une case · portée DIST · zone 3×3, ennemis → -2 PV |  |
| Clouage d'âme | 4 PE | Philipp cloue l'ombre d'un ennemi à portée de DIST : -2 PV et condition immobilisation (sans jet de dé). | un ennemi · portée DIST → -2 PV, Immobilisation |  |

### Oktav (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Lanterne du veilleur | Passif | Les alliés à 1 case autour d'Oktav ont +3 PV et ignorent la condition aveuglement tant qu'ils restent dans cette zone. En la quittant, ils reperdent ces 3 PV (sans descendre sous 1 PV). | ✦ Passive automatique | Alliés à 1 case (diagonales comprises), Oktav exclu : +3 PV au maximum et au compteur, Aveuglement ignoré. Les 3 PV repartent quand l'allié sort de la zone (jamais sous 1 PV). |
| Fosse | 2 PE | Creuse jusqu'à 3 fosses, où il veut à 2 cases ou moins. Une fosse bloque le passage, pas la vue ni le vol. 5 au plus : les plus anciennes se comblent. Oktav et ses alliés les traversent, pas les ennemis. +1 XP par lancer. | une case libre · 2 case(s) · sans ligne de vue | Cases libres, pas forcément voisines. Obstacles bas, indestructibles. |
| Coup de pelle | 3 PE | Oktav attaque au corps à corps avec +1D ATT. Si l'attaque blesse la cible, elle est repoussée de 2 cases. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |
| Mise en terre | 4 PE | Oktav précipite dans une fosse un ennemi à 3 cases ou moins et voisin d'une fosse : -4 PV et condition immobilisation. La fosse est comblée. | un ennemi · 3 case(s) · sans ligne de vue → -4 PV, Immobilisation | La cible doit être voisine d'une fosse (diagonales comprises) ; la fosse la plus proche d'elle est comblée. |

### Ernest (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Insensible au charme | Passif | Aucun effet ennemi ne peut le déplacer contre son gré : ni l'attirer, ni le repousser, ni le déplacer. Les autres effets de la compétence s'appliquent quand même. | ✦ Passive automatique | Aucun ennemi ne peut l'attirer, le repousser ni le déplacer. |
| Morsure putride | Passif | Quand il attaque, si au moins un de ses dés fait 5+ et que l'attaque blesse, la cible subit la condition poison. | ✦ Passive automatique | Un dé d'attaque à 5+ et l'attaque blesse : poison. |
| Galopade | 2 PE | Il quitte le corps à corps et gagne +3 MOUV. | sur soi · lanceur : {"disengage":true}, +3 MOUV |  |
| Galerie d'os | 3 PE | Il se faufile sous terre et ressort sur une case libre à 4 cases au plus, même engagé au corps à corps. | une case libre · 4 case(s) · sans ligne de vue · bond sur la case | Ressort sur une case libre à 4 cases au plus, même engagé. |
| Ronge-os | 3 PE | Attaque au corps à corps avec +1D ATT, qui ignore l'armure. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |

### Amanda (Chasseuse)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Ligne de mire | Passif | Tireuse d'élite : elle ne peut pas tirer sur un ennemi à 2 cases ou moins d'elle. Il lui faut reculer. | ✦ Passive automatique | Vaut pour son attaque à distance et ses compétences de tir (Souffle retenu, Veillée funèbre). Flamme témoin et Pluie de cire ne sont pas des tirs. |
| Sang-froid | Passif | Si aucun ennemi n'est à 3 cases ou moins d'elle quand elle tire, son tir fait un critique sur 5 ou 6. | ✦ Passive automatique | Distance comptée diagonales comprises, au moment du tir. |
| Mèche courte | 1 PE | Elle recule : elle se déplace de 2 cases, même engagée au corps à corps, sans subir d'attaque. | une case libre · 2 case(s) · sans ligne de vue · bond sur la case | Compte comme un déplacement pour Souffle retenu. |
| Flamme témoin | 2 PE | Elle cible un ennemi visible à portée : jusqu'à la fin du tour de jeu, elle et ses alliés l'attaquent avec +1D, et il ne peut pas se rendre invisible. | un ennemi · portée DIST → {"mark":true} |  |
| Pluie de cire | 3 PE | La cire pleut sur 3 zones de 2 × 2 cases, à 5 cases ou moins : chaque ennemi touché perd -1 PV et -2 MOUV jusqu'à la fin du prochain tour de jeu. Un ennemi sous plusieurs zones n'est touché qu'une fois. | une case · 5 case(s) · sans ligne de vue → -1 PV, -2 MOUV | De 1 à 3 zones : on choisit la case du coin de chaque zone, qui couvre 2 × 2 cases. Les zones peuvent se chevaucher. |
| Souffle retenu | 3 PE | Un tir posé, avec +2D. Elle ne peut le lancer que si elle ne s'est pas déplacée pendant cette activation. | un ennemi · portée DIST → attaque (ATT + ATT de la cible) | Ne se lance que si elle ne s'est pas déplacée (ni marche ni Mèche courte) pendant son activation. |
| Veillée funèbre | 4 PE | Le tir de la vampire : un tir à 3 dés, qui fait un critique sur 3+, et elle récupère 1 PV par critique. | un ennemi · portée DIST → attaque 3D | Toujours 3 dés, quels que soient ses dés de TIR ; critique sur 3+. |

### Félix (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Cortège | Passif | Ses invocations marchent avec lui : quand il se déplace, elles suivent, et il passe à travers elles. Il ne peut pas courir. Quand il attaque au corps à corps, ses revenants et sa goule à portée de la cible attaquent aussi. Chaque invocation a une attaque et un déplacement par tour de jeu, gratuits, pendant son activation. | ✦ Passive automatique | Revenants et goule restent à 2 cases ou moins de Félix : s'il s'éloigne, ils le rejoignent. On replace un revenant sur une case libre au contact de Félix, la goule à 2 cases ou moins ; le Charnier marche de 4 cases, sauf s'il est engagé. Les invocations ne rapportent ni XP ni point, ne se soignent pas et tombent toutes avec lui. |
| Levée des morts | 2 PE | Fait sortir de terre des revenants (1 PV, allonge 2, autant de dés d'attaque que de revenants en jeu) à 2 cases ou moins de lui, jusqu'à en avoir 3 en jeu. Ses revenants frappent ensemble : quand l'un attaque, tous ceux qui ont la cible à portée l'attaquent, et les autres perdent leur attaque du tour. Un revenant qui tombe éclate : sur 5+, Félix perd 1 PV. | sur soi | Les revenants sortent sur les cases libres les plus proches de lui. Ils peuvent attaquer et se replacer dès ce tour. |
| Renvoi | 1 PE | Toutes ses invocations disparaissent, sans rien blesser. | sur soi | Une fois par activation. |
| Goule | 3 PE | Invoque une goule (3 PV, 4 dés d'attaque) sur une case libre à 2 cases ou moins de lui. Une seule à la fois. | une case libre · 2 case(s) · sans ligne de vue |  |
| Charnier | 5 PE | Invoque le Charnier (8 PV, 5 dés d'attaque, 4 de mouvement) sur une case libre à 2 cases ou moins de lui : ses autres invocations éclatent sans dégâts. Il se déplace librement. À 1 case ou moins de Félix, il prend à sa place les dégâts des ennemis ; Félix subit quand même les états. | une case libre · 2 case(s) · sans ligne de vue |  |

## Hexapoda

### Akito (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Mandibules | Passif | Sur un coup critique lors de son attaque, la cible reçoit automatiquement saignement. | ✦ Passive automatique | Chaque critique de ses attaques fait saigner la cible, sans jet. |
| Rempart | 2 PE | Akito protège un allié jusqu'à la fin du tour. À chaque attaque qui le vise : sur 3+, c'est Akito qui la prend, et il gagne 1 XP et +1 armure (sans dépasser son maximum). | un allié · 99 case(s) · sans ligne de vue → {"rempart":true} | Jet de 1D6 à chaque attaque ennemie (pas les compétences), jusqu'à la fin du tour de jeu ; l'allié peut être n'importe où. |
| Étau | 3 PE | Akito attaque avec le double de ses dés d'attaque (6D ATT) durant ce tour. | sur soi · lanceur : x2 ATT | ATT doublée (6D) jusqu'à la fin du tour. |
| Yorikiri | 4 PE | Poussée de sumo : Akito repousse de 3 cases un ennemi au contact, qui perd 2 PV et subit immobilisation. | un ennemi · allonge CàC → repousse de 3, -2 PV, Immobilisation |  |

### Shinzu (Guerrière)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Pattes collantes | Passif | Quand un ennemi à son contact s'en éloigne, quel que soit le déplacement (mouvement, compétence, attaque qui déplace), son joueur choisit si Shinzu le suit : elle se replace alors gratuitement à son contact. Une fois par tour. | ✦ Passive automatique | Quand un ennemi à son contact s'éloigne (marche, poussée, compétence…), son joueur choisit si elle le suit : elle se pose gratuitement à son contact. 1 fois par tour. |
| Vol stationnaire | 2 PE | +2 MOUV, et Shinzu traverse héros et obstacles durant ce tour. | sur soi · lanceur : +2 MOUV, {"fly":true} | +2 MOUV ; elle vole par-dessus héros et obstacles jusqu'à la fin de son activation. |
| Toujours dans les pattes | 3 PE | Tous les ennemis à 2 cases ou moins d'elle subissent -3 MOUV et -1 PE. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -3 MOUV, -1 PE | Chaque ennemi à 2 cases ou moins : -3 MOUV, et son équipe perd 1 PE. |
| Sasumata | 4 PE | Shinzu cloue un ennemi au contact avec sa fourche : attaque à +1D ATT, et immobilisation si elle le blesse. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) |  |
| Coup d'aiguillon | 2 PE | Un ennemi à portée de corps à corps : -2 PV, et sa DIST est divisée par 2 (arrondi au supérieur) jusqu'à la fin de sa prochaine activation. | un ennemi · allonge CàC → -2 PV, HALF DIST | Ennemi à portée de CàC : -2 PV, et sa DIST tombe à la moitié arrondie au supérieur jusqu'à la fin de sa prochaine activation. |

### Jindo (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Pas feutré | Passif | Après une attaque, Jindo peut se déplacer de 2 cases gratuitement, sans subir de riposte (elle quitte le corps à corps sans PE). | ✦ Passive automatique | Après chacune de ses attaques, 2 cases de déplacement gratuit ; engagée, elle quitte le corps à corps sans PE ni riposte. |
| Moulinet | 2 PE | Ses deux katanas tournoient : +1D ATT durant ce tour. | sur soi · lanceur : +1 ATT |  |
| Embuscade | 3 PE | Jindo bondit au contact d'un ennemi à 4 cases ou moins et gagne +2 DMG sur un dé réussi de sa prochaine attaque au CàC du tour. | un ennemi · 4 case(s) · sans ligne de vue · charge à côté de la cible · lanceur : +2 DMG_ONCE (CàC) | Bond au contact d'un ennemi à 4 cases ou moins, puis +2 DMG sur sa prochaine attaque au CàC du tour. |
| Plein cœur | 5 PE | Un ennemi au contact à qui il reste 4 PV ou moins est mis KO automatiquement, quelle que soit son armure. | un ennemi · allonge CàC → {"ko":true} | Seulement sur un ennemi au contact à 4 PV ou moins : il est mis KO, quelle que soit son armure. |

### Wagu (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| En boule | Passif | Wagu se roule en boule : il ignore les malus de déplacement (MOUV). | ✦ Passive automatique | Les malus de MOUV ne le touchent pas (l'Immobilisation, si). |
| Précision chirurgicale | 1 PE | Sur un héros à 3 cases ou moins, sur 3+ au dé. Sur un ennemi : il perd 1D DEF. Sur un allié : il gagne 1D DEF. L'effet dure jusqu'à la fin de la partie ; une fois par partie et par héros. | 3 case(s) → {"surgical":true} | Un héros à 3 cases ou moins. Sur 3+ : -1D DEF à un ennemi, +1D DEF à un allié, jusqu'à la fin de la partie. Une fois réussie, plus jamais sur le même héros. |
| Fumigène | 3 PE | Aveuglement à un ennemi au contact, puis Wagu se déplace de 3 cases gratuitement, même engagé. | un ennemi · allonge CàC → Aveuglement · lanceur : repli gratuit 3 | Puis 3 cases de déplacement gratuit, même engagé (il quitte le corps à corps sans PE). |
| Nodachi | 4 PE | Son grand sabre balaie une ligne de 3 cases devant lui : une attaque contre chaque ennemi touché. | une case · 1 case(s) · ligne de 3 case(s), ennemis → attaque (ATT + ATT de la cible) | Ligne de 3 cases devant lui, dans la direction de la case visée : une attaque au CàC contre chaque ennemi. |
| Cornes du bœuf | 1 PE | Wagu baisse la tête et charge comme un bœuf : ses attaques sont des critiques sur 4+ durant ce tour. | sur soi · lanceur : +2 CRIT | Critiques sur 4+ jusqu'à la fin du tour. |

### Sono (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Poudre d'écailles | Passif | Quand un ennemi le blesse au corps à corps, 1D6 : sur 4+, cet ennemi reçoit aveuglement. | ✦ Passive automatique | Blessé au corps à corps : 1D6, sur 4+ l'attaquant est aveuglé. |
| Lanterne | 2 PE | +2 DIST et +1D SORT durant ce tour. | sur soi · lanceur : +2 DIST, +1 SORT |  |
| Poussière dorée | 3 PE | Un ennemi à portée : -1 PV, et la condition aveuglement sur 3+ (1D6). | un ennemi · portée DIST → -1 PV, Aveuglement | Le PV est perdu à coup sûr ; l'aveuglement se joue sur 1D6, réussi sur 3+. |
| Danse de la lune | 5 PE | Zone de 3 × 3 cases à portée : -3 PV et épuisement aux ennemis touchés. | une case · portée DIST · zone 3×3, ennemis → -3 PV, Epuisement |  |
| Pluie d'écailles | 2 PE | Zone de 2 × 2 cases à portée : -1 PV à tous les héros touchés, alliés comme ennemis. | une case · portée DIST · zone 2×2, tous (alliés compris) → -1 PV | Zone 2×2 visée ; touche alliés comme ennemis (pas Sono lui-même). |

### Hotaru (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Signal | 2 PE | Elle marque un ennemi à portée jusqu'à la fin du tour de jeu : il ne peut plus être invisible, et ses alliés gagnent +1D ATT contre lui. | un ennemi · portée DIST → {"mark":true} | Jusqu'à la fin du tour de jeu : plus d'invisibilité, et +1D ATT pour ses alliés contre lui. |
| Faux signal | 3 PE | Un leurre lumineux attire un ennemi à 3 cases ou moins de 3 cases vers elle. | un ennemi · 3 case(s) → {"pullBy":3} |  |
| Éclair | 3 PE | Un flash éclate autour d'elle : les ennemis à 4 cases ou moins subissent la condition aveuglement. | sur soi · zone : 4 case(s) autour du lanceur, ennemis → Aveuglement |  |
| Synchronie | 2 PE | Hotaru synchronise l'essaim : si au moins un allié est à portée, ses alliés à portée et elle-même gagnent +1D ATT (tir compris), +1D SORT et +1D DEF jusqu'à la fin du tour de jeu. Avec deux alliés à portée, chacun gagne en plus +1 DMG sur un dé réussi à chaque attaque. | sur soi · zone : DIST case(s) autour du lanceur, alliés → +1 ATT, +1 SORT, +1 DEF · lanceur, si un allié est dans la zone : +1 ATT, +1 SORT, +1 DEF | Au moins un allié à portée : ses alliés à portée et Hotaru gagnent +1D en ATT (tir compris), SORT et DEF jusqu'à la fin du tour de jeu. Deux alliés : en plus, +1 DMG sur un dé réussi à chaque attaque. |
| Toxines | Passif | Un ennemi qui la blesse au corps à corps subit la condition poison. | ✦ Passive automatique | Un ennemi qui la blesse au corps à corps est empoisonné. |
| Feu des lucioles | 4 PE | Les lucioles s'abattent sur un ennemi à portée : il perd 1 PV par état différent qu'il porte (conditions, bonus et malus de caractéristiques ; un état cumulé ne compte qu'une fois ; ni l'engagement, ni les auras passives de groupe). Dégâts directs, sans armure. Hotaru récupère +2 PV. | un ennemi · portée DIST | Dégâts directs, sans armure : 1 PV par état différent de la cible (chaque condition, plus chaque bonus et chaque malus de caractéristique, un par caractéristique et par sens). Un état cumulé (deux saignements, une malédiction à plusieurs charges) ne compte qu'une fois. Ne comptent pas : l'engagement et les autres états d'information, ni les auras passives de groupe (étoiles, Cadence, totems, saison, cycle de l'oiseau). Hotaru récupère +2 PV. |

### Kumado (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Aragoto | Passif | Le jeu héroïque du kabuki, tout en force : s'il ne s'est pas déplacé pendant son activation, son attaque à distance gagne +1D TIR. | ✦ Passive automatique | Sans déplacement (ni marche ni Trappe de scène) pendant son activation : +1D à ses attaques à distance. |
| Éventail de scène | 2 PE | Il se couvre de son éventail de danse : +1D DEF jusqu'à la fin du tour de jeu. | sur soi · lanceur : +1 DEF |  |
| Trappe de scène | 2 PE | Sortie par la trappe : il disparaît et reparaît sur une case libre à 3 cases ou moins, même engagé au corps à corps. | une case libre · 3 case(s) · sans ligne de vue · bond sur la case | Téléportation : ignore les obstacles et quitte le corps à corps. |
| Mie | 3 PE | La pose figée de l'acteur : un ennemi à portée reste saisi et subit épuisement. | un ennemi · portée DIST → Epuisement |  |
| Jet corrosif | 3 PE | Une attaque à distance au jet chimique. Si elle fait au moins un critique, la cible subit poison et brûlure. | un ennemi · portée DIST → attaque (ATT + ATT de la cible) |  |
| Nuage de punaise | 4 PE | Il vide ses réservoirs : sur une ligne de 4 cases, chaque ennemi perd -2 PV et subit brûlure. | une case · 4 case(s) · ligne de 4 case(s), ennemis → -2 PV, Brûlure |  |

### Mitsuki (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Vol de la reine | Passif | Elle vole : elle passe par-dessus les héros et les obstacles, et le miel ne la ralentit pas. | ✦ Passive automatique | Elle traverse héros et décors et finit sur une case libre ; elle reste soumise à l'engagement. Avec la bannière, elle marche comme tout le monde. |
| Gelée royale | Passif | Si elle commence son activation sur une case de miel, elle regagne 1 armure (sans dépasser son maximum). | ✦ Passive automatique | Une de ses nappes de miel, au début de son activation. |
| Miel | 2 PE | Couvre de miel une zone de 2 × 2 cases à portée, jusqu'à la fin du tour de jeu suivant. Tout ennemi qui y entre ou y commence son activation subit -2 MOUV. Deux nappes au plus : la plus ancienne disparaît. | une case · portée DIST · sans ligne de vue · zone 2×2, undefined | Le miel ne gêne ni le passage ni la vue. Un ennemi n'est englué qu'une fois à la fois : le malus dure jusqu'à la fin de sa prochaine activation. Un héros qui vole ou se téléporte n'est pris que s'il se pose dedans. |
| Reflet | 2 PE | Braque son miroir de bronze sur un ennemi à portée, en ligne de vue. 1D6 : sur 3+, il est aveuglé. | un ennemi · portée DIST → Aveuglement |  |
| Alvéole | 3 PE | Scelle dans la cire un ennemi à portée. 1D6 : sur 4+, il est immobilisé ; sur 2+ s'il se trouve dans le miel. | un ennemi · portée DIST → Immobilisation | Un seul dé. Dans le miel de Mitsuki ou d'une autre reine de son camp, il suffit d'un 2. |
| Soleil levant | 4 PE | Elle lève le miroir au-dessus de sa couronne : chaque ennemi à 3 cases ou moins, en ligne de vue, est aveuglé et perd 1 PV. | sur soi · zone : 3 case(s) autour du lanceur, ennemis → Aveuglement, -1 PV | Le décor coupe la lumière ; les héros, non. |

## Zamba

### Bogo (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Pique-bœufs | Passif | Ses oiseaux veillent sur lui : au début de chacune de ses activations, ils lui retirent un état. | ✦ Passive automatique | Le plus ancien de ses états part au début de son activation. |
| Peau de bête | Passif | Derrière son bouclier : chaque allié à son contact défend avec +1D DEF. | ✦ Passive automatique | Alliés à 1 case de lui, diagonales comprises ; lui-même n'en profite pas. |
| Défi | 2 PE | Il défie un ennemi à 4 cases ou moins : jusqu'à la fin du tour de jeu, au corps à corps, cet ennemi ne peut plus attaquer que Bogo. | un ennemi · 4 case(s) → {"defi":true} | Attaque de base au corps à corps et compétences de corps à corps ; les tirs et les sorts restent libres. |
| Coup de tête | 3 PE | Un coup de cornes : un ennemi au contact perd -1 PV, recule d'1 case et subit immobilisation. | un ennemi · allonge CàC → -1 PV, repousse de 1, Immobilisation | « Étourdi » : traduit par l'état Immobilisation. |
| Troupeau | 4 PE | Il charge en ligne droite sur 4 cases : tout héros sur son passage, allié comme ennemi, perd -2 PV. Il s'arrête sur la dernière case libre. | une case · 4 case(s) · ligne de 4 case(s), tous (alliés compris) → -2 PV | La ligne s'arrête au premier décor. Les héros ne sont pas déplacés. |

### Kifaru (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Cuir tanné | 0 PE | Gratuit, 1 fois par tour. Il durcit sa peau : lance 1D6, sur 5+ il gagne +1 armure pour toute la partie (6 au plus). | sur soi · lanceur : {"tan":{"need":5,"max":6}} | Une fois par activation. L'armure gagnée et son maximum restent jusqu'à la fin de la partie ; à 6 d'armure, la compétence ne se lance plus. |
| Gauche-droite | Passif | Deux poings américains : à chaque attaque au corps à corps, il relance un dé raté. | ✦ Passive automatique | Un dé raté relancé à chaque attaque au corps à corps, de base ou par compétence. |
| Coup de corne | 2 PE | Une attaque au corps à corps qui ignore l'armure. Seulement contre un ennemi qui a encore de l'armure. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) | Seulement contre un ennemi qui a encore de l'armure. |
| Charge | 3 PE | Il fonce en ligne droite sur un ennemi à 5 cases ou moins et le frappe au corps à corps : +1 dégât par tranche de 2 cases parcourues. | un ennemi · 5 case(s) · charge à côté de la cible → attaque (ATT + ATT de la cible) | La cible doit être en ligne droite (rang, colonne ou diagonale), en vue. Le bonus s'ajoute si l'attaque passe. |
| Séisme | 4 PE | Il frappe le sol des deux poings : tout héros à 2 cases ou moins de lui, allié comme ennemi, perd -2 PV et -2 MOUV. | sur soi · zone : 2 case(s) autour du lanceur, tous (alliés compris) → -2 PV, -2 MOUV | À 2 cases ou moins de lui, alliés compris. |

### Takouba (Guerrière)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Charognarde | Passif | +1D contre un ennemi à la moitié de ses PV ou moins. | ✦ Passive automatique | +1D ATT contre un ennemi à la moitié de ses PV ou moins. |
| Ricanement | Passif | Si elle fait 2 critiques ou plus sur un même ennemi pendant son activation, son équipe gagne 1 orbe. 1 fois par tour. | ✦ Passive automatique | Critiques de ses attaques de base et de ses compétences, sur un même ennemi, pendant une même activation. |
| Duel | 2 PE | Elle provoque un ennemi à 4 cases ou moins : jusqu'à la fin du tour de jeu, elle a +1D contre lui. | un ennemi · 4 case(s) → {"duel":true} | Vaut pour toutes leurs attaques. Un nouveau duel remplace le précédent. |
| Vent de sable | 3 PE | Elle fait tourner sa robe : chaque ennemi à son contact subit aveuglement. | sur soi · zone : allonge autour du lanceur, ennemis → Aveuglement |  |
| Estocade | 3 PE | Une attaque au corps à corps avec +2D. Si elle fait un critique, elle rejoue un déplacement. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) | Sur un critique : un déplacement gratuit de sa MOUV, même engagée. |

### Dzata (Chasseuse)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Proie | Passif | Le premier ennemi qu'elle blesse dans la partie devient sa proie : +1D contre lui. | ✦ Passive automatique | Une seule proie pour toute la partie, même si elle tombe. |
| Hautes herbes | 2 PE | Elle se couche dans les herbes et devient invisible. | sur soi · lanceur : invisible |  |
| Bond | 2 PE | Elle saute sur une case libre à 3 cases ou moins, par-dessus héros et obstacles. Chaque ennemi adjacent à son arrivée perd 1 PV, puis 1D6 : sur 4+, condition saignement. | une case libre · 3 case(s) · sans ligne de vue · zone : 1 case(s) autour du lanceur, ennemis · bond sur la case → -1 PV, Saignement | Bond (ignore les obstacles) ; chaque ennemi adjacent à l'arrivée perd 1 PV, puis 1D6 : sur 4+, il saigne. |
| Sagaie | 3 PE | Elle lance sa lance : une attaque à distance sur un ennemi à 8 cases ou moins, avec ses dés d'ATT. Elle ne peut pas la relancer au tour suivant. | un ennemi · 8 case(s) → attaque ATTD | Une attaque à distance, lancée avec ses dés d'ATT. Elle ne peut pas la relancer au tour de jeu suivant. |
| Mise à mort | 5 PE | Contre sa proie seulement : une attaque au corps à corps où chaque dé réussi est un critique. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) | Critique sur 4, 5 et 6. |

### Kito (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Oreilles dressées | Passif | Il repère les ennemis invisibles à 2 cases ou moins. | ✦ Passive automatique | Il peut viser et attaquer un ennemi invisible à 2 cases ou moins. |
| Moulinet | 2 PE | Il fait tourner sa lance : une attaque au corps à corps contre chaque ennemi à son contact. | sur soi · zone : allonge autour du lanceur, ennemis → attaque (ATT + ATT de la cible) | Un jet d'attaque par ennemi. |
| Voltige | 2 PE | Il saute par-dessus un ennemi au contact, retombe de l'autre côté et le frappe dans le dos avec +1D. | un ennemi · 1 case(s) → attaque (ATT + ATT de la cible) | La case de l'autre côté de la cible doit être libre. |
| Lance tournoyante | 2 PE | La lance part en ligne sur 3 cases et revient : chaque ennemi touché perd -1 PV et subit saignement. | une case · 3 case(s) · ligne de 3 case(s), ennemis → -1 PV, Saignement |  |
| Cyclone | 4 PE | Il traverse une ligne de 3 cases en tourbillonnant : une attaque au corps à corps contre chaque ennemi croisé. Il s'arrête sur la dernière case libre. | une case · 3 case(s) · ligne de 3 case(s), ennemis → attaque (ATT + ATT de la cible) | Un jet d'attaque par ennemi sur la ligne, qui s'arrête au premier décor. |

### Bok (Archer)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Tir en course | Passif | Après avoir tiré, il peut finir son déplacement : les cases de MOUV qu'il lui reste. | ✦ Passive automatique | Après son attaque à distance de base, s'il a déjà marché : un second déplacement des cases de MOUV qu'il lui reste. |
| Cornes | Passif | Un ennemi dont l'attaque au corps à corps ne lui fait aucun dégât perd -1 PV. | ✦ Passive automatique | Attaque au corps à corps entièrement parée ou ratée. |
| Flèche barbelée | 2 PE | Un tir à la pointe barbelée : si la cible est blessée, elle subit saignement. | un ennemi · portée DIST → attaque (ATT + ATT de la cible) |  |
| Ruade | 2 PE | Un coup de sabots : un ennemi au contact recule de 2 cases. | un ennemi · allonge CàC → repousse de 2 |  |
| Volée | 4 PE | Trois flèches : de 1 à 3 ennemis différents à portée perdent chacun -1 PV. | un ennemi · portée DIST → -1 PV |  |

### Drill (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Osselets | Passif | À chaque sort payant, il jette ses osselets (1D6) : sur 6 le sort est gratuit, sur 1 il coûte 1 PE de plus. | ✦ Passive automatique | Le dé est lancé au moment de payer. Sur 1, il paie 1 PE de plus si son équipe l'a. |
| Rassemblement | 2 PE | Il hurle et s'agite : un allié à 6 cases ou moins, même hors de vue, vient se placer sur une case libre autour de lui, au choix. | un allié · 6 case(s) · sans ligne de vue · déplace la cible (caster) | L'une des 8 cases autour de Drill. |
| Grimace | 2 PE | Une grimace qui déconcentre : un ennemi à portée a -1D à sa prochaine attaque. | un ennemi · portée DIST → prochaine attaque : +-1D ATT | Sa prochaine attaque, quelle qu'elle soit. |
| Mauvais œil | 3 PE | Un ennemi à portée perd -2 PV et compte comme déjà attaqué pour le Tambour de guerre. | un ennemi · portée DIST → -2 PV, {"drum":true} |  |
| Transe | 5 PE | Il entre en transe : lui et chaque allié à 3 cases ou moins gagnent +1D ATT et +1D TIR jusqu'à la fin du tour de jeu. | sur soi · zone : 3 case(s) autour du lanceur, alliés → +1 ATT, +1 TIR · lanceur : +1 ATT, +1 TIR |  |

### Sobek (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Point d'eau | 2 PE | Creuse une mare de 2 × 2 cases à 3 cases ou moins. Tant qu'il s'y tient, aucun état ne peut lui être infligé. Une seule mare à la fois : la nouvelle remplace l'ancienne. | une case · 3 case(s) · sans ligne de vue · zone 2×2, undefined | Une seule mare à la fois, qui reste jusqu'à ce qu'il en creuse une autre. Elle ne gêne ni le passage ni la vue. Sur une de ses cases, Sobek ne reçoit aucun nouvel état ; ceux qu'il subit déjà restent. |
| Eaux troubles | 2 PE | Il s'enfonce sous la surface et devient invisible. | sur soi · lanceur : invisible |  |
| Embûche | 2 PE | Seulement s'il a commencé le tour de jeu invisible. Il bondit sur un ennemi à 3 cases ou moins et l'attaque à 3 dés : critique sur 4, 5 et 6, chaque critique vaut 2 dégâts, et un critique au moins fait saigner la cible. | un ennemi · 3 case(s) · charge à côté de la cible → attaque 3D | Il doit avoir été invisible au début du tour de jeu et l'être resté jusqu'à son activation. Il bondit par-dessus les obstacles et retombe au contact de la cible. 3 dés, quels que soient ses bonus d'ATT. |
| Roulade de la mort | 3 PE | Au contact : il saisit l'ennemi, roule avec lui et le rejette dans son dos, sur la case opposée. -2 PV. | un ennemi · allonge CàC → {"toss":true}, -2 PV | La case opposée à la cible, de l'autre côté de Sobek, doit être libre. Inébranlable et Insensible au charme y résistent : la cible ne bouge pas mais perd ses 2 PV. |

## Kosmo

### Vega (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Carte du ciel | Passif | Elle peut avoir deux étoiles en jeu et les poser dans le même tour. | ✦ Passive automatique | Deux étoiles en jeu, posées au besoin dans le même tour ; ses étoiles se relient à 6 cases. |
| Étoile de la Lyre | 1 PE | Choisissez une case libre à 3 cases ou moins de Vega : son étoile s'y pose. Elle se relie par un trait à toutes les étoiles de l'équipe et agrandit la zone du ciel étoilé, montrée sur le plateau avant de valider. Vega en a deux en jeu : la troisième remplace la plus ancienne. Un ennemi qui termine son déplacement dessus l'éteint. | une case libre · 3 case(s) · sans ligne de vue |  |
| Compas | 2 PE | Déplace une étoile. Choisissez une case libre à portée : l'étoile alliée la plus proche de cette case vient s'y poser, si elle est dans le carré de 7 × 7 centré sur la case. Les traits et la zone du ciel étoilé suivent. | une case libre · portée DIST · sans ligne de vue | L'étoile alliée la plus proche de la case choisie vient s'y poser, si elle est dans le carré de 7 × 7 centré sur cette case. |
| Trait de lumière | 3 PE | Choisissez un trait entre deux étoiles alliées, à portée : il devient un mur jusqu'à la fin du tour de jeu. Les ennemis ne peuvent ni le traverser ni s'y arrêter ; il ne bloque pas la vue. | une case · portée DIST · sans ligne de vue | Le mur tient jusqu'à la fin du tour de jeu : les ennemis ne le traversent pas et ne s'y posent pas. |
| Constellation | 4 PE | Jusqu'à la fin du tour de jeu suivant, toutes les étoiles alliées rayonnent. Dans le carré de 3 × 3 centré sur une étoile : un allié gagne +1D en attaque et en défense, un ennemi a -1D en défense. | sur soi |  |

### Altaïr (Archer)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Œil d'aigle | Passif | Sur une étoile ou sur un trait, il tire à +2 de portée. | ✦ Passive automatique | +2 de portée tant qu'il se tient sur une étoile ou un trait de son équipe. |
| Étoile de l'Aigle | 1 PE | Choisissez une case libre à 3 cases ou moins de Altaïr : son étoile s'y pose. Elle se relie par un trait à toutes les étoiles de l'équipe et agrandit la zone du ciel étoilé, montrée sur le plateau avant de valider. Il n'en a qu'une en jeu : la nouvelle remplace l'ancienne. Un ennemi qui termine son déplacement dessus l'éteint. | une case libre · 3 case(s) · sans ligne de vue |  |
| Flèche filante | 2 PE | Un tir sans ligne de vue : la flèche passe au-dessus des obstacles et des héros. | un ennemi · portée DIST · sans ligne de vue → attaque (ATT + ATT de la cible) |  |
| Ricochet | 4 PE | Sans cible ni portée : il tire à 3 dés sur chaque ennemi à 2 cases ou moins d'une étoile alliée, où qu'elles soient sur la carte. Un ennemi proche de plusieurs étoiles n'est visé qu'une fois. Le bouton montre la zone, un second clic lance le tir. | sur soi |  |
| Pluie d'étoiles | 4 PE | Choisissez une case à portée : chaque ennemi du carré de 3 × 3 centré sur elle perd 2 PV, ou 3 PV si une étoile alliée est dans ce carré. | une case · portée DIST · zone 3×3, ennemis |  |

### Rigel (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Pesanteur | Passif | Un ennemi qui commence son activation dans le carré de 5 × 5 centré sur l'étoile de Rigel a -1 MOUV pour cette activation. | ✦ Passive automatique | Compté au début de l'activation de l'ennemi, dans le carré de 5 × 5 centré sur l'étoile de Rigel. |
| Étoile d'Orion | 1 PE | Choisissez une case libre à 3 cases ou moins de Rigel : son étoile s'y pose. Elle se relie par un trait à toutes les étoiles de l'équipe et agrandit la zone du ciel étoilé, montrée sur le plateau avant de valider. Il n'en a qu'une en jeu : la nouvelle remplace l'ancienne. Un ennemi qui termine son déplacement dessus l'éteint. | une case libre · 3 case(s) · sans ligne de vue |  |
| Attraction | 2 PE | Choisissez une étoile alliée à portée. Chaque ennemi du carré de 5 × 5 centré sur cette étoile est tiré d'une case vers elle. | une case · portée DIST · sans ligne de vue · zone 5×5, ennemis |  |
| Répulsion | 3 PE | Choisissez une étoile alliée à portée. Chaque ennemi du carré de 5 × 5 centré sur cette étoile est repoussé de 2 cases loin d'elle. S'il est arrêté par un obstacle ou un héros, il perd 1 PV. | une case · portée DIST · sans ligne de vue · zone 5×5, ennemis |  |
| Effondrement | 4 PE | Choisissez une étoile alliée à portée. Chaque ennemi du carré de 3 × 3 centré sur cette étoile perd 3 PV et subit Immobilisation. L'étoile reste en place. | une case · portée DIST · sans ligne de vue · zone 3×3, ennemis |  |

### Sirius (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Passeur | Passif | Un allié qu'il téléporte gagne +1D en défense et +1 MOUV jusqu'à la fin du tour de jeu. | ✦ Passive automatique |  |
| Étoile du Grand Chien | 1 PE | Choisissez une case libre à 3 cases ou moins de Sirius : son étoile s'y pose. Elle se relie par un trait à toutes les étoiles de l'équipe et agrandit la zone du ciel étoilé, montrée sur le plateau avant de valider. Il n'en a qu'une en jeu : la nouvelle remplace l'ancienne. Un ennemi qui termine son déplacement dessus l'éteint. | une case libre · 3 case(s) · sans ligne de vue |  |
| Portail | 1 PE | Téléporte un héros d'une étoile à une autre. Choisissez Sirius ou un allié à portée, placé dans le carré de 3 × 3 d'une étoile alliée, puis une case libre du carré de 3 × 3 d'une autre étoile alliée : il y apparaît. Impossible pour un héros au contact d'un ennemi, ou qui porte la bannière. | un allié ou soi · portée DIST · sans ligne de vue · déplace la cible (portal) |  |
| Conjonction | 3 PE | Échange deux héros. Choisissez deux héros, alliés ou ennemis, chacun dans le carré de 3 × 3 d'une étoile alliée différente : ils échangent leurs places. Impossible si l'un des deux porte une bannière, ou si un ennemi visé est insensible au contrôle. | portée DIST · sans ligne de vue | Choisissez deux héros, chacun dans la zone de 3 × 3 d'une étoile alliée différente. |
| Grand passage | 4 PE | Rassemble l'équipe. Choisissez une étoile alliée : tous les Kosmo alliés sont téléportés dans le carré de 3 × 3 centré sur elle, même au contact d'un ennemi. Le porteur de la bannière reste où il est. | une case · 99 case(s) · sans ligne de vue |  |
| Péage | 2 PE | Sirius dresse une barrière de péage de 2 × 2 cases n'importe où à sa portée (5 cases), pour 2 tours de jeu. Chaque ennemi qui s'y trouve, y entre ou y commence son activation perd -1 PV (une fois par tour) et subit l'épuisement : son équipe ne perd qu'1 PE par tour, même si plusieurs ennemis passent. | une case · portée DIST · sans ligne de vue · zone 2×2, undefined | Barrière de 2 × 2 cases, n'importe où à portée, jusqu'à la fin du tour de jeu suivant ; une seule à la fois. Un ennemi qui s'y trouve à la pose, y entre ou y commence son activation perd 1 PV (une fois par tour de jeu) ; son équipe subit l'Épuisement (-1 PE) une seule fois par tour, même si plusieurs ennemis passent. |

### Mira (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Marée | Passif | Lune croissante et pleine lune : ses soins rendent +1 PV. Lune décroissante et nouvelle lune : son attaque de magie inflige +1 dégât si elle blesse. | ✦ Passive automatique |  |
| Étoile de la Baleine | 1 PE | Choisissez une case libre à 3 cases ou moins de Mira : son étoile s'y pose. Elle se relie par un trait à toutes les étoiles de l'équipe et agrandit la zone du ciel étoilé, montrée sur le plateau avant de valider. Elle n'en a qu'une en jeu : la nouvelle remplace l'ancienne. Un ennemi qui termine son déplacement dessus l'éteint. | une case libre · 3 case(s) · sans ligne de vue |  |
| Clair de lune | 2 PE | Un allié à portée, ou elle-même, récupère 2 PV. S'il est dans le carré de 3 × 3 d'une étoile alliée, il est aussi libéré d'un état néfaste. | un allié ou soi · portée DIST |  |
| Voile de nuit | 3 PE | Un allié à portée devient invisible : il ne peut pas être ciblé jusqu'à sa prochaine activation, ou jusqu'à ce qu'il attaque. | un allié · portée DIST → invisible |  |
| Pleine lune | 4 PE | La lune passe tout de suite en pleine lune pour le reste du tour de jeu. Chaque ennemi du carré de 3 × 3 centré sur une étoile alliée perd 2 PV. | sur soi |  |

### Deneb (Chasseuse)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Sillage | Passif | Après une Filante, son prochain tir de l'activation inflige Brûlure s'il blesse. | ✦ Passive automatique |  |
| Étoile du Cygne | 1 PE | Choisissez une case libre à 3 cases ou moins de Deneb : son étoile s'y pose. Elle se relie par un trait à toutes les étoiles de l'équipe et agrandit la zone du ciel étoilé, montrée sur le plateau avant de valider. Elle n'en a qu'une en jeu : la nouvelle remplace l'ancienne. Un ennemi qui termine son déplacement dessus l'éteint. | une case libre · 3 case(s) · sans ligne de vue |  |
| Filante | 2 PE | Deneb doit être dans le carré de 3 × 3 d'une étoile alliée. Choisissez une étoile reliée à celle-ci : Deneb file le long du trait et arrive près de cette étoile. Chaque ennemi sur le trait, ou sur une case qui le touche, perd 1 PV. Possible même au contact d'un ennemi. | une case · 99 case(s) · sans ligne de vue |  |
| Lame de comète | 3 PE | Une lame part en ligne droite sur 4 cases et traverse tout : attaque de tir contre chaque ennemi sur la ligne. | une case · 4 case(s) · ligne de 4 case(s), ennemis → attaque (ATT + ATT de la cible) |  |
| Impact | 4 PE | Choisissez une case libre à 4 cases ou moins : Deneb s'y abat. Chaque ennemi du carré de 3 × 3 centré sur cette case perd 2 PV et recule d'une case. | une case libre · 4 case(s) · sans ligne de vue |  |

### Algol (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Coque | Passif | La première blessure qu'il subit à chaque tour de jeu est réduite de 1. | ✦ Passive automatique | Sur la première attaque qui le blesse à chaque tour de jeu. |
| Étoile de Méduse | 1 PE | Choisissez une case libre à 3 cases ou moins de Algol : son étoile s'y pose. Elle se relie par un trait à toutes les étoiles de l'équipe et agrandit la zone du ciel étoilé, montrée sur le plateau avant de valider. Il n'en a qu'une en jeu : la nouvelle remplace l'ancienne. Un ennemi qui termine son déplacement dessus l'éteint. | une case libre · 3 case(s) · sans ligne de vue |  |
| Regard fixe | 2 PE | Un ennemi à portée : lance 1D6, sur 3+ il subit Immobilisation. | un ennemi · portée DIST → Immobilisation |  |
| Éclipse | 3 PE | Chaque ennemi du carré de 5 × 5 centré sur Algol subit Aveuglement. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → Aveuglement |  |
| Implosion | 4 PE | Choisissez une étoile alliée à portée : elle s'effondre. Chaque ennemi du carré de 5 × 5 centré sur elle est tiré de 2 cases vers elle, puis chaque ennemi du carré de 3 × 3 perd 3 PV. L'étoile est détruite. | une case · portée DIST · sans ligne de vue · zone 5×5, ennemis |  |

### Wezen (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Horizon | Passif | Rien ne sort droit de son trou noir : un tir ou une attaque de magie ennemie dont la ligne passe par le carré de 3 × 3 de son trou noir perd 1 dé. | ✦ Passive automatique | Compte dès qu'une case de la ligne entre le tireur et sa cible, eux compris, est dans le carré de 3 × 3 du trou noir. |
| Singularité | 1 PE | Choisissez une case libre à 3 cases ou moins de Wezen : son trou noir s'y ouvre. Il compte comme une étoile : il se relie par un trait à toutes les étoiles de l'équipe et agrandit la zone du ciel étoilé. Il n'en a qu'un en jeu : le nouveau remplace l'ancien. Un ennemi qui termine son déplacement dessus l'éteint, mais y perd 2 PV. | une case libre · 3 case(s) · sans ligne de vue |  |
| Absorption | 2 PE | Il avale la lumière d'un ennemi à portée : celui-ci perd tous ses bonus du moment. S'il en avait, Wezen regagne 1 PV. | un ennemi · portée DIST | Retire les bonus du moment (dés, mouvement, coup préparé), pas ceux acquis pour la partie. |
| Lentille | 3 PE | Son trou noir courbe la lumière : jusqu'à la fin du tour de jeu, chaque Kosmo allié peut mesurer la portée et la ligne de vue de son tir ou de son attaque de magie depuis le trou noir. | sur soi | Pour le tir et l'attaque de magie des Kosmo alliés. |
| Point de non-retour | 4 PE | Jusqu'à la fin du tour de jeu suivant, un ennemi dans le carré de 3 × 3 de son trou noir ne peut plus en sortir en se déplaçant, et perd 1 PV au début de son activation. | sur soi | Marche et course seulement : une compétence peut encore en faire sortir. |

## Qomirs

### Rumi (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Mur de Sacsayhuamán | Passif | Offrande rouge, bleu, vert : là où ce déplacement s'arrête, Rumi et les alliés à son contact gagnent +2 d'armure jusqu'à la fin du tour. | ✦ Passive automatique | Offrande rouge, bleu, vert : elle part quand son déplacement noue le troisième nœud. |
| Jade épais | Passif | Tant qu'il lui reste de l'armure, il ne perd aucun nœud quand on le repousse ou qu'on le tire. | ✦ Passive automatique | Tant qu'il lui reste au moins 1 point d'armure. |
| Provocation | 2 PE | Il provoque un ennemi à 4 cases ou moins : jusqu'à la fin du tour de jeu, au corps à corps, cet ennemi ne peut plus attaquer que Rumi. | un ennemi · 4 case(s) → {"defi":true} | Attaque de base au corps à corps et compétences de corps à corps ; les tirs et les sorts restent libres. |
| Coup de masse | 3 PE | Un ennemi au contact perd -2 PV et recule de 2 cases. | un ennemi · allonge CàC → -2 PV, repousse de 2 |  |
| Terrasse | 4 PE | Il frappe le sol : chaque ennemi à 2 cases ou moins perd -1 PV et 2 MOUV. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → -1 PV, -2 MOUV |  |

### Yupanki (Chasseur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Six perles | Passif | Son quipu garde six nœuds : une offrande n'en dénoue que trois, il peut donc en préparer deux à la fois. Offrande rouge, bleu, rouge (Les Lames d'Inti) : l'attaque lance +2D. | ✦ Passive automatique | Son quipu garde six nœuds ; une offrande n'en dénoue que trois. Son offrande à lui, Les Lames d'Inti : rouge, bleu, rouge. |
| Tumis jumeaux | Passif | Son attaque au corps à corps frappe aussi l'ennemi placé juste derrière lui, à l'opposé de la cible. | ✦ Passive automatique | L'ennemi sur la case juste derrière lui, à l'opposé de la cible : un second jet d'attaque. |
| Fil rouge | 1 PE | Il change la couleur de son dernier nœud : rouge, vert ou bleu. | sur soi — au choix : 1) Rouge ; 2) Vert ; 3) Bleu | Choisissez la couleur : son dernier nœud la prend, puis le nœud bleu de la compétence se noue derrière lui. |
| Demi-lune | 3 PE | Ses deux lames balaient : chaque ennemi à son contact perd -2 PV. Il noue un nœud rouge en plus du bleu. | sur soi · zone : allonge autour du lanceur, ennemis → -2 PV | Noue un nœud bleu, puis un rouge. |
| Le Compte est bon | 4 PE | Avec six nœuds seulement : il les dénoue tous. Chaque ennemi à 2 cases ou moins perd 1 PV par couleur différente dénouée et recule d'1 case. | sur soi | Ennemis à 2 cases ou moins : 1 PV par couleur différente parmi ses six nœuds, puis ils reculent d'une case. Le quipu est vidé ; aucune offrande ne part. |

### Wayra (Chasseuse)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Vent des cimes | Passif | Offrande rouge, vert, rouge : ce tir repousse la cible de 2 cases. | ✦ Passive automatique | Offrande rouge, vert, rouge : elle part quand son tir noue le troisième nœud. |
| Pied sûr | Passif | Après son tir de base, si elle a déjà marché, elle refait les cases de MOUV qu'il lui reste. | ✦ Passive automatique | Après son attaque à distance de base, si elle a déjà marché : un second déplacement des cases de MOUV qu'il lui reste. |
| Crachat | 1 PE | Elle crache au visage d'un ennemi à 4 cases ou moins : aveuglement. | un ennemi · 4 case(s) → Aveuglement |  |
| Bolas | 2 PE | Un ennemi à 5 cases ou moins perd -1 PV et subit immobilisation. | un ennemi · 5 case(s) → -1 PV, Immobilisation |  |
| Grêle de pierres | 4 PE | Zone de 3 × 3 cases à 5 cases ou moins : chaque ennemi perd -2 PV. | une case · 5 case(s) · zone 3×3, ennemis → -2 PV |  |

### Tuta (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Nuit sans lune | Passif | Offrande vert, rouge, vert : après ce déplacement, sa prochaine attaque lance +2D. | ✦ Passive automatique | Offrande vert, rouge, vert : elle part quand son déplacement noue le troisième nœud. |
| Obsidienne | Passif | +1D à son attaque de base tant qu'il est invisible. | ✦ Passive automatique | Attaque de base seulement. |
| Pas de velours | 1 PE | Il se replace d'1 case. Il noue un nœud vert en plus du bleu. | une case libre · 1 case(s) · sans ligne de vue · bond sur la case | Noue un nœud bleu, puis un vert. |
| Coup au cœur | 3 PE | Une attaque au contact avec +2D ; critique sur 5 et 6. | un ennemi · allonge CàC → attaque (ATT + ATT de la cible) | Critique sur 5 et 6. |
| Éclipse | 3 PE | Il bondit à 3 cases ou moins et devient invisible. | une case libre · 3 case(s) · sans ligne de vue · bond sur la case · lanceur : invisible | Bond (ignore les obstacles), puis il disparaît. |

### Willka (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Colère d'Illapa | Passif | Offrande bleu, bleu, rouge : la foudre saute de la cible à l'ennemi le plus proche d'elle (3 cases au plus) : -2 PV. | ✦ Passive automatique | Offrande bleu, bleu, rouge : elle part quand son attaque noue le troisième nœud. |
| Vol court | Passif | Son déplacement passe par-dessus les héros et les décors. | ✦ Passive automatique | Il traverse héros et décors et finit sur une case libre ; il reste soumis à l'engagement. |
| Rayon | 2 PE | Un ennemi à 6 cases ou moins, en vue, perd -2 PV. | un ennemi · 6 case(s) → -2 PV |  |
| Éblouissement | 3 PE | Son disque d'or flamboie : chaque ennemi à 2 cases ou moins subit aveuglement. | sur soi · zone : 2 case(s) autour du lanceur, ennemis → Aveuglement |  |
| Inti Raymi | 5 PE | La fête du Soleil : chaque ennemi à 6 cases ou moins perd 1 PV par nœud rouge porté par les Qomirs de son camp (3 au plus). | sur soi | Ennemis à 6 cases ou moins, sans ligne de vue : 1 PV par nœud rouge porté par les Qomirs de son camp, 3 au plus. Les nœuds sont comptés avant le bleu de cette compétence. |

### Killari (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Faveur de Mama Killa | Passif | Offrande bleu, rouge, bleu : cette compétence ne lui coûte aucun PV. | ✦ Passive automatique | Offrande bleu, rouge, bleu : elle part quand sa compétence noue le troisième nœud. |
| Sang versé | Passif | Ses compétences lui coûtent des PV en plus des PE. À chaque sacrifice, l'allié visé noue un nœud rouge. | ✦ Passive automatique | L'allié visé par la compétence, s'il est Qomir. Rien sous la Faveur de Mama Killa (aucun sang versé). |
| Libation | 1 PE | Il verse la chicha et 1 PV : un allié à 4 cases ou moins lance +2D à sa prochaine attaque. | un allié · 4 case(s) · sans ligne de vue → prochaine attaque : +2D ATT | Il lui faut plus de 1 PV. |
| Feuilles de coca | 2 PE | Il donne 2 PV : un allié à 4 cases ou moins retrouve son déplacement et gagne +2 MOUV jusqu'à la fin du tour. | un allié · 4 case(s) · sans ligne de vue → +2 MOUV | L'allié peut se déplacer de nouveau, avec +2 MOUV jusqu'à la fin du tour. Il lui faut plus de 2 PV. |
| Capacocha | 3 PE | Il donne 4 PV : jusqu'à la fin du tour de jeu, aucune attaque ne fait descendre un allié à 4 cases ou moins sous 1 PV. | un allié · 4 case(s) · sans ligne de vue | Contre les attaques (de base et par compétence). Il lui faut plus de 4 PV. |

### Sinchi (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Coup de sabot | Passif | Offrande bleu, rouge, vert : là où ce déplacement s'arrête, chaque ennemi à son contact perd -1 PV. | ✦ Passive automatique | Offrande bleu, rouge, vert : elle part quand son déplacement noue le troisième nœud. |
| Têtu | Passif | On ne peut ni le repousser ni le tirer : il ne perd jamais de nœud. | ✦ Passive automatique | Ni repoussé, ni tiré, ni aspiré : il ne perd donc jamais de nœud. |
| Lance longue | 2 PE | Sa lance traverse les 2 cases devant lui : chaque ennemi perd -2 PV. | une case · 2 case(s) · ligne de 2 case(s), ennemis → -2 PV |  |
| Ruade | 2 PE | Un ennemi au contact perd -1 PV et recule de 2 cases. Il noue un nœud rouge en plus du bleu. | un ennemi · allonge CàC → -1 PV, repousse de 2 | Noue un nœud bleu, puis un rouge. |
| Caravane | 4 PE | Il charge en ligne droite un ennemi à 4 cases ou moins : -2 PV. À l'arrivée, les Qomirs à son contact nouent un nœud vert. | un ennemi · 4 case(s) · charge à côté de la cible → -2 PV | La cible doit être en ligne droite (rang, colonne ou diagonale), en vue. À l'arrivée, chaque Qomir allié à son contact noue un nœud vert. |

### Samay (Mage)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Sommeil de la Terre | Passif | Offrande bleu, bleu, bleu : la compétence touche aussi les ennemis au contact de sa cible. | ✦ Passive automatique | Offrande bleu, bleu, bleu : elle part quand sa troisième compétence de suite noue le nœud. |
| Rêveur | Passif | Ses compétences ne demandent pas de ligne de vue. | ✦ Passive automatique | Ses trois compétences ignorent les obstacles et les héros sur la ligne. |
| Torpeur | 2 PE | Un ennemi à 6 cases ou moins perd 2 MOUV et 1D d'attaque. | un ennemi · 6 case(s) · sans ligne de vue → -2 MOUV, -1 ATT |  |
| Lianes | 3 PE | Un ennemi à 5 cases ou moins perd -2 PV et subit immobilisation. | un ennemi · 5 case(s) · sans ligne de vue → -2 PV, Immobilisation |  |
| Songe | 4 PE | Un ennemi à 6 cases ou moins subit épuisement et lance -2D à sa prochaine attaque. | un ennemi · 6 case(s) · sans ligne de vue → Epuisement, prochaine attaque : +-2D ATT | Épuisement, et -2D à sa prochaine attaque. |

## Shado

### Fanous (Soutien)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Ombre portée | Passif | À la fin de son activation, sa lanterne projette une nappe d'ombre au contact d'un allié à 3 cases ou moins, du côté opposé à Fanous. | ✦ Passive automatique | À la fin de son activation : l'allié le plus proche à 3 cases ou moins ; la case derrière lui, sinon la case libre à son contact la plus éloignée de Fanous. |
| Veilleur | Passif | Les ennemis invisibles à 3 cases ou moins de Fanous sont visibles pour toute son équipe. | ✦ Passive automatique | Ils peuvent être visés et ne bloquent plus la marche par surprise. |
| Mèche baissée | 1 PE | L'allié visé, à 5 cases ou moins, redevient gris, même au contact d'un ennemi. | un allié · 5 case(s) · sans ligne de vue | Pour l'adversaire, l'allié redevient un chat gris. |
| Feu follet | 2 PE | L'orbe vole jusqu'à l'allié visé, à 5 cases ou moins : il récupère 2 PV. | un allié · 5 case(s) → +2 PV |  |
| Lanterne éteinte | 4 PE | Fanous souffle sa lanterne : chaque allié à 3 cases ou moins redevient gris, une nappe d'ombre s'étend sous lui, et il devient invisible. | sur soi | Ses alliés à 3 cases ou moins (pas lui) : chat gris, nappe d'ombre sous eux, invisibles jusqu'à leur prochaine activation (ou leur attaque). Le porteur de la bannière ne disparaît pas. |

### Pashmak (Tank)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Paupières closes | Passif | Ne peut pas être aveuglé. Tant qu'il ne s'est pas déplacé pendant ce tour, +1 DEF. | ✦ Passive automatique | +1D DEF tant qu'il ne s'est pas déplacé pendant ce tour de jeu. |
| Grande ombre | Passif | Son corps fait une ombre : les alliés à son contact comptent comme dans une nappe d'ombre (passage d'ombre en ombre, coup de la nuit, retour au gris). | ✦ Passive automatique | Un Shado à son contact peut passer d'ombre en ombre comme depuis une nappe, et a le coup de la nuit. |
| Regard apaisant | 2 PE | L'ennemi visé, à 4 cases ou moins, croise son regard : jusqu'à la fin du tour, au corps à corps, il ne peut plus attaquer que Pashmak. | un ennemi · 4 case(s) → {"defi":true} | Comme une provocation : au corps à corps, la cible ne frappe plus que Pashmak jusqu'à la fin du tour de jeu. |
| Paumes jointes | 2 PE | +2 d'armure jusqu'à la fin du tour ; le premier ennemi qui l'attaque au corps à corps avant sa prochaine activation perd 1 PV. | sur soi · lanceur : {"tempArm":2} | L'armure tient jusqu'à la fin du tour de jeu ; la riposte (-1 PV), jusqu'à sa prochaine activation. |
| Méditation | 4 PE | Échange sa place avec un allié à 6 cases ou moins (téléportation), puis gagne +2 d'armure jusqu'à la fin du tour. | un allié · 6 case(s) · sans ligne de vue · lanceur : {"tempArm":2} | Téléportation : les deux héros quittent leurs corps à corps. |

### Nakhoun (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Griffes de nuit | Passif | +1D à l'attaque de base s'il est passé d'ombre en ombre pendant cette activation (en plus du coup de la nuit). | ✦ Passive automatique |  |
| Retour à l'ombre | Passif | S'il met un ennemi K.O., la case de sa victime devient une nappe d'ombre, il redevient gris et peut passer d'ombre en ombre une fois de plus. | ✦ Passive automatique |  |
| Trois griffes | 1 PE | Un ennemi à son contact perd -1 PV, puis 1D6 : sur 4+, il saigne. | un ennemi · allonge CàC → -1 PV, Saignement |  |
| Bond d'ombre | 3 PE | Depuis une nappe d'ombre : se téléporte au contact d'un ennemi à 5 cases ou moins, puis l'attaque. | un ennemi · 5 case(s) · sans ligne de vue · charge à côté de la cible → attaque (ATT + ATT de la cible) | Depuis une nappe d'ombre (ou contre Pashmak) : il ressort au contact de la cible. |
| Mille griffes | 4 PE | Chaque ennemi à son contact perd -2 PV ; puis il peut passer d'ombre en ombre une fois de plus. | sur soi · zone : 1 case(s) autour du lanceur, ennemis → -2 PV |  |

### Shabnam (Assassine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Danse des voiles | Passif | Attaquée au corps à corps alors qu'elle est dans une nappe d'ombre, 1D6 : sur 5+, le coup ne frappe que l'ombre (aucun dégât), et elle pourra passer d'ombre en ombre une fois de plus. | ✦ Passive automatique | Le passage gratuit gagné se joue à sa prochaine activation. |
| Deux sabres | Passif | Son attaque de base au corps à corps frappe aussi un second ennemi à son contact, avec 1D de moins. | ✦ Passive automatique | Seulement pour l'attaque de base au corps à corps. |
| Pas de danse | 1 PE | Se déplace de 2 cases, même engagée, sans attaque d'opportunité. | sur soi · lanceur : {"disengage":true}, repli gratuit 2 |  |
| Valse des ombres | 2 PE | Échange sa place avec un héros, allié ou ennemi, à 3 cases ou moins. | 3 case(s) · sans ligne de vue |  |
| Mirage | 4 PE | Pose jusqu'à trois nappes d'ombre à 4 cases ou moins, puis peut passer d'ombre en ombre une fois de plus. | une case · 4 case(s) · sans ligne de vue | De 1 à 3 cases à portée, où elle veut. |

### Arash (Tireur)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Nazar | Passif | Ne peut pas être aveuglé, ni provoqué, ni trompé par un faux-semblant. | ✦ Passive automatique |  |
| Tir de l'ombre | Passif | Un tir lancé depuis une nappe d'ombre ne le montre pas : il reste gris. | ✦ Passive automatique | Son attaque de base à distance, s'il se tient dans une nappe (ou contre Pashmak). |
| Carreau marqué | 1 PE | Un ennemi à portée perd -1 PV ; jusqu'à la fin du tour il est visible même invisible, et chaque allié lance +1D contre lui. | un ennemi · portée DIST → -1 PV, {"mark":true} | Jusqu'à la fin du tour de jeu : plus d'invisibilité, et +1D ATT pour ses alliés contre elle. |
| Ancre et corde | 2 PE | Lance son grappin sur une case libre à 4 cases ou moins et s'y hisse, par-dessus les héros et les obstacles. | une case libre · 4 case(s) · sans ligne de vue · bond sur la case |  |
| Pluie de carreaux | 4 PE | Zone de 3 × 3 cases à 6 cases ou moins : chaque ennemi perd -2 PV. | une case · 6 case(s) · zone 3×3, ennemis → -2 PV |  |

### Shararé (Assassin)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Acrobate | Passif | Son déplacement passe par-dessus les héros et les obstacles bas. | ✦ Passive automatique | Il passe par-dessus héros et décors et finit sur une case libre ; il reste soumis à l'engagement. |
| Rebond | Passif | Après son attaque de base, il peut se replacer d'une case, sans attaque d'opportunité. | ✦ Passive automatique | Une case de déplacement gratuite après son attaque de base, même engagé. |
| Gerbe d'étincelles | 2 PE | Chaque ennemi à son contact, 1D6 : sur 4+, il est aveuglé. | sur soi · zone : 1 case(s) autour du lanceur, ennemis → Aveuglement |  |
| Crochet | 2 PE | Un ennemi à 3 cases ou moins perd -1 PV et est attiré de 2 cases vers lui. | un ennemi · 3 case(s) → -1 PV, {"pullBy":2} |  |
| Saut de flamme | 4 PE | Bondit jusqu'à 5 cases, par-dessus tout ; chaque ennemi à son contact à l'arrivée perd -2 PV et est aveuglé. | une case libre · 5 case(s) · sans ligne de vue · zone : 1 case(s) autour du lanceur, ennemis · bond sur la case → -2 PV, Aveuglement |  |

### Palang (Guerrier)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Rosettes | Passif | Redevient gris au début de chaque activation, même hors d'une nappe et au contact d'un ennemi. | ✦ Passive automatique |  |
| Regard du léopard | Passif | L'ennemi qu'il a attaqué au corps à corps ne peut pas sortir de son allonge jusqu'à la fin du tour. | ✦ Passive automatique | Après son attaque de base au corps à corps : la cible ne peut plus finir un déplacement hors de son allonge ce tour de jeu. |
| Fer de lune | 2 PE | Frappe en ligne les 2 cases devant lui : -2 PV à chaque ennemi. | une case · 2 case(s) · ligne de 2 case(s), ennemis → -2 PV |  |
| Garde perse | 2 PE | Jusqu'à sa prochaine activation, il attaque gratuitement le premier ennemi qui s'arrête dans son allonge. | sur soi | Une attaque de base gratuite sur le premier ennemi qui finit un déplacement dans son allonge, avant sa prochaine activation. |
| Bond du léopard | 4 PE | Bondit jusqu'à 4 cases, au contact d'un ennemi, et l'attaque avec +2D. | un ennemi · 4 case(s) · sans ligne de vue · charge à côté de la cible → attaque (ATT + ATT de la cible) |  |

### Sayeh (Mage, capitaine)

| Compétence | Coût | Carte | En jeu | Note |
|---|---|---|---|---|
| Ombre longue | Passif | Chaque compétence qu'elle lance pose une nappe d'ombre sous sa cible (un ennemi y lance 1D de moins). | ✦ Passive automatique | Sous le héros visé, ou sur la case visée. |
| L'ombre d'abord | Passif | Ses compétences peuvent partir de n'importe quelle nappe d'ombre de son équipe : portée et ligne de vue se comptent depuis la nappe, et lancer ainsi ne la montre pas. | ✦ Passive automatique | Elle ne se montre pas si elle se tient dans une nappe, ou si la cible est hors de sa propre portée. |
| Fil d'ombre | 2 PE | Un ennemi à 6 cases ou moins perd -2 PV. | un ennemi · 6 case(s) → -2 PV |  |
| Faux-semblant | 3 PE | Un ennemi à 6 cases ou moins : sa prochaine attaque frappe le héros le plus proche de lui, allié compris. | un ennemi · 6 case(s) | Sa prochaine attaque (de base ou par une compétence qui frappe), jusqu'à la fin du tour de jeu suivant. Arash (Nazar) n'y est pas sensible. |
| La nuit tombe | 4 PE | Toutes les nappes d'ombre de son équipe durent un tour de plus ; chaque Shado redevient gris et peut passer d'ombre en ombre une fois de plus ; chaque ennemi à 3 cases ou moins est aveuglé. | sur soi · zone : 3 case(s) autour du lanceur, ennemis → Aveuglement | Les nappes de son équipe durent un tour de jeu de plus ; chaque Shado redevient gris et gagne un passage d'ombre en ombre (tout de suite pour Sayeh, à leur prochaine activation pour les autres). |
