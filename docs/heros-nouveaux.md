# Nouveaux héros — un par faction (proposition à valider)

Chaque faction passe de 5 à 6 héros. Chaque nouveau héros comble un rôle qui manque à sa faction, dans
l'esprit de son orientation. Les stats restent dans les fourchettes des héros du même rôle.

Les PE sont une réserve d'équipe : les fiches n'ont donc pas de PE propres, et les coûts des compétences
se paient sur cette réserve. Aucun nouveau héros n'est capitaine (la carte PE 5 marque le capitaine).

Les compétences sont construites autant que possible avec ce que le moteur sait déjà faire (zones, pièges,
bonds, armure temporaire, attaques spéciales…). Celles marquées **🆕 moteur** demandent une nouvelle
passive à coder (une seule par héros au plus).

| Faction | Nom | Rôle | Rôle qui manquait |
|---|---|---|---|
| Scribs | Maboa | Soutien offensif | Tank, Guerrier, Soutien — fiche de l'auteur |
| Nalga | Tavaké | Mage guerrier | Mage, Archer, Soutien, Chasseur — fiche de l'auteur |
| Nain | Bromm | Soutien (paladin) | Tank, Mage, Soutien — fiche de l'auteur |
| Kawap | Nahuk | Chasseur | Archer, Assassin, Chasseur — fiche de l'auteur |
| Gnome | Fenka | Assassin (voleuse) | Mage, Assassin — fiche de l'auteur |
| Elfe | Vivécorce | Tank (lanceur de troncs) | Guerrier, Mage, Archer — fiche de l'auteur : un 2ᵉ tank |
| Drakko | Mouza | Assassin | Tank, Mage, Soutien — fiche de l'auteur : un 2ᵉ assassin |
| Dévian | Ymir | Tank (guerrier) | Archer, Assassin, Soutien — choix de l'auteur : un 2ᵉ tank |
| Nécro | Ernest | Assassin | Tank, Assassin, Archer — fiche de l'auteur |
| Hexapoda | Hotaru | Soutien (lumière) | Archer, Chasseur — fiche de l'auteur : un 2ᵉ soutien |

---

## Scribs — Maboa, Soutien offensif ✍️ fiche de l'auteur

*Vautour frêle et patient, perché à l'arrière en attendant ses proies, avec autour du cou son boa — d'où son nom,
Ma-boa. Le serpent mord, serre jusqu'à paralyser et distille un venin qui soigne les siens ou empoisonne l'ennemi.*

PV 11 · ARMURE 0 · DEF 3 · MOUV 5 · ATT 3 · TIR 3 · CAC 1 · DIST 5. Taille : celle d'Oka.

**Apparence** : vautour maigre au cou déplumé, plumes sombres en haillons de sorcier vaudou, regard patient ;
un gros boa enroulé autour de son cou et de ses épaules, qui frappe à sa place. Il tire en crachant du venin
(le boa) à distance.

| Compétence | PE | Effet |
|---|---|---|
| Venin du boa | 3 PE | Au choix, sur tout le plateau, sans ligne de vue. **Antidote** : lancez 3 dés, chaque 5+ rend **+1 PV** à un allié de votre choix (le même ou des alliés différents). **Morsure lente** : lancez 3 dés, chaque 5+ inflige **poison** à un ennemi de votre choix (un ennemi différent par dé). 🆕 moteur |
| Constriction | 3 PE | Le boa s'enroule autour d'un ennemi au contact : **-1 PV** et **immobilisation**. |
| Coup de boa | 2 PE | Le boa se détend et mord un ennemi à **2 cases** ou moins : attaque au corps à corps ; si elle blesse, la cible subit **poison**. |
| Envol du vautour | 2 PE | Il vole jusqu'à la fin de son activation et gagne **+2 MOUV**. |
| Charognard | Passif | **+1D ATT** et **+1D TIR** contre un ennemi qui a perdu au moins la moitié de ses PV. 🆕 moteur |

**Ce que j'ai fixé et que tu peux changer** : PV 11, TIR 3, DIST 5, les coûts, Constriction (-1 PV), Coup de boa,
Envol du vautour et Charognard. Pour la Morsure lente, j'ai lu « chaque 5+, il sélectionne un ennemi » comme un
ennemi différent par dé (un même ennemi n'a de toute façon qu'un poison).

**À coder** :
- Venin du boa : le choix entre les deux effets, le jet de 3 dés, puis la répartition des PV ou des poisons ;
- Coup de boa : une attaque au corps à corps à 2 cases, sans changer son allonge de 1 (à vérifier dans le moteur) ;
- Charognard.

## Nalga — Tavaké, Mage guerrier ✍️ fiche de l'auteur

*Béluga des abysses à forme humaine : il lit les pensées, sonde les profondeurs de son chant et frappe aussi bien
de l'esprit que de son front massif.*

PV 15 · ARMURE 2 · DEF 3 · MOUV 3 · ATT 3 · CAC 1 · DIST 5 · SORT 5 (relevé de 4 le 12 décembre). Bon au corps à corps comme à distance, comme Ulf.

**Apparence** : béluga humanoïde, peau blanche nacrée, gros front bombé (le « melon »), petits yeux calmes ;
parures de coquillages et de perles des abysses, symboles télépathiques qui luisent en bleu autour de sa tête.

| Compétence | PE | Effet |
|---|---|---|
| Sonar | 2 PE | Il choisit une zone de **5 × 5 cases n'importe où sur le plateau**, sans ligne de vue : les ennemis invisibles qui s'y trouvent sont révélés et redeviennent visibles. **Rang II** (12 décembre, échangé avec Suggestion). 🆕 moteur |
| Onde mentale | 3 PE | Zone de 2 × 2 cases à portée : **-2 PV** et **-1D ATT** durant ce tour de jeu. |
| Suggestion | 3 PE | Il s'insinue dans l'esprit d'un ennemi à portée et le déplace de **2 cases** où il veut. **Rang I** (12 décembre). |
| Coup de melon | 3 PE | Attaque au corps à corps avec **+1D ATT** ; si elle blesse, la cible recule d'**1 case** et subit **aveuglement**. |
| Écholocation | Passif | Il ne peut pas être aveuglé, et il voit (et peut viser) les ennemis invisibles à **3 cases** ou moins. 🆕 moteur |

**Ce que j'ai fixé et que tu peux changer** : ARMURE 2 (sa graisse de béluga), MOUV 3, les noms et les cinq
compétences, à part l'idée du radar 5 × 5 qui vient de toi.

**À coder** :
- Sonar : retirer l'invisibilité des ennemis d'une zone visée n'importe où ;
- Écholocation : immunité à l'aveuglement, et voir les invisibles de près.

## Nain — Bromm, Soutien (paladin) ✍️ fiche de l'auteur

*Paladin nain béni des divinités de la lumière : il récite ses prières dans un livre toujours ouvert et trace des sceaux
sacrés qui soignent ses compagnons et châtient l'ennemi.*

PV 14 · ARMURE 4 · DEF 3 · MOUV 4 · ATT 4 · CAC 1 · DIST 4 · SORT 3/5+ (soin, comme Nerdaël).

**Apparence** : nain trapu dans une belle **armure dorée** ouvragée de motifs solaires, barbe tressée d'anneaux d'or ;
une **énorme masse à une main** dans une main, un **livre de prières toujours ouvert** dans l'autre, dont les pages
luisent ; halo de lumière dorée ; sceaux circulaires dorés gravés de runes sacrées quand il prie.

| Compétence | PE | Effet |
|---|---|---|
| Sceau de pureté | 2 PE | Il trace un sceau sur vous ou un allié à portée : **+3 PV** et une condition retirée. *(soin individuel)* |
| Sceau de protection | 2 PE | Sceau sur vous ou un allié à portée : **+1D DEF** et **+2 ARMURE** jusqu'à la fin du tour de jeu. *(buff individuel)* |
| Sceau de lumière | 3 PE | Il grave au sol un sceau lumineux de **2 × 2 cases** à portée, qui reste jusqu'à la fin du tour de jeu suivant : chaque allié qui commence son activation dessus récupère **+2 PV**. *(regain collectif)* 🆕 moteur |
| Sceau du châtiment | 3 PE | Sceau-piège sur une case à portée : le premier ennemi qui y entre subit **-2 PV** et **aveuglement**. |
| Grand sceau sacré | 5 PE | Un immense sceau s'ouvre sous ses pieds : lui et tous les alliés à 2 cases ou moins récupèrent **+2 PV** et gagnent **+1D ATT** durant ce tour de jeu. *(soin et buff collectifs)* |

Il frappe avec sa masse par son attaque au corps à corps normale.

**Ce que j'ai fixé et que tu peux changer** : toutes les stats (PV 14, ARMURE 4 pour l'armure dorée, ATT 4, MOUV 4,
DIST 4, soin 3 dés sur 5+), les noms et les cinq sceaux.

**À coder** : le Sceau de lumière, un sceau qui reste au sol et soigne les alliés qui y commencent leur activation.
Le reste existe déjà (soins, armure temporaire, piège sur une case, zone autour de soi).

## Kawap — Nahuk, Chasseur ✍️ fiche de l'auteur

*Chasseur des plaines, enfant du vent : il pose ses collets, disparaît dans une rafale et frappe d'une lance en corne
de bison quand la proie ne s'y attend plus.*

PV 13 · ARMURE 1 · DEF 4 · MOUV 5 · ATT 3 · TIR 4 · CAC 1 · DIST 5. Il chasse à la lance : son tir est une lance lancée.

**Apparence** : grande **crinière en forme de coiffe de grand chef**, plumes et perles ; **habits de cuir et de peau de
bison** ; dans le dos, un **carquois de lances en os de bison** ; sa lance ressemble à une **corne de bison** ; des
volutes de vent tournent autour de lui.

| Compétence | PE | Effet |
|---|---|---|
| Esprit du vent | 3 PE | Il devient **invisible** et, jusqu'à la fin de son activation, **se téléporte** au lieu de marcher (jusqu'à sa MOUV). Il ne peut pas réapparaître à **2 cases ou moins** d'un ennemi. 🆕 moteur |
| Collet du vent | 3 PE | Piège sur une case à portée : le premier ennemi qui y entre est pris dans un tourbillon, **-2 PV** et **immobilisation**. |
| Lance des tempêtes | 3 PE | Il lance une lance portée par le vent : attaque à distance avec **+2 DMG** ; si elle blesse, la cible est repoussée de **2 cases**. |
| Bourrasque | 2 PE | Ligne de 3 cases : les ennemis touchés reculent d'**1 case** et subissent **-2 MOUV**. |
| Traqueur | Passif | Quand il attaque alors qu'il est invisible, cette attaque gagne **+1D** et **+1 DMG**. 🆕 moteur |

**Ce que j'ai fixé et que tu peux changer** : les stats, les noms, le piège, les deux attaques et la passive. Je
lis « devenir invisible et gagner la capacité de se téléporter » comme valable pour son activation en cours.

**À coder** :
- Esprit du vent : la téléportation à la place de la marche existe déjà (Alfred) ; il faut la donner pour une
  activation seulement, avec l'interdiction d'arriver à 2 cases ou moins d'un ennemi ;
- Traqueur.

## Gnome — Fenka, Assassin (voleuse) ✍️ fiche de l'auteur

*Voleuse de l'Atelier, bandana sur le visage comme une gangster : elle disparaît dans ses fumigènes, file à travers les
murs et plante son poignard à ressort là où on ne l'attend pas.*

PV 13 · **ARMURE 0** (rare pour une gnome) · DEF 4 · MOUV 5 · ATT 4 · CAC 1 · DIST 4.

**Apparence** : petite gnome agile, **bandana noué sur le bas du visage**, capuche ou casquette de voleuse ;
comme tous les gnomes, une **lunette sur un œil**, ici une lunette de visée à réticule ; au bras, un **poignard
mécanique monté sur ressort** (bras articulé qui se détend) ; ceinture de fumigènes à vapeur en cuivre.

| Compétence | PE | Effet |
|---|---|---|
| Fumigène à vapeur | 2 PE | Elle lance un fumigène sur une zone de **2 × 2 cases** à portée. Jusqu'à la fin du tour de jeu, **elle** ignore les terrains bloquants de la zone : elle passe à travers et voit à travers. Les ennemis pris dans la fumée subissent **aveuglement**. 🆕 moteur |
| Lame à ressort | 3 PE | Le poignard se détend : attaque au corps à corps à **2 cases d'allonge** (au lieu de 1), avec **+1 DMG**. |
| Visée mécanique | 2 PE | Attaque au corps à corps avec la **moitié de ses dés d'ATT, arrondie au supérieur** (2 dés avec ATT 4), mais ses dés font un **critique sur 3+**. |
| Jet de vapeur | 2 PE | Un jet de vapeur brûlante au visage d'un ennemi à 2 cases ou moins : **-1D DEF** et **-2 MOUV** durant ce tour de jeu. |
| Vol à la tire | Passif | Une fois par tour, quand elle blesse un ennemi au corps à corps, l'équipe adverse perd **1 PE** et la sienne en gagne **1**. 🆕 moteur |

**Nom** : « Précision chirurgicale » est déjà une compétence de Wagu : son attaque s'appelle donc **Visée mécanique**.

**Ce que j'ai fixé et que tu peux changer** : PV 13, DEF 4, MOUV 5, DIST 4 (portée des fumigènes), le Jet de vapeur,
le Vol à la tire, les coûts, et l'aveuglement des ennemis dans la fumée (« elle enfume ses ennemis »).

**À coder** :
- Fumigène à vapeur : une zone où elle seule traverse et voit à travers les obstacles ;
- Lame à ressort : une attaque à 2 d'allonge sans changer son allonge de 1 (même besoin que le Coup de boa de Maboa) ;
- Visée mécanique : moitié des dés, critique sur 3+ ;
- Vol à la tire.

## Elfe — Vivécorce, Tank (lanceur de troncs) ✍️ fiche de l'auteur

*Ent ancien de la forêt, grand et longiligne : il arrache des troncs pour les lancer, enlace l'ennemi de ses branches
et le piétine de ses racines. Mais son vieux bois craint le feu.*

PV 10 · **ARMURE 15** · DEF 4 · MOUV 2 · ATT 3 · TIR 3 · CAC 2 · DIST 5. Taille : très grand et élancé.

**Apparence** : arbre humanoïde **grand et longiligne**, écorce vivante sombre et mousse, longs bras-branches
noueux, racines en guise de pieds, petites lueurs vertes dans les creux du visage, feuillage et lierre sur les
épaules ; il porte ou brandit un **tronc arraché** prêt à être lancé.

| Compétence | PE | Effet |
|---|---|---|
| Lancer de tronc | — | Son tir : il lance un tronc arraché. Une fois par tour, son **premier critique** sur un lancer de tronc rapporte **2 XP** au lieu d'1. 🆕 moteur |
| Piétinement | 3 PE | Il piétine tout autour de lui (**1 case, diagonales comprises**) : chaque ennemi touché subit **-2 PV** et **-1 PE** (épuisement). |
| Racines | 3 PE | Des racines jaillissent sous un ennemi à portée : **immobilisation** et **-1D DEF** durant ce tour de jeu. |
| Étreinte des branches | 2 PE | Ses branches (allonge 2) saisissent un ennemi : **-2 MOUV**, et il ne peut pas quitter le corps à corps avec lui durant ce tour de jeu. |
| Bois sec | Faiblesse | Quand il subit **brûlure**, il perd **2 PV** par tour au lieu d'1. 🆕 moteur |

**Ce que j'ai fixé et que tu peux changer** : MOUV 2 (« très lent »), TIR 3, CAC 2 (ses branches), DIST 5, le coût du
Piétinement, Racines et Étreinte des branches. Le -1 PE du Piétinement est pris à la réserve de l'équipe adverse,
une fois par ennemi touché.

**À coder** : les 2 XP du premier critique du lancer de tronc, la faiblesse au feu, et l'Étreinte (empêcher de quitter le
corps à corps). Le Piétinement et les Racines existent déjà (zone autour de soi, épuisement, immobilisation).

## Drakko — Mouza, Assassin ✍️ fiche de l'auteur

*Minuscule dragon de l'Empire du feu, une vraie pile électrique : il bondit de partout en crépitant, ses grandes
moustaches flottant derrière lui comme des rubans de fête.*

PV 10 · ARMURE 0 · DEF 4 · MOUV 7 · ATT 4 · CAC 1 · DIST 0 · **critique sur 5+**. Taille : tout petit (comme Kraama).

**Apparence** : petit dragon rouge et or, corps fin et nerveux, très **grandes moustaches** de dragon qui ondulent,
petite crinière de flammes, yeux vifs. Design propre au jeu : seulement l'idée du petit dragon farceur, pas le
dessin d'un personnage existant.

| Compétence | PE | Effet |
|---|---|---|
| Aura protectrice | Passif | Comme tous les Drakko : aucun coup critique ne peut être généré contre lui. |
| Étincelle | Passif | Ses dés d'attaque font un **critique sur 5+**, tout le temps. |
| Saut du pétard | 3 PE | Il bondit au contact d'un ennemi à **4 cases** ou moins, en ignorant l'engagement, et l'attaque au corps à corps. |
| Griffes de lanterne | 2 PE | Sa prochaine attaque au corps à corps inflige **+2 DMG** une fois, et la condition **brûlure** si elle blesse. |
| Nuage de poudre | 2 PE | Un pétard éclate en fumée rouge : il quitte le corps à corps, devient **invisible** et gagne **+2 MOUV**. |

**Ce que j'ai fixé et que tu peux changer** : MOUV 7, CAC 1, les noms, les trois compétences actives, leurs coûts
et leurs portées.

**À coder** : rien de neuf. Le critique sur 5+ existe (Œil du chasseur d'Elowen), l'Aura protectrice aussi, le bond
au contact suivi d'une attaque aussi (Ruée de Slam), ainsi que l'invisibilité et la prochaine attaque renforcée.

## Dévian — Ymir, Tank (guerrier) ✍️ fiche de l'auteur

*Viking taillé dans la glace, couvert de runes qui brillent : il s'enferme derrière ses stalagmites et fait pleuvoir les stalactites sur ceux qui l'approchent.*

PV 30 · ARMURE 0 · DEF 3 · MOUV 3 · ATT 2 · CAC 1 · DIST 0 — **ne peut pas courir**. Taille : celle de Vanatü (le plus grand du jeu).

| Compétence | PE | Effet |
|---|---|---|
| Muraille de stalagmites | 3 PE | Une stalagmite surgit sur chaque case libre autour de vous (les 8 cases à 1 case). Chacune a **1 PV**, bloque le déplacement de tous les héros sauf vous, et ne bloque pas la vue. Elles vous protègent des attaques d'allonge 1. |
| Chute de stalactites | 3 PE | Choisissez jusqu'à **2 ennemis** à 2 cases ou moins de vous : des stalactites tombent sur eux, **-2 PV** et **immobilisation**. |
| Runes de givre | Passif | Chaque stalagmite encore debout à votre contact vous donne **+1 ARMURE**. 🆕 moteur |
| Sang glacé | Passif | Chaque fois qu'un ennemi est immobilisé par vos stalactites, vous récupérez **+2 PV**. 🆕 moteur |

**Ce que j'ai fixé et que tu peux changer** : les coûts (3 PE chacune, payés sur la réserve de l'équipe), les dégâts des stalactites (-2 PV),
la portée « 2 × 2 autour de lui » lue comme « à 2 cases ou moins », et les deux passives, que j'ai inventées
autour du gel.

**À coder** :
- La stalagmite reprend la dune de Séí : 1 PV, détruite par une attaque, bloque le passage mais pas la vue.
  Nouveau : Ymir (et lui seul) la traverse.
- Pas de course pour Ymir.
- Pas d'interface nouvelle pour viser 2 ennemis : on les choisit l'un après l'autre.
- Il a 4 compétences (les autres héros en ont 5) : choix validé par l'auteur.

## Nécro — Ernest, Assassin ✍️ fiche de l'auteur

*Rat géant d'esprit et d'os recomposés, de la taille d'un nain : il file entre les tombes, ronge tout ce qu'il mord et
ne se laisse manipuler par personne.*

PV 12 · ARMURE 0 · DEF 3 · MOUV 7 · ATT 4 · CAC 1 · DIST 0. Taille : celle d'un nain. Allure et façon
d'attaquer proches de Kraama.

| Compétence | PE | Effet |
|---|---|---|
| Insensible au charme | Passif | Aucun effet ne peut le déplacer contre son gré : ni attiré (Croc de chaîne et Ventre spectral d'Herni, Grappin de Berim…), ni repoussé, ni déplacé (Marionnette d'Alfred, Chant envoutant de Frigg…). Les autres effets de la compétence s'appliquent quand même. 🆕 moteur |
| Morsure putride | Passif | Quand il attaque, si au moins un de ses dés fait **5+** et que l'attaque blesse, la cible subit **poison**. 🆕 moteur |
| Galopade | 2 PE | Il quitte le corps à corps et gagne **+3 MOUV**. |
| Galerie d'os | 3 PE | Il se faufile sous terre et ressort sur une case libre à **4 cases** au plus, même engagé au corps à corps. |
| Ronge-os | 3 PE | Attaque au corps à corps avec **+1D ATT** qui ignore l'armure. |

**Contrairement aux autres Nécro**, il n'a pas le Voile nécrotique (la magie ennemie ignorée sur 5+). Son
« Insensible au charme » le remplace.

**Ce que j'ai fixé et que tu peux changer** : DEF 3 (celle de Kraama), MOUV 7, ATT 4, les noms, les
trois compétences actives et leurs coûts. J'ai compté le repoussé avec les déplacements forcés.

**À coder** :
- retirer le Voile nécrotique à Ernest seul ;
- « Insensible au charme » : ignorer tout déplacement forcé (attirer, repousser, déplacer) qui le vise ;
- « Morsure putride » : poison si un dé d'attaque fait 5+ et que l'attaque blesse.

## Hexapoda — Hotaru, Soutien (lumière) ✍️ fiche de l'auteur

*Luciole geisha de la Ruche d'ambre : éventail et lanterne à la main, elle signale la proie de sa lumière, attire
l'imprudent d'un faux signal et fait briller tout l'essaim au même rythme.*

PV 12 · ARMURE 1 · DEF 3 · MOUV 5 · ATT 2 · CAC 1 · DIST 6 · SORT 4.

**Apparence — luciole geisha** : silhouette fine et gracieuse de luciole ; **kimono de geisha somptueux à fleurs de
cerisier** (sakura roses et blanches sur fond nuit, fils d'or, large obi noué dans le dos) ; haute coiffure ornée
d'épingles et de fleurs, antennes qui s'en échappent ; visage pâle et lèvres rouges ; ses **élytres** sortent du kimono
comme une cape laquée ; **abdomen lumineux** vert-jaune qui luit sous l'obi. Dans **une main un éventail** (motif de
cerisiers), dans **l'autre une lanterne de papier** (*chōchin*) où brillent des lucioles ; quelques lucioles et
pétales de cerisier flottent autour d'elle. Son Faux signal est celui de la geisha qui attire sa proie.

| Compétence | PE | Effet |
|---|---|---|
| Signal | 2 PE | Elle marque un ennemi à portée jusqu'à la fin du tour de jeu : il ne peut plus être **invisible**, et les alliés gagnent **+1D ATT** contre lui. 🆕 moteur |
| Faux signal | 3 PE | Un leurre lumineux attire un ennemi à portée de **3 cases** vers elle. |
| Éclair | 2 PE | Un flash éclate autour d'elle : les ennemis à **2 cases** ou moins subissent **aveuglement**. |
| Synchronie | 3 PE | Tout l'essaim clignote au même rythme : chaque allié à portée gagne **+1D DEF** jusqu'à la fin du tour de jeu, et **+1D ATT** en plus s'il y a au moins 2 alliés à portée. 🆕 moteur |
| Toxines | Passif | Un ennemi qui la blesse au corps à corps subit **poison**. 🆕 moteur |

**À côté de Sono** : Sono aveugle déjà beaucoup (zones visées, et sa passive aveugle qui le blesse au CàC). Hotaru
aveugle seulement autour d'elle (Éclair) et sa passive empoisonne : les deux ne se doublent pas.

**Ce que j'ai fixé et que tu peux changer** : les stats, les coûts, les portées et les valeurs des cinq compétences.

**À coder** : la marque du Signal, la Synchronie (bonus selon le nombre d'alliés) et la passive Toxines. Faux signal
et Éclair existent déjà (attirer, zone autour de soi).

## Scribs — Skara, Mage (chamane) ✍️ fiche de l'auteur — deuxième série

*Chamane à tête d'ara, la seule Scribs à porter des couleurs vives. Elle grave la peau de ses alliés à l'encre rouge :
le sang versé nourrit leur force, et chaque coup d'éclat referme un peu la plaie. Son nom vient de là : Scar-ara.*

Première héroïne d'une deuxième série (un 7ᵉ héros par faction, à terme).

PV 13 · ARMURE 0 · DEF 3 · MOUV 5 · ATT 0 · CAC 1 · DIST 5 · SORT 4. Taille : celle d'Oka. Elle ne sait pas se
battre au corps à corps : tout passe par ses sorts, à distance.

**Apparence** : petite Scribs femelle à tête d'ara (gros bec crochu), grande coiffe de plumes d'ara rouge écarlate,
bleu et jaune, et de **très longs cheveux rouges qui traînent par terre dans son dos**. Tatouages et scarifications à
l'encre sur les bras, pagne à motifs, médaillons d'os, parchemins à la ceinture. Un bâton à tête de pierre gravée dans
une main, un stylet d'os trempé d'encre rouge dans l'autre. Ambiance amazone et jungle, sans quitter les Scribs
(vaudou, oiseaux, parchemins, encre).

| Compétence | PE | Effet |
|---|---|---|
| Scarification | 3 PE | Elle grave **un allié** (pas elle-même), **n'importe où sur le plateau, sans ligne de vue**. L'allié subit **saignement** et perd, au choix : **-1 PV** → **+1D** ; **-2 PV** → **+1D3 dés** ; **-3 PV** → **+1D3+1 dés** (4 au mieux). Les dés vont à la caractéristique d'attaque de son rôle, jusqu'à la fin du tour de jeu. 🆕 moteur |
| Pacte de sang | Passif | Chaque **critique** d'attaque d'un allié scarifié lui rend **+1 PV**, sans dépasser les PV perdus par sa scarification (1, 2 ou 3), jusqu'à la fin du tour de jeu. 🆕 moteur |
| Cicatrisation | 2 PE | Skara ou un allié à portée de **DIST** récupère **+1 PV** et perd le **saignement**. |
| Poupée d'encre | 3 PE | Elle pique une poupée à l'effigie d'un ennemi à portée de **DIST** : **-1 PV** et **saignement**. |
| Parade de l'ara | 2 PE | Elle déploie sa coiffe : **aveuglement** aux ennemis à **2 cases** ou moins. |

**Caractéristique renforcée par la Scarification**, selon le rôle de la cible : **ATT** pour Tank, Guerrier et
Assassin ; **TIR** pour Archer ; **SORT** pour Mage ; pour Chasseur et Soutien, **chacune de leurs attaques** (ATT, TIR,
SORT, celles qu'ils ont) : le choix se fait au moment d'attaquer.

**Règles de la Scarification** : une seule par allié et par tour de jeu ; elle ne peut pas mettre un allié KO (il doit
lui rester au moins 1 PV) ; les PV sont retirés directement, sans passer par l'armure. Le bonus ne sert que si l'allié
n'a pas encore joué ce tour-là.

**Décidé par l'auteur** : le nom, le rôle (Mage, pas Soutien), toutes les stats, le coût de 3 PE, le saignement infligé
à l'allié, la portée sans limite (c'est un bonus sur un allié, pas une attaque), le Pacte de sang sur les critiques,
Cicatrisation à +1 PV.

**Ce que j'ai fixé et que tu peux changer** : la correspondance rôle → caractéristique, les règles ci-dessus, « chaque
critique » lu comme chaque dé critique, les coûts de Cicatrisation, Poupée d'encre et Parade de l'ara, et la Parade
de l'ara elle-même (sa seule défense quand on vient la chercher).

**Dans le jeu** : codée et testée (`src/engine/skara.test.js`), avec son image, ses poses, son animation de sélection
et ses icônes : elle est jouable. Scarification est de rang I (acquise
d'office, malgré ses 3 PE) et Cicatrisation de rang II (à éveiller au palier de 3 XP, malgré ses 2 PE) : décision de l'auteur. Restent à faire : la planche d'animation de ses compétences et sa marche.

## Nalga — Toa, Soutien (axolotl) ✍️ fiche de l'auteur — deuxième série

*Axolotl resté à l'état de larve : il ne marche pas, il ondule. Il souffle dans une énorme conque et fait pousser des
barrières de corail autour des siens ; le corail protège un tour, puis éclate au nez de qui s'en approche.*

PV 13 · ARMURE 0 · DEF 3 · MOUV 4 · ATT 2 · CAC 1 · DIST 5 · SORT 0. Taille : entre Kraama et Hunapo. Premier Soutien des Nalga.

**Apparence** : axolotl larvaire, sans pieds : un corps pâle et nacré qui finit en longue queue à nageoire, enroulée
sous lui (comme tous les Nalga). Grosse tête ronde et souriante, grands yeux sombres, trois paires de branchies en
plumeau. Couleurs des deux images de référence : branchies et nageoires corail, rose saumon, lavande et turquoise sur
un corps crème. Un bâton de corail dans une main, une énorme conque sous l'autre bras.

| Compétence | PE | Effet |
|---|---|---|
| Barrière de corail | 2 PE | Il fait pousser jusqu'à **3 coraux** d'un coup, sur des cases libres à **2 cases** ou moins, où il veut. Un corail bloque le passage (pas la vue) ; Toa et ses alliés le traversent, les ennemis non. Il reste **2 tours de jeu**. Au second, il **éclate** dès qu'un ennemi est sur une case voisine : **-1 PV** à chaque ennemi voisin, **+1 PV** à chaque allié voisin. **5 coraux** en jeu au plus : au-delà, les plus anciens tombent. 🆕 moteur |
| Remous | 2 PE | Un coup de conque : un ennemi à **3 cases** ou moins est repoussé de **2 cases**. |
| Peau neuve | Passif | L'axolotl se régénère : au début de chaque tour de jeu, Toa récupère **+1 PV**. 🆕 moteur |
| Chant de la conque | 3 PE | Il souffle dans sa conque : chaque allié à **3 cases** ou moins gagne **+1D DEF** jusqu'à la fin du tour de jeu et perd **1 état**. |
| Marée de corail | 4 PE | Tous ses coraux en jeu éclatent sur-le-champ, où qu'ils soient : **-2 PV** à chaque ennemi voisin d'un corail, **+2 PV** à chaque allié voisin. 🆕 moteur |

**Décidé par l'auteur** : le nom, le rôle, l'apparence, la Barrière de corail (2 PE, 3 par lancer, 5 en jeu, 2 tours de
jeu, éclat au second tour : -1 PV ennemi, +1 PV allié).

**Ce que j'ai fixé et que tu peux changer** : les stats, les quatre autres compétences, et pour la Barrière :
- c'est **un ennemi** qui déclenche l'éclat (un allié voisin en profite, mais ne le déclenche pas) ;
- l'éclat part dès qu'un ennemi est voisin pendant le second tour, diagonales comprises, y compris s'il l'était déjà
  quand ce tour commence ;
- un corail qui n'a pas éclaté disparaît sans effet à la fin de son second tour ;
- Toa et ses alliés traversent les coraux, comme Oktav ses fosses.

**À coder** : la Barrière (durée, éclat, limite de 5), Peau neuve et la Marée de corail. Remous et le Chant de la
conque existent déjà (pousser, zone autour de soi, bonus de défense, purification).

## Elfe — Elyth, Assassin (esprit du renard) ✍️ fiche de l'auteur — deuxième série

*L'esprit du renard, après le loup, l'ours et le cerf. Il a deux visages : vif et bondissant le jour, tapi et
insaisissable la nuit. Ses lianes tiennent ses poignards à sa place, et tout ce qu'elles touchent finit empoisonné.*

PV 12 · ARMURE 0 · DEF 3 · MOUV 6 · ATT 4 · CAC 1 · DIST 0 · SORT 0 · PE 3. Taille : comme Wyrn.

**Apparence** (les trois images de référence de l'auteur) : la silhouette de l'image 3, masque de bois aux yeux
lumineux, épaulières, et deux lianes vivantes qui partent du dos et tiennent chacune un poignard ; la grande cape de
feuilles de l'image 2 ; la coiffe rousse de l'image 1, traitée en fourrure de renard (crinière, oreilles, queue à
pointe blanche). Le masque est taillé en museau de renard.

**Deux visuels**, même personnage :
- **Jour** : feuilles vert tendre et dorées, fourrure roux vif, yeux et lianes ambre doré, cape ouverte, pose bondissante ;
- **Nuit** : feuilles bleu nuit et vert sombre, fourrure roux sombre, yeux et lianes vert spectral, cape refermée, pose tapie.

**Jour et nuit sont imposés par le tour de jeu** (décision de l'auteur) : Elyth commence **de jour**, sa face la plus
mobile, puis alterne à chaque tour de jeu : jour aux tours impairs, nuit aux tours pairs. Le joueur ne choisit pas.
Elyth change de visuel et de compétences avec le tour.

| Face | Compétence | PE | Effet |
|---|---|---|---|
| Les deux | Esprit du renard | Passif | **Jour** : **+2 MOUV**. **Nuit** : **+2D DEF** (3 → 5). Ses compétences de jour ne se lancent que de jour, celles de nuit que de nuit. 🆕 moteur |
| Les deux | Lames de belladone | Passif | Chaque **critique** au corps à corps inflige **poison** à la cible. |
| Jour | Frappe éclair | 2 PE | Une attaque à la **moitié des dés d'attaque** (2D), **critique sur 4+**. 🆕 moteur |
| Jour | Bond du renard | 3 PE | Il bondit au contact d'un ennemi à **4 cases** ou moins, sans se désengager, puis l'attaque au corps à corps. |
| Nuit | Pas de velours | 2 PE | **Invisible** : il ne peut plus être ciblé jusqu'à sa prochaine activation, ou jusqu'à ce qu'il attaque (comme Marama). |
| Nuit | Lianes étrangleuses | 3 PE | Ses lianes frappent un ennemi à **2 cases** : **-2 PV**, **poison** et **immobilisation**. |
| Les deux | Crépuscule | 4 PE | Il prend l'autre face jusqu'à la fin du tour de jeu (bonus, visuel et compétences), et sa prochaine attaque de base au corps à corps de ce tour est gratuite. 🆕 moteur |

**Décidé par l'auteur** : le nom, assassin elfe, esprit du renard, les trois références visuelles, deux visuels jour et nuit,
la face imposée par le tour en commençant de jour, le poison, le jour en vivacité (mouvement, frappe éclair, critique sur 4+ à demi-dés), la
nuit en défense (+2D DEF, furtivité), l'arbre des talents à bascule.

**Ce que j'ai fixé et que tu peux changer** : les stats, les coûts, le Bond du renard, les Lianes étrangleuses, et
Crépuscule (la seule prise du joueur sur une face imposée : à garder ou à retirer).

**Ce que ça demande en plus des autres héros** :
- **images en double** : image du héros, poses, animation de sélection et animations de compétences, de jour et de nuit
  (les icônes ne sont pas doublées, chaque compétence a la sienne) ;
- **interface** : arbre des talents à bascule Jour / Nuit, habillage clair d'un côté et sombre de l'autre, et un repère
  en partie qui dit quelle face est active ce tour ;
- **moteur** : la face selon le tour de jeu, les compétences verrouillées par face, la Frappe éclair, le changement de
  visuel.

## Hexapoda — Kumado, Chasseur (punaise, acteur de kabuki) ✍️ fiche de l'auteur — deuxième série

*Punaise de théâtre : un acteur de kabuki sous une lourde carapace laquée. Il avance lentement, pose longuement, et
crache de loin un jet chimique brûlant et puant. Tout est spectacle chez lui, y compris ses sorties de scène.*

PV 12 · ARMURE 5 · DEF 4 · MOUV 3 · ATT 2 · TIR 5 · CAC 1 · DIST 5 · SORT 0 · PE 3. Taille : trapu, large, de la hauteur de Jindo.

**Portée** : classés par portée, les chasseurs sont Koav (6), Elowen (6), Nahuk (5), Galmir (4). Le troisième est
Nahuk : Kumado prend sa portée, **5**.

**Références japonaises** :
- **kamemushi** (« insecte-tortue ») : le nom japonais de la punaise, pour sa carapace en bouclier ;
- **kumadori** : le maquillage de scène du kabuki, des traits de couleur sur un visage blanc ;
- **mie** : la pose figée de l'acteur au sommet d'une scène, les yeux louchant, qui cloue le public ;
- **seri** : la trappe de scène par laquelle un acteur disparaît et reparaît ;
- **mai-ōgi** : l'éventail de danse ;
- **ryūdosui** : la pompe à bras des pompiers d'Edo (« le dragon qui crache l'eau »), en bois et bambou ; la sienne crache
  un jet chimique enflammé au lieu d'eau.

**Apparence** : un insecte avant tout, pas un humain costumé. Punaise dressée, plus large que haute : tête de punaise
(yeux composés ambre, rostre, deux longues antennes) qui porte un petit **masque de kabuki** en bois laqué blanc aux
traits de kumadori, attaché par un cordon et qui laisse voir la tête d'insecte tout autour. Grande carapace en
bouclier bien visible, ventre en plaques, six pattes de punaise à griffes, chaussées de getas comme les autres
Hexapoda. Peu de tissu : un court gilet de scène à épaules carrées et une ceinture. Sur le dos, deux réservoirs de
verre pleins d'un liquide vert, reliés par un tuyau à sa pompe-lance en bambou laqué, dont le bec fume vert. Dans
une autre patte, un éventail de danse ouvert.

| Compétence | PE | Effet |
|---|---|---|
| Aragoto | Passif | Le jeu héroïque, tout en force : s'il ne s'est **pas déplacé** pendant son activation, son attaque à distance gagne **+1D TIR**. 🆕 moteur |
| Éventail de scène | 2 PE | Il se couvre de son éventail : **+1D DEF** jusqu'à la fin du tour de jeu. |
| Trappe de scène | 2 PE | Sortie par la trappe : il disparaît et reparaît sur une case libre à **3 cases** ou moins, même engagé au corps à corps. |
| Mie | 3 PE | La pose figée : un ennemi à portée, en ligne de vue, reste saisi et subit **épuisement** (-1 PE pour son équipe). |
| Jet corrosif | 3 PE | Une attaque à distance. Si elle fait au moins un **critique**, la cible subit **poison** et **brûlure**. 🆕 moteur |
| Nuage de punaise | 4 PE | Il vide ses réservoirs : sur une **ligne de 4 cases** devant lui, chaque ennemi perd **-2 PV** et subit **brûlure**. |

**Décidé par l'auteur** : le nom (Kumado, de « kumadori », le maquillage de scène), Hexapoda, punaise, acteur de kabuki, chasseur au lance-flammes chimique à réservoirs, grosse
carapace, PV 12, ARMURE 5, DEF 4, MOUV 3, TIR 5, allonge 1, la portée du troisième chasseur, l'éventail qui donne
+1D DEF, une compétence qui impose l'épuisement, une attaque dont le critique impose poison et brûlure, l'art du
spectacle pour tromper l'ennemi.

**Ce que j'ai fixé et que tu peux changer** : ATT 2 et PE 3, les
noms et les coûts, et trois ajouts de ma part :
- **Trappe de scène** : c'est ma réponse à « tromper l'ennemi » et à sa lenteur, il s'éclipse au lieu de marcher ;
- **Aragoto** : un passif qui récompense le fait de rester planté, cohérent avec ses 3 de mouvement ;
- **Nuage de punaise** : son ultime, le grand jet en ligne.

**Codé** (caché des menus tant que ses images manquent) : Aragoto et l'effet sur critique du Jet corrosif étaient à écrire ; le reste existait déjà (bonus de défense, téléportation
courte, état à distance, zone en ligne).

## Nain — Korso, Chasseur (nain pirate) ✍️ fiche de l'auteur — deuxième série

*Corsaire des clans : un nain qui a quitté la montagne pour la mer. Sabre dans une main, pistolet dans l'autre, une
perruche sur l'épaule, il fait les deux moyennement mais ne rate jamais un butin : il vole jusqu'aux compétences
de ses adversaires.*

PV 15 · ARMURE 0 · DEF 3 · MOUV 4 · ATT 4 · TIR 4 · CAC 1 · DIST 4 · SORT 0 · PE 3. Taille : celle de Merlo.

**Noms proposés** : **Korso** (de « corsaire », nom de travail), Brakk, Morgar, Tafia (le rhum des marins), Galior
(de « galion »).

**Apparence** : nain trapu, grosse barbe sombre, tricorne à plume, **cache-œil**, long manteau de corsaire **sans
manches** ouvert sur une tunique à tête de mort. Bras nus tatoués de **têtes de mort**, longs gants de cuir qui
montent jusqu'aux coudes. Sabre d'abordage dans une main, pistolet à silex dans l'autre. Une petite **perruche**
turquoise sur l'épaule. Ni jambe de bois ni crochet : de belles bottines de cuir à revers.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Sabre et pistolet | Passif | — | S'il tire puis frappe au corps à corps dans la même activation (ou l'inverse), la **seconde attaque gagne +1D**. 🆕 moteur |
| Pied marin | Passif | — | Il ne peut pas être **repoussé** ni déplacé par un ennemi. |
| Pillage | I | celui de la compétence volée | Il vole un butin : il choisit un ennemi **à portée de tir** (sa portée, 4 cases de base), en vue, et **une de ses compétences actives éveillées**, puis la lance aussitôt comme si c'était la sienne, **au même coût en PE que chez l'adversaire**. Le rang volé ne dépasse jamais **le plus haut rang que Korso a lui-même éveillé**. Une fois par activation. 🆕 moteur |
| Supplice de la planche | II | 3 PE | À la pointe du sabre : un ennemi au contact perd **-2 PV** et recule de **2 cases**. |
| Abordage | II | 3 PE | Il bondit sur un ennemi à **3 cases** ou moins et le frappe au corps à corps, avec **+1D**. |
| Barre toute ! | III | 4 PE | Il fait tourner la barre : chaque ennemi à **2 cases** ou moins perd **-2 PV** et est repoussé de **2 cases**. |

**Le Pillage en détail** :
- Korso n'a que son rang I : il ne vole que des compétences de rang I. Un rang II éveillé chez lui : rang I ou II.
  Son rang III éveillé : n'importe quel rang.
- Il ne vole que ce que la cible a **déjà éveillé**, jamais un passif.
- La compétence volée se joue avec **ses** caractéristiques à lui (ses dés, sa portée) et ne dure que cette action.
- Coût : le Pillage lui-même ne coûte rien ; Korso paie exactement le coût en PE de la compétence volée
  (décidé par l'auteur).
- Certaines compétences ne se volent pas, parce qu'elles reposent sur un état propre à leur héros : les sprits de
  Wyrn et son double, les coraux de Toa, les fosses d'Oktav, les faces d'Elyth (Crépuscule). La liste sera fixée au
  codage.

**Décidé par l'auteur** : Nain, pirate, chasseur de courte portée, équipement (sabre, pistolet, perruche, cache-œil,
tatouages tête de mort, longs gants, bottines, ni jambe de bois ni crochet), PV 15, ARMURE 0, ATT 4, TIR 4, DEF 3,
MOUV 4, allonge 1, portée 4, le vol d'une compétence limité par ses propres rangs et payé au coût de la compétence volée, une compétence au sabre à -2 PV
nommée d'après la planche, une compétence autour de la barre, 1 à 2 passifs, un rang I, deux rangs II, un rang III.

**Ce que j'ai fixé et que tu peux changer** : PE 3, les noms, les coûts, les deux passifs, Abordage, le recul du
Supplice de la planche, et l'effet de Barre toute !.

**À coder** : Sabre et pistolet, et surtout le Pillage (lancer la compétence d'un autre héros). Le reste existe déjà.

## Nécro — Amanda, Chasseuse (tireuse d'élite à la bougie) ✍️ fiche de l'auteur — deuxième série

*Vampire tireuse d'élite des Nécros. Elle tue de très loin, au fusil à lunette, une bougie à flamme rose fixée sous le
canon en guise de baïonnette. De près, elle ne vaut plus rien : elle ne peut pas tirer sur un ennemi trop proche et
doit reculer sans cesse. Tout son jeu est le sang-froid du tireur embusqué.*

PV 12 · ARMURE 0 · DEF 3 · MOUV 4 · ATT 2 · TIR 6 · CAC 1 · DIST 6 · SORT 0 · PE 3. Taille : celle d'Alfred.

**Apparence** : femme vampire mince aux hanches marquées. Grand chapeau de sorcière pointu qui cache le haut de son
visage, une bande de cartouches de mitrailleuse enroulée autour ; on ne voit que deux reflets rose vif à la place des
yeux et un sourire aux canines de vampire. Très longue chevelure ondulée, blanche à la racine et rose vif aux pointes.
Long imperméable croisé à boutons, ceinturé, vert-gris sombre. Bottines noires à lacets. Long fusil à lunette, avec
une bougie de cire qui coule fixée sous le bout du canon, à la flamme et à la fumée rose vif.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Ligne de mire | Passif | — | Elle **ne peut pas tirer** sur un ennemi à **2 cases ou moins** d'elle (attaque à distance et compétences de tir). 🆕 moteur |
| Sang-froid | Passif | — | Si **aucun ennemi** n'est à **3 cases ou moins** d'elle quand elle tire, son tir fait un critique sur **5 ou 6**. 🆕 moteur |
| Mèche courte | I | 1 PE | Elle **recule** : elle se déplace de **2 cases**, même engagée au corps à corps, sans subir d'attaque. |
| Flamme témoin | I | 2 PE | Elle allume un ennemi à portée : jusqu'à la fin du tour de jeu, **ses tirs contre lui gagnent +1D**. |
| Pluie de cire | II | 3 PE | Elle fait pleuvoir la cire sur **3 zones de 2 × 2 cases**, à **6 cases** ou moins : chaque ennemi touché perd **-1 PV** et **-2 MOUV** jusqu'à la fin du prochain tour de jeu (la cire fige). Un ennemi sous plusieurs zones n'est touché qu'une fois. 🆕 moteur |
| Souffle retenu | II | 3 PE | Un tir posé, avec **+2D**. Elle ne peut le lancer que si elle **ne s'est pas déplacée** pendant cette activation. |
| Veillée funèbre | III | 4 PE | Le tir de la vampire : un tir qui fait un critique sur **4, 5 ou 6**, et elle **récupère 1 PV par critique**. 🆕 moteur |

**Décidé par l'auteur** : Nécro, femme, Amanda, chasseuse tireuse d'élite, apparence (chapeau de sorcière à bande de
cartouches, visage caché, yeux et cheveux rose vif, canines de vampire, imperméable, bottines noires, fusil à lunette,
bougie-baïonnette à fumée rose), impossible de tirer sur un ennemi à 2 cases ou moins, pluie de cire sur 3 zones de
2 × 2 cases à 6 cases, PV 12, ARMURE 0, ATT 2, TIR 6, DEF 3, MOUV 4, allonge 1, portée 6, noms autour des bougies.

**Ce que j'ai fixé et que tu peux changer** : PE 3, tous les noms, les coûts et les rangs, le passif Sang-froid, Mèche
courte, Flamme témoin, Souffle retenu, Veillée funèbre, et l'effet exact de la Pluie de cire (-1 PV et -2 MOUV).
Comme tous les Nécros, elle a aussi le passif d'armée Voile nécrotique.

**À coder** : Ligne de mire, Sang-froid, les trois zones de la Pluie de cire, et le soin par critique de Veillée
funèbre. Le reste existe déjà.

## Ce que chaque héros demande ensuite

1. **Jeu** : la fiche dans `HerosData.json`, la présentation dans `herosLore.js`, les compétences dans
   `skillDefs.js` (+ les passives 🆕), leurs effets visuels, et des tests.
2. **Écran de sélection** : il est fait pour 5 héros par faction ; il faudra placer le 6ᵉ.
3. **Images** (comme les 50 autres) : la planche de sélection, les poses (repos, préparation, frappe,
   blessé, KO, 5 pas de marche), les animations des 5 compétences, et le portrait.
