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

**Apparence** : vautour maigre au cou déplumé, plumes sombres en haillons de sorcier des marais, regard patient ;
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

## Ce que chaque héros demande ensuite

1. **Jeu** : la fiche dans `HerosData.json`, la présentation dans `herosLore.js`, les compétences dans
   `skillDefs.js` (+ les passives 🆕), leurs effets visuels, et des tests.
2. **Écran de sélection** : il est fait pour 5 héros par faction ; il faudra placer le 6ᵉ.
3. **Images** (comme les 50 autres) : la planche de sélection, les poses (repos, préparation, frappe,
   blessé, KO, 5 pas de marche), les animations des 5 compétences, et le portrait.
