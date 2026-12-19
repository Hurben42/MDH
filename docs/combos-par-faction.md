# Combos par faction et analyse des derniers héros

Document du 15 décembre 2026.

## 1. Ce que contient ce document

Ce document propose, pour chacune des 12 factions, les trois combos les plus forts repérés à la lecture des fiches, puis une analyse des neuf derniers héros ajoutés au jeu. Les sections 4 et 5 donnent les limites et les chiffres du simulateur.

Sources :

- `docs/competences.md` pour l'effet réel de chaque compétence (colonnes « En jeu » et « Note »). C'est la référence de tout ce qui suit.
- `src/data/HerosData.json` pour les caractéristiques et les rangs.
- `src/engine/` pour les passifs d'armée et pour vérifier les interactions que la fiche ne tranche pas. Quand une vérification vient du code, le fichier est cité.
- Une série de simulation lancée pour ce document : 540 parties jouées par l'IA contre elle-même (`node scripts/sim/run.mjs`, graine 7), dont 533 exploitables. Voir la section 5.

Limites :

- Les combos sont établis à la lecture des fiches et du code. Aucun n'a été joué à la main.
- Les chiffres du simulateur mesurent ce que l'IA sait faire d'un héros, pas ce que vaut le héros. Ils ne sont jamais une vérité d'équilibrage. La section 4 liste les héros que l'IA joue mal.
- La série devait compter 1200 parties. Elle a été arrêtée à 540 parce que la machine était saturée et que le rythme tombait sous une partie par seconde. Un héros n'apparaît donc que dans 17 à 58 parties : à 30 parties, la marge d'erreur est d'environ 18 points.
- Deux changements du 15 décembre sont postérieurs à une partie de la série, qui ne les reflète donc pas entièrement : l'IA sait désormais lever et replacer les invocations de Félix, et treize héros sont de taille « imposant » (ils bloquent toutes les lignes de vue) : Ymir, Hönur, Grim, Kalha, Wyrn, Vivécorce, Akito, Algol, Vanatü, Onu, Herni, Kuntur et Kifaru. Les combos qui tirent ou lancent un sort par-dessus un de ces héros sont à relire.
- `docs/rapport-equilibrage.md` est cité une fois à titre de comparaison. Il date du 9 décembre 2026 et porte sur 10 factions de 5 héros : il est ancien.

### Règles rappelées pour lire les combos

- Une équipe compte 3 héros de la même faction. Un combo cite donc au plus 3 héros.
- L'équipe dispose de 10 PE par tour de jeu, en pot commun. Une attaque de base coûte 1 PE. Le total de chaque combo est comparé à ce budget.
- Chaque compétence se lance une fois par activation. Les bonus sur soi durent jusqu'à la fin du tour de jeu.
- Dés d'attaque : 4 et 5 touchent et peuvent être parés, 6 est un critique que la défense ne pare pas. Une compétence qui fait « critiquer sur 4+ » rend donc toutes les touches imparables.
- « -X PV » sans jet d'attaque est une perte directe : ni la défense ni l'armure ne la réduisent.
- Rangs : une compétence de rang I est acquise au départ. Le rang II demande un point d'éveil, gagné à 3 XP. Le rang III demande le point gagné à 6 XP. Un troisième point arrive à 10 XP. Un critique rapporte 1 XP, une élimination 3 XP, et 3 orbes achètent 1 XP. Un héros n'a donc qu'un seul rang II avant 6 XP : un combo qui demande deux compétences de rang II sur le même héros ne sort qu'en milieu de partie.
- L'ordre d'activation compte : le héros qui pose le bonus ou l'état doit jouer avant celui qui en profite.

Chaque combo indique son coût en PE, les rangs à éveiller, l'effet réel repris de `docs/competences.md`, et la parade adverse. La mention « à confirmer » signale une interaction que ni la fiche ni le code lu ne garantissent.

## 2. Top 3 des combos par faction

### Scribs

Identité : des sorciers vaudous scribes qui frappent de loin, posent des états et sacrifient leurs propres PV pour gagner des dés ; le Cycle de l'oiseau leur donne un petit bonus différent à chaque tour de jeu.

**1. Verdict scarifié**

- Héros et compétences : Skara (Scarification, Pacte de sang), Oka (Verdict gravé, Coupe-papier).
- Déroulé :
  1. Skara joue d'abord et lance Scarification sur Oka avec l'entaille à -3 PV. Oka gagne 2 à 4 dés d'attaque jusqu'à la fin du tour de jeu et saigne.
  2. Oka va au contact et lance Verdict gravé : attaque à +2 dés, critique sur 5+.
  3. Oka enchaîne Coupe-papier, une attaque qui ignore l'armure, puis son attaque de base.
- Coût : 3 + 4 + 2 + 1 = 10 PE, sur un seul tour. Sans Coupe-papier, 8 PE.
- Rangs : Scarification et Coupe-papier sont de rang I. Verdict gravé est de rang III (Oka à 6 XP). Avant cela, la version Scarification, Coupe-papier, attaque de base coûte 6 PE et ne demande aucun éveil.
- Pourquoi ça marche : la Scarification vaut sur tout le plateau, sans ligne de vue, et ses dés s'ajoutent à l'ATT d'un Assassin pour tout le tour : les trois attaques d'Oka en profitent. Verdict gravé part donc à 8 à 10 dés avec critique sur 5+. Le Pacte de sang rend 1 PV à Oka par critique, dans la limite des PV de l'entaille.
- Parade : Oka n'a que 12 PV et aucune armure, moins 3 PV après l'entaille, et il saigne. Le tuer ou l'immobiliser avant son activation fait perdre les 3 PE de Skara.

**2. Point final**

- Héros et compétences : Blac (Biffure, Rature, Point final), Kujom (Vol plané).
- Déroulé :
  1. Kujom lance Vol plané sur la cible : -3 PV et -3 MOUV.
  2. Blac lance Biffure sur la même cible : -2 dés de DEF jusqu'à la fin du tour de jeu.
  3. Blac l'attaque à la magie (6 dés de SORT). La Rature fait relancer une bonne défense adverse.
  4. Dès que la cible est à 4 PV ou moins, Blac lance Point final : elle est mise KO, quelle que soit son armure.
- Coût : 3 + 2 + 1 + 4 = 10 PE. Sans Kujom, 7 PE.
- Rangs : Biffure est de rang I, Vol plané de rang II, Point final de rang III (Blac à 6 XP).
- Pourquoi ça marche : Point final ne lance aucun dé et ignore l'armure. Il suffit d'amener la cible à 4 PV, et tout le reste du combo sert à cela, à 6 cases de distance.
- Parade : soigner la cible au-dessus de 4 PV, couper la ligne de vue, ou tomber sur Blac, qui n'a que 10 PV, 2 dés de DEF et aucune attaque au corps à corps. Une cible invisible ne peut pas être visée.

**3. Sifflement du condor et volée**

- Héros et compétences : Kuntur (Sifflement du condor, Grande envergure), Kujom (Oeil du faucon), Koav.
- Déroulé :
  1. Kuntur avance (7 de MOUV) et lance Sifflement du condor : tous les ennemis à 4 cases ou moins perdent 3 points d'armure jusqu'à la fin du tour de jeu.
  2. Kuntur ouvre Grande envergure sur la zone où se tiennent ses tireurs.
  3. Kujom lance Oeil du faucon (+2 dés de tir) et tire à 5 dés. Koav tire à son tour.
- Coût : 3 + 2 + 2 + 1 + 1 = 9 PE, sur un seul tour.
- Rangs : tout est de rang I.
- Pourquoi ça marche : l'armure absorbe les dégâts des attaques avant les PV. Le Sifflement en retire 3 points à plusieurs ennemis à la fois, pour toutes les attaques du tour. La Grande envergure détourne ensuite vers Kuntur, sur 3+, les tirs et attaques magiques qui visent les alliés couverts, à la moitié de leurs dés.
- Parade : ce combo ne vaut que contre une équipe en armure (Nalga, Gnome, Hexapoda). L'armure revient à la fin du tour. Kuntur perd sa couverture dès qu'il bouge, et les dégâts directs des compétences ne sont pas détournés.

### Nalga

Identité : une faction de corps à corps, lourde en armure, qui regroupe les ennemis par des courants et des coraux puis les use en zone ; elle n'a ni tireur ni chasseur, et c'est voulu.

**1. Ressac et Donnant donnant**

- Héros et compétences : Onu (Bulle d'air, Ressac), Vanatü (Donnant donnant, Frappe du sol).
- Déroulé :
  1. Onu pose une Bulle d'air à 4 cases ou moins, à côté de Vanatü.
  2. Onu lance Ressac sur cette bulle : chaque ennemi à 4 cases ou moins d'elle est tiré de 3 cases vers elle. Ceux qui finissent dedans perdent 1 PV et sont immobilisés sur 4+.
  3. Vanatü lance Donnant donnant : -2 PV à chaque ennemi à 2 cases ou moins, et chaque allié de la zone récupère le total des PV perdus par les ennemis.
  4. Vanatü attaque : sa Frappe du sol touche tous les ennemis à son allonge, chacun avec son jet.
- Coût : 2 + 2 + 4 + 1 = 9 PE, sur un seul tour.
- Rangs : Bulle d'air et Ressac sont de rang I. Donnant donnant est de rang II (Vanatü à 3 XP). Avant cela, Aata peut conclure avec Saccageur (2 PE, rang I), qui blesse aussi les alliés.
- Pourquoi ça marche : la faction manque de portée et de vitesse (Vanatü a 2 de MOUV). Le Ressac amène les ennemis à elle, sans ligne de vue, et les regroupe pour les zones de Vanatü.
- Parade : les héros que rien ne déplace (Brumin, Korso, Ernest, un autre Onu) ne bougent pas. Garder plus de 4 cases entre ses héros et la bulle. La bulle n'a pas de PV : on ne la détruit pas.

**2. Marée de corail**

- Héros et compétences : Toa (Barrière de corail, Remous, Marée de corail), Tavaké (Suggestion).
- Déroulé :
  1. Toa s'approche à 3 cases d'un ennemi et pose ses 3 coraux sur des cases libres voisines de cet ennemi.
  2. Dans la même activation, Toa lance Marée de corail : tous ses coraux éclatent, -2 PV à chaque ennemi par corail voisin, +1 PV à chaque allié par corail voisin.
- Coût : 2 + 4 = 6 PE, sur un seul tour, pour jusqu'à -6 PV directs sur un ennemi entouré de trois coraux.
- Rangs : Barrière de corail est de rang I. Marée de corail est de rang III (Toa à 6 XP), ce qui est long pour un Soutien à 2 dés d'ATT.
- Version sans éveil, sur deux tours : Barrière de corail au tour N (2 PE). Au tour N+1 les coraux sont armés et éclatent dès qu'un ennemi est sur une case voisine (-1 PV par corail). Remous de Toa (2 PE, repousse de 2 cases) ou Suggestion de Tavaké (3 PE, rang I, déplace la cible de 2 cases) y jettent un ennemi.
- Pourquoi ça marche : la note du moteur précise que la Marée compte « par corail voisin ». Les coraux bloquent aussi le passage des ennemis, pas celui des Nalga.
- Parade : un corail n'a que 1 PV. Une attaque adverse réussie ou des dégâts de zone le brisent sans le faire éclater. Il faut donc casser les coraux avant l'activation de Toa, ou ne pas rester à côté.

**3. Saut brutal et Bain de sang**

- Héros et compétences : Hunapo (Saut brutal, Bain de sang).
- Déroulé :
  1. Hunapo lance Saut brutal : bond de 3 cases par-dessus les obstacles, les ennemis voisins de l'arrivée saignent.
  2. Il lance Bain de sang : -2 PV, -2 MOUV et saignement à chaque ennemi à son allonge (2 cases). Hunapo est alors immobilisé avec -1 dé de DEF.
  3. Il attaque à 5 dés.
- Coût : 3 + 3 + 1 = 7 PE, sur un seul tour.
- Rangs : les deux compétences sont de rang II. Il faut donc deux points d'éveil, soit Hunapo à 6 XP. Avec un seul point, garder Bain de sang et approcher avec Rage (2 PE, rang I).
- Pourquoi ça marche : Hunapo n'a que 2 de MOUV. Le Saut règle ce défaut, et le Bain de sang frappe sans jet tout ce qui est à 2 cases. Placé après le Ressac d'Onu, il touche tout le groupe.
- Parade : Hunapo finit immobilisé, avec 2 dés de DEF. C'est le moment de le frapper, ou de s'éloigner de 3 cases : il ne suivra pas.

### Nain

Identité : une faction complète et solide, qui fait saigner et brûler, et dont les soutiens transforment les guerriers à 6 dés d'ATT en machines à critiques.

**1. Tournée générale**

- Héros et compétences : Merlo (Tournée générale), Thorak, Frym (Sang bouillant).
- Déroulé :
  1. Merlo se place sur une case voisine de Thorak et de Frym, puis lance Tournée générale. La compétence reste utilisable après une course.
  2. Thorak attaque : 6 + 1 = 7 dés, critique sur 4+.
  3. Frym attaque : 6 + 1 = 7 dés, critique sur 4+, et 9 dés s'il est à 7 PV ou moins.
- Coût : 2 + 1 + 1 = 4 PE, sur un seul tour.
- Rangs : tout est de rang I.
- Pourquoi ça marche : la Tournée donne +1 dé d'ATT aux alliés voisins jusqu'à la fin du tour de jeu et fait critiquer leur prochaine attaque sur 4+. Chaque dé réussi devient un critique, que la défense ne pare pas. Chaque critique vaut aussi 1 XP : le combo éveille Thorak et Frym très vite.
- Parade : les trois Nains doivent être collés au moment de la Tournée. Une zone de dégâts les punit, et repousser Merlo ou un guerrier avant l'activation de Merlo casse le combo. Les Drakko ne subissent pas les critiques : contre eux, les dés ne sont que des touches simples.

**2. Braise et Trempe**

- Héros et compétences : Brenna (Souffle de braise, Trempe), Baldur (Pétarade) ou Frym (Souffle du balrog).
- Déroulé :
  1. Brenna lance Souffle de braise sur une ligne de 3 cases : -2 PV à chaque héros touché, et brûlure sur 3+.
  2. Elle lance Trempe sur un ennemi qui brûle : -2 PV, et -2 PV de plus parce qu'il brûle.
- Coût : 2 + 4 = 6 PE, sur un seul tour, pour -6 PV directs si la brûlure a pris (deux chances sur trois), -4 PV sinon.
- Rangs : Souffle de braise est de rang I. Trempe est de rang III (Brenna à 6 XP).
- Variante sûre : Baldur ouvre avec Pétarade (3 PE, rang II, -2 PV et brûlure sans jet), ou Frym avec Souffle du balrog (4 PE, rang III, -3 PV et brûlure). Brenna conclut avec Trempe : -6 PV pour 7 PE, ou -7 PV pour 8 PE.
- Pourquoi ça marche : tout est en dégâts directs, sans jet de défense et sans armure. La brûlure est posée puis consommée dans la même activation : l'adversaire n'a pas le temps de retirer l'état.
- Parade : le Souffle de braise ne porte qu'à 3 cases et touche aussi les alliés. Brenna n'a pas d'armure et ne frappe qu'à 2 dés au corps à corps. Les Nécro ont le Voile nécrotique (6+) contre la magie.

**3. Grand cru**

- Héros et compétences : Merlo (Cadavre de bouteille, Main-crochet, Vendange, Grand cru).
- Déroulé :
  1. Merlo lance Cadavre de bouteille à 3 cases : -1 PV et saignement.
  2. Il va au contact et attaque à 5 dés. Sa Main-crochet fait saigner sur 4+ et, si elle réussit, la Vendange rend 1 PE à l'équipe.
  3. Il lance Grand cru sur la cible qui saigne : -3 PV, et Merlo récupère 3 PV.
- Coût : 2 + 1 + 4 = 7 PE, 6 PE si la Vendange se déclenche.
- Rangs : Cadavre de bouteille est de rang I. Grand cru est de rang III (Merlo à 6 XP).
- Pourquoi ça marche : la bouteille garantit le saignement qu'exige Grand cru. Le combo retire 4 PV directs, ajoute une attaque à 5 dés, et rend 3 PV à un assassin qui n'a pas d'armure.
- Parade : Merlo doit finir au contact, avec 3 dés de DEF et 0 armure. Le repousser ou l'immobiliser après la bouteille suffit.
- À noter : Baldur seul offre une alternative simple à 6 PE, Tir frénétique puis Combustion (rang II) puis tir à 5 dés, avec +1 dégât sur chaque dé réussi, +1 dégât une fois et un dé raté relancé.

### Kawap

Identité : des mages de zone protégés par un tank et portés par des auras de soutien ; la faction joue le vent, la brume et le placement, et n'a pas de tireur, ce qui est voulu.

**1. Rayon brûlant amplifié**

- Héros et compétences : Kaliana (Rayon brûlant, Afflux de mana, Totem ancestral, Planté totémique), Krimah (Bouclier vivant).
- Déroulé :
  1. Kaliana avance à 2 cases ou moins de plusieurs ennemis, Krimah sur une case voisine d'elle.
  2. Elle lance Rayon brûlant : -1 PV à chaque ennemi à 2 cases ou moins, porté à -3 PV par l'Afflux de mana.
  3. Elle attaque à la magie (5 dés de SORT), avec les +2 dégâts de l'Afflux si l'attaque blesse.
- Coût : 2 + 1 = 3 PE, sur un seul tour.
- Rangs : tout est de rang I. Le Planté totémique (3 PE, rang II) ajoute un totem d'eau : +1 dé de SORT pour elle et ses alliés à 2 cases.
- Pourquoi ça marche : l'Afflux de mana donne +2 dégâts à chaque ennemi touché par ses sorts de dégâts. Le code l'ajoute bien aux dégâts directs du Rayon brûlant (`applyEffects`, `src/engine/skills.js`). Pour 2 PE, c'est la zone de dégâts la plus rentable du jeu. Le Totem ancestral la fait reculer toute seule après une attaque au corps à corps, et Krimah annule sur 5+ les attaques qui la visent.
- Parade : Kaliana n'a que 13 PV et aucune armure. Il faut la viser au tir avant son activation, ou garder ses héros à plus de 2 cases les uns des autres. Les Nécro ont le Voile nécrotique.

**2. Chasse dans la brume**

- Héros et compétences : Wakinya (Brume, Grande brume), Nahuk (Traqueur, Lance des tempêtes, Esprit du vent).
- Déroulé :
  1. Wakinya lance Brume sur la zone de Nahuk : sur 4+, Nahuk devient invisible. La Grande brume le fait sans jet, sur 4 × 4 cases.
  2. Nahuk, invisible, lance Lance des tempêtes : attaque à distance à +2 dégâts, et le Traqueur ajoute +1 dé et +1 dégât.
- Coût : 2 + 3 = 5 PE avec la Brume, 4 + 3 = 7 PE avec la Grande brume, sur un seul tour.
- Rangs : Brume est de rang I, Lance des tempêtes de rang II, Grande brume de rang III. Sans éveil, Brume puis tir de base (3 PE) donne déjà 5 dés et +1 dégât.
- Pourquoi ça marche : le Traqueur vaut pour toute attaque lancée en étant invisible, de base ou par compétence (vérifié dans `attackDice`, `src/engine/combat.js`). Nahuk tire donc à 5 dés avec +3 dégâts, et repousse la cible de 2 cases si elle est blessée. Les autres Kawap pris dans la brume ne peuvent plus être ciblés jusqu'à leur prochaine attaque.
- Parade : la Brume simple échoue une fois sur deux et les PE sont perdus. Tout ce qui révèle un invisible annule le combo : Signal de Hotaru, Flamme témoin d'Amanda, Sonar de Tavaké, Oreilles dressées de Kito, Pas de l'ombre de Kraama.

**3. Roulement final sur Krimah**

- Héros et compétences : Komoh (Cadence, Roulement final), Krimah (Brise-armure).
- Déroulé :
  1. La Cadence monte d'un cran par tour de jeu : il faut attendre le tour 3 pour avoir 3 crans.
  2. Komoh joue avant Krimah et lance Roulement final sur lui : Krimah pourra frapper deux fois au corps à corps pendant son activation.
  3. Krimah lance Brise-armure sur un ennemi voisin : toute son armure est retirée jusqu'à la fin du tour de jeu.
  4. Krimah attaque deux fois à 5 dés.
- Coût : 5 + 3 + 1 + 1 = 10 PE, sur un seul tour. La seconde attaque est une attaque de base normale : le code rouvre seulement le droit d'attaquer (`src/engine/game.js`), son coût de 1 PE est donc supposé et reste à confirmer en partie.
- Rangs : Roulement final est de rang III (Komoh à 6 XP, ce qui est long pour un Soutien à 3 dés d'ATT). Les compétences de Krimah sont toutes de rang I.
- Pourquoi ça marche : c'est le seul moyen du jeu de donner deux attaques de base à un allié. Sur une cible sans armure, deux attaques à 5 dés valent une élimination probable d'un héros déjà entamé.
- Parade : chaque critique subi par Komoh fait retomber la Cadence d'un cran. Le Roulement la fait retomber de 2 crans. L'allié doit ne pas avoir encore joué : forcer Krimah à s'activer tôt, ou sortir de son contact.

### Gnome

Identité : des machines lentes et blindées, avec les meilleurs tireurs lourds du jeu et un soutien, Zefyn, qui déplace les pièces et prépare le terrain.

**1. Échange piégé**

- Héros et compétences : Zefyn (Échange), Duna (Droit dans les yeux, Double lame), Berim (Coup de tête, Rage au ventre).
- Déroulé :
  1. Zefyn se place sur une case voisine de Duna et de Berim, à 3 cases ou moins d'un ennemi en vue.
  2. Il lance Échange sur cet ennemi : ils changent de place, et l'ennemi arrive engagé avec Duna et Berim.
  3. Duna lance Droit dans les yeux (immobilisation) et attaque à 4 dés, avec deux dés ratés relancés.
  4. Berim lance Coup de tête (-1 PV et saignement) et attaque.
- Coût : 3 + 1 + 1 + 2 + 1 = 8 PE, sur un seul tour.
- Rangs : tout est de rang I.
- Pourquoi ça marche : les Gnomes de mêlée sont lents (3 et 4 de MOUV). L'Échange leur livre la cible, sans jet, et l'engage aussitôt avec les alliés voisins.
- Parade : Zefyn se retrouve à la place de l'ennemi, donc souvent au milieu de l'équipe adverse, avec 14 PV. Les héros que rien ne déplace y résistent. L'Échange est interdit avec l'allié qui porte la bannière, et quand Zefyn la porte.

**2. Caisse de visée et Détermination sanglante**

- Héros et compétences : Zefyn (Caisse larguée), Muryn (Détermination sanglante), Brumin.
- Déroulé :
  1. Zefyn largue une caisse de visée à 2 cases ou moins de Muryn et de Brumin : +1 dé au tir.
  2. Muryn lance Détermination sanglante puis tire : 5 + 1 = 6 dés, +2 dégâts sur chaque dé réussi.
  3. Brumin tire à 6 + 1 = 7 dés.
- Coût : 2 + 4 + 1 + 1 = 8 PE le premier tour. La caisse reste : 6 PE les tours suivants.
- Rangs : Caisse larguée est de rang I. Détermination sanglante est de rang III (Muryn à 6 XP).
- Pourquoi ça marche : « +2 dégâts sur chaque dé réussi » multiplie par trois la valeur de chaque dé de Muryn. La caisse ajoute un dé à tous les tireurs voisins et ne disparaît pas.
- Parade : Muryn ne porte qu'à 4 cases. Une attaque au corps à corps ou une zone de dégâts directs brise la caisse, qui explose (-1 PV autour). L'aveuglement ramène la portée d'un tireur à zéro.

**3. Bombe à retardement**

- Héros et compétences : Zefyn (Bombardement), Groum (Flaque gluante) ou Duna (Droit dans les yeux).
- Déroulé :
  1. Tour N : Zefyn marque en secret une zone de 3 × 3 cases à 5 cases au plus. L'adversaire ne la voit pas.
  2. Tour N+1 : Groum lance Flaque gluante (immobilisation sur 2 × 2 cases) sur les ennemis entrés dans la zone, ou Duna en fige un avec Droit dans les yeux.
  3. Zefyn largue la bombe pendant son activation, gratuitement : -3 PV et brûlure à tout héros de la zone.
- Coût : 4 PE au tour N, puis 1 à 2 PE au tour N+1. Combo sur deux tours.
- Rangs : Bombardement est de rang III (Zefyn à 6 XP). Flaque gluante est de rang II, Droit dans les yeux de rang I.
- Pourquoi ça marche : la zone est secrète et la bombe ne coûte rien le tour où elle tombe. Posée sur un passage obligé (bannière, orbe), elle laisse 10 PE libres au tour N+1.
- Parade : la bombe touche aussi les alliés et Zefyn lui-même. Elle est perdue si Zefyn est mis hors de combat. Contre un Zefyn à 6 XP, ne pas regrouper ses héros.

### Elfe

Identité : une faction mobile, sans armure, dont les soutiens ajoutent des dés et des dégâts à un attaquant choisi ; elle gagne par un gros tour bien préparé.

**1. Ours en chasse**

- Héros et compétences : Malfuri (Enraciner, Métamorphose, Venin), Elowen (Appel de la meute), Nerdaël (Aura naturelle).
- Déroulé :
  1. Elowen lance Appel de la meute sur Malfuri : +1 dé d'ATT jusqu'à la fin du tour de jeu.
  2. Malfuri lance Enraciner sur un ennemi à 5 cases ou moins : immobilisation.
  3. Il lance Métamorphose : +2 PV, +2 dés d'ATT et +1 dégât sur chaque dé réussi.
  4. Il attaque à 3 + 2 + 1 = 6 dés. L'Aura naturelle de Nerdaël ajoute +1 dégât s'il est à 4 cases d'elle. Le Venin empoisonne sur 4+.
- Coût : 2 + 1 + 4 + 1 = 8 PE, sur un seul tour.
- Rangs : Appel de la meute et Enraciner sont de rang I. Métamorphose est de rang II (Malfuri à 3 XP). À 6 XP, l'Âme de l'ours (rang III, passive) ajoute 1 dé permanent et le critique sur 5+.
- Pourquoi ça marche : tous les bonus s'additionnent sur une seule attaque, et la cible immobilisée ne peut pas fuir un tank à 2 cases d'allonge qui se soigne à chaque activation.
- Parade : l'Absorption de Wezen retire tous les bonus du moment. Immobiliser ou aveugler Malfuri avant son activation fait perdre les PE déjà dépensés.

**2. Force du double**

- Héros et compétences : Wyrn (Dédoublement, Force du double, Essaim de papillons), Elowen (Appel de la meute).
- Déroulé :
  1. Elowen lance Appel de la meute sur Wyrn : +1 dé d'ATT.
  2. Wyrn lance Dédoublement : son double apparaît sur une case voisine.
  3. Wyrn attaque : ses dés d'ATT sont doublés, soit (3 + 1) × 2 = 8 dés.
- Coût : 2 + 2 + 1 = 5 PE le premier tour. Tant que le double tient, 1 PE par tour pour 6 dés.
- Rangs : Dédoublement est de rang I. L'Essaim de papillons (4 PE, rang III) fait attaquer Wyrn contre chaque ennemi au contact de lui ou de son double.
- Pourquoi ça marche : le code double l'ATT effective, bonus de dés compris (`attackDice`, `src/engine/combat.js`). Chaque dé donné à Wyrn en vaut donc deux.
- Parade : toute attaque ou compétence ennemie qui touche le double le fait disparaître, et toucher le vrai Wyrn aussi. Il suffit donc d'un tir, même faible, avant son activation.

**3. Renard de jour**

- Héros et compétences : Elyth (Esprit du renard, Lames de belladone, Bond du renard, Frappe éclair), Nerdaël (Aura naturelle).
- Déroulé, à un tour de jeu impair (face de jour) :
  1. Elyth lance Bond du renard : il bondit au contact d'un ennemi à 4 cases ou moins et l'attaque à 4 dés.
  2. Il lance Frappe éclair : 3 dés, critique sur 3+.
  3. Il porte son attaque de base à 4 dés.
- Coût : 3 + 3 + 1 = 7 PE, sur un seul tour.
- Rangs : Frappe éclair est de rang I. Bond du renard est de rang II et s'éveille avec Lianes étrangleuses pour un seul point, à 4 XP (paliers propres à Elyth : 4 et 7 XP).
- Pourquoi ça marche : trois attaques dans la même activation. Chaque attaque qui fait au moins un critique empoisonne la cible (Lames de belladone), et la Frappe éclair critique deux fois sur trois par dé. L'Aura naturelle ajoute +1 dégât à chacune des trois attaques.
- Parade : de jour, Elyth n'a que 3 dés de DEF, 12 PV et aucune armure. Le combo n'existe qu'aux tours impairs : aux tours pairs il a +2 dés de DEF mais ne peut lancer aucune de ces deux compétences.

### Drakko

Identité : la faction des dégâts bruts, à 5, 6 ou 7 dés d'attaque, qui brûle tout et qu'aucun critique ne peut atteindre, mais qui défend mal.

**1. Feu de joie**

- Héros et compétences : Trakna (Feu de joie), Brakkar (Couverture émaillée), Jikh.
- Déroulé :
  1. Trakna joue en premier et lance Feu de joie : tous ses alliés gagnent +3 dés d'ATT. Elle subit brûlure et immobilisation.
  2. Brakkar attaque au corps à corps : 7 + 3 = 10 dés, en ignorant l'armure.
  3. Jikh tire : 6 + 3 = 9 dés.
- Coût : 5 + 1 + 1 = 7 PE, sur un seul tour. Il reste 3 PE, par exemple pour l'Enfumage de Brakkar (2 PE) avant son attaque.
- Rangs : Feu de joie est de rang III (Trakna à 6 XP). Le reste est de rang I.
- Pourquoi ça marche : le bonus vaut pour tous les alliés, où qu'ils soient. Le code applique un bonus d'ATT sans restriction au tir comme au corps à corps (`effStat`, `src/engine/core.js`) : Jikh en profite donc aussi.
- Parade : Trakna reste immobile et brûle, avec 2 dés de DEF. L'Absorption de Wezen retire le bonus d'un attaquant. Le Bouclier vivant de Krimah, le Rempart d'Akito ou les ailes de Kuntur détournent ces grosses attaques.

**2. Lanterne et pétard**

- Héros et compétences : Mouza (Griffes de lanterne, Saut du pétard, Étincelle, Nuage de poudre).
- Déroulé :
  1. Mouza lance Griffes de lanterne : sa prochaine attaque au corps à corps fait +2 dégâts et brûle si elle blesse.
  2. Il lance Saut du pétard : bond au contact d'un ennemi à 4 cases ou moins, puis attaque à 4 dés, critique sur 5+.
  3. Il porte son attaque de base.
  4. Il lance Nuage de poudre : il quitte le corps à corps, devient invisible et gagne +2 MOUV.
- Coût : 2 + 3 + 1 + 2 = 8 PE, sur un seul tour.
- Rangs : Saut du pétard est de rang II (Mouza à 3 XP). Le reste est de rang I.
- Pourquoi ça marche : Mouza entre, frappe deux fois avec critique sur 5+ et ressort invisible. Il ne peut plus être ciblé jusqu'à sa prochaine activation.
- Parade : Mouza n'a que 10 PV. Un héros qui révèle les invisibles, ou une marque posée avant (Signal, Flamme témoin), l'empêche de disparaître.

**3. Double détente à bout portant**

- Héros et compétences : Azrok (Double détente, Braise au bec, Recul).
- Déroulé :
  1. Azrok s'approche à 2 cases ou moins de sa cible.
  2. Il lance Double détente : deux tirs, à 5 puis 3 dés, chacun avec sa défense.
  3. Il porte son tir de base à 5 dés.
  4. Il lance Recul : bond de 2 cases, qui quitte le corps à corps.
- Coût : 3 + 1 + 1 = 5 PE, sur un seul tour.
- Rangs : Double détente est de rang II (Azrok à 3 XP). Recul est de rang I.
- Pourquoi ça marche : trois jets de tir dans la même activation, soit 13 dés. À 2 cases ou moins, chaque tir qui blesse pose une brûlure (Braise au bec).
- Parade : Azrok n'a aucune attaque au corps à corps et sa portée n'est que de 4. Le Feu de joie ne change pas la Double détente, qui se lance toujours à 5 puis 3 dés. La Muraille d'Ymir, l'Horizon de Wezen et les ailes de Kuntur réduisent ses dés.

### Dévian

Identité : la faction du givre, lente et très résistante, qui immobilise, ralentit et punit les critiques adverses par l'Engelure.

**1. Un-deux et Déjà-vu**

- Héros et compétences : Ulf (Poings glacés, Un-deux, Uppercut givré), Grim (Déjà-vu).
- Déroulé :
  1. Ulf lance Poings glacés sur un ennemi à 4 cases : immobilisation sur 3+. La compétence arme le Un-deux.
  2. Ulf va au contact et attaque : 4 + 2 = 6 dés grâce au Un-deux.
  3. Il lance Uppercut givré : attaque à 4 + 2 = 6 dés, -2 MOUV, et la cible blessée recule de 2 cases.
  4. Grim lance Déjà-vu sur la même cible : elle subit de nouveau les dégâts de la dernière attaque qui l'a touchée, 3 au plus, sans jet.
- Coût : 2 + 1 + 3 + 3 = 9 PE, sur un seul tour.
- Rangs : Poings glacés est de rang I. Uppercut givré et Déjà-vu sont de rang II (Ulf et Grim à 3 XP chacun).
- Pourquoi ça marche : le Un-deux donne +2 dés à la première attaque au corps à corps qui suit une compétence lancée sur un ennemi. Le Déjà-vu rejoue ensuite le meilleur coup en dégâts directs.
- Parade : le Déjà-vu ne trouve rien si aucune attaque n'a blessé la cible pendant ce tour. Ulf doit atteindre le contact : l'immobiliser ou le repousser avant coupe la chaîne.

**2. Porte étendard et Mort blanche**

- Héros et compétences : Hönur (Porte étendard), Stig (Rage des dieux, Mort blanche), Virgil (Mutilation).
- Déroulé :
  1. Hönur se place à 3 cases ou moins de ses deux alliés et lance Porte étendard : +1 dé d'ATT pour tous, et +1 dégât sur chaque dé réussi pour lui.
  2. Stig lance Mort blanche : attaque à +2 dés qui ignore l'armure. S'il a déjà perdu 5 PV, la Rage des dieux ajoute 2 dés : 4 + 1 + 2 + 2 = 9 dés.
  3. Virgil lance Mutilation (-1 PV pour lui, +2 dégâts) et attaque à 4 dés.
- Coût : 3 + 4 + 2 + 1 = 10 PE, sur un seul tour.
- Rangs : Porte étendard est de rang II (Hönur à 3 XP). Mort blanche est de rang III (Stig à 6 XP). Mutilation est de rang I.
- Pourquoi ça marche : Stig enragé cumule trois sources de dés et ignore l'armure. S'il met sa cible hors de combat, il récupère 3 PV.
- Parade : Stig n'est enragé qu'après avoir perdu 5 PV : il lui en reste alors 9 au plus. Les trois Dévians doivent rester groupés à 3 cases, ce qui les expose aux zones.

**3. Forteresse de glace**

- Héros et compétences : Ymir (Muraille de stalagmites, Runes de givre, Chute de stalactites, Sang glacé).
- Déroulé :
  1. Tour N : Ymir avance au milieu des ennemis et lance Muraille de stalagmites. Une stalagmite surgit sur chaque case libre autour de lui.
  2. Tour N+1 : il lance Chute de stalactites sur 2 ennemis à 2 cases ou moins : -2 PV et immobilisation chacun. Il récupère 2 PV par ennemi immobilisé.
- Coût : 3 PE au tour N, 3 PE au tour N+1, plus 1 PE par attaque. Combo sur deux tours.
- Rangs : les deux compétences sont de rang II. Il en faut une à 3 XP et l'autre à 6 XP. La Muraille est à prendre en premier.
- Pourquoi ça marche : chaque stalagmite debout à son contact donne +1 armure à un tank de 30 PV, jusqu'à 8. Tant qu'il en reste une, les tirs et la magie qui le visent ne lancent que la moitié de leurs dés. Les stalagmites bloquent le passage de tous sauf lui.
- Parade : une stalagmite n'a que 1 PV. Elles fondent après deux tours de jeu. Ymir ne court jamais : il suffit de s'écarter de 3 cases, ou d'attendre.

### Nécro

Identité : une faction d'usure et de contrôle, qui attire, cloue et enterre ses cibles ; le Voile nécrotique lui fait ignorer la magie ennemie sur un 6.

**1. Mise en terre**

- Héros et compétences : Herni (Croc de chaîne), Oktav (Fosse, Mise en terre).
- Déroulé :
  1. Herni lance Croc de chaîne sur un ennemi à 4 cases ou moins, même hors de vue : il est tiré à son contact et saigne.
  2. Oktav, à 3 cases de cette cible, creuse une Fosse sur une case voisine d'elle.
  3. Oktav lance Mise en terre : -4 PV et immobilisation. La fosse est comblée.
  4. Herni attaque à 5 dés la cible immobilisée.
- Coût : 2 + 2 + 4 + 1 = 9 PE, sur un seul tour.
- Rangs : Croc de chaîne et Fosse sont de rang I. Mise en terre est de rang III (Oktav à 6 XP). Chaque lancer de Fosse lui rapporte 1 XP : il y arrive sans combattre.
- Pourquoi ça marche : -4 PV directs et une immobilisation sans jet, à 3 cases et sans ligne de vue. La Fosse se creuse où Oktav veut : la seule condition est d'avoir la cible à portée, ce que le Croc de chaîne règle.
- Parade : rester à plus de 3 cases d'Oktav. Les héros que rien ne déplace ignorent le Croc, mais pas la Mise en terre. Les fosses sont indestructibles.

**2. Flamme témoin et Souffle retenu**

- Héros et compétences : Amanda (Flamme témoin, Sang-froid, Souffle retenu), Philipp.
- Déroulé :
  1. Amanda, placée au tour précédent, ne bouge pas. Elle lance Flamme témoin sur un ennemi : toute son équipe l'attaque avec +1 dé jusqu'à la fin du tour de jeu.
  2. Elle lance Souffle retenu : tir à 5 + 2 + 1 = 8 dés, critique sur 5+ si aucun ennemi n'est à 3 cases d'elle.
  3. Elle porte son tir de base à 6 dés.
  4. Philipp attaque la même cible à la magie, à 5 + 1 = 6 dés.
- Coût : 2 + 3 + 1 + 1 = 7 PE, sur un seul tour.
- Rangs : Flamme témoin est de rang I. Souffle retenu est de rang II (Amanda à 3 XP).
- Pourquoi ça marche : la marque ajoute un dé à chaque attaque de l'équipe contre la cible, qui ne peut plus se rendre invisible. Le Sang-froid double les chances de critique d'Amanda.
- Parade : Amanda ne peut pas tirer sur un ennemi à 2 cases ou moins d'elle. Un assaillant au contact la désarme : si elle recule avec Mèche courte, elle perd le Souffle retenu.

**3. Cortège de Félix**

- Héros et compétences : Félix (Levée des morts, Goule, Cortège), Amanda (Flamme témoin).
- Déroulé :
  1. Félix lance Levée des morts : 3 revenants sortent de terre à 2 cases de lui. Chacun attaque à 3 dés, à 2 cases d'allonge.
  2. Il invoque la Goule (3 PV, 4 dés).
  3. Il attaque au corps à corps : ses revenants et sa goule à portée de la cible frappent aussi.
- Coût : 2 + 3 + 1 = 6 PE le premier tour. Ensuite 1 PE par tour, tant que les invocations tiennent.
- Rangs : Levée des morts est de rang I. Goule est de rang II (Félix à 3 XP). Le Charnier (5 PE, rang III) remplace le tout par un garde du corps de 8 PV.
- Pourquoi ça marche : une seule attaque à 1 PE déclenche cinq jets : 1 dé pour Félix, trois fois 3 dés pour les revenants, 4 dés pour la goule. Les revenants frappent ensemble : dès qu'un seul attaque, tous ont joué.
- À confirmer en partie : la Flamme témoin d'Amanda devrait donner +1 dé à chaque invocation. À la lecture du code, la marque compare seulement l'équipe de l'attaquant (`attackDice`), et les invocations frappent par la même fonction que les héros. Aucun test lu ne le montre.
- Parade : un revenant n'a que 1 PV et aucune défense. Une zone de dégâts les balaie, et chaque revenant qui tombe coûte 1 PV à Félix sur 5+. Félix ne court pas et n'a que 11 PV : s'il tombe, tout tombe.

### Hexapoda

Identité : un essaim qui gagne des dés quand plusieurs insectes entourent la même cible, épaulé par des pièges collants et un mage fragile à très longue portée.

**1. Essaim sur cible marquée**

- Héros et compétences : Hotaru (Signal), Akito (Étau, Mandibules), Jindo (Pas feutré).
- Déroulé :
  1. Hotaru lance Signal sur un ennemi : ses alliés gagnent +1 dé d'ATT contre lui jusqu'à la fin du tour de jeu.
  2. Jindo va au contact et attaque : 6 + 1 = 7 dés. Elle reste au contact.
  3. Akito lance Étau (ATT doublée, soit 8 dés) et attaque : 8 + 1 (Signal) + 1 (Essaim) = 10 dés. Chaque critique fait saigner.
- Coût : 2 + 1 + 3 + 1 = 7 PE, sur un seul tour.
- Rangs : Signal est de rang I. Étau est de rang II (Akito à 3 XP).
- Pourquoi ça marche : l'Essaim ajoute 1 dé dès qu'un autre Hexapoda est au contact de la cible. Le Signal et l'Étau s'y ajoutent. L'ordre compte : Jindo doit être déjà au contact quand Akito frappe.
- Parade : Akito n'a que 2 de MOUV. Il suffit de ne pas venir à lui : Hotaru doit alors dépenser Faux signal (3 PE, rang II) pour tirer la cible de 3 cases. L'Absorption de Wezen retire l'Étau.

**2. Miel, Alvéole et Danse de la lune**

- Héros et compétences : Mitsuki (Miel, Alvéole), Sono (Danse de la lune).
- Déroulé :
  1. Mitsuki couvre de Miel une zone de 2 × 2 cases sous les ennemis : -2 MOUV à qui y entre ou y commence son activation.
  2. Elle lance Alvéole sur un ennemi pris dans le miel : immobilisation sur 2+ au lieu de 4+.
  3. Sono lance Danse de la lune sur la zone : -3 PV et épuisement à chaque ennemi d'un carré de 3 × 3 cases.
- Coût : 2 + 3 + 5 = 10 PE, sur un seul tour.
- Rangs : Miel est de rang I. Alvéole est de rang II (Mitsuki à 3 XP). Danse de la lune est de rang III (Sono à 6 XP).
- Pourquoi ça marche : le miel retient le groupe adverse là où la zone de Sono va tomber, et rend l'Alvéole presque sûre. Sono porte à 7 cases et ignore tous les états.
- Parade : un héros qui vole ou se téléporte n'est englué que s'il se pose dans le miel. Sono n'a que 10 PV et 2 dés de DEF : c'est la cible à abattre en premier.

**3. Plein cœur**

- Héros et compétences : Shinzu (Coup d'aiguillon), Jindo (Embuscade, Plein cœur).
- Déroulé :
  1. Shinzu lance Coup d'aiguillon sur un ennemi au contact : -2 PV, et sa portée est divisée par 2.
  2. Jindo lance Embuscade : bond au contact de ce même ennemi, à 4 cases ou moins.
  3. Si la cible a 4 PV ou moins, Jindo lance Plein cœur : KO automatique, quelle que soit son armure. Sinon elle attaque avec les +2 dégâts de l'Embuscade.
- Coût : 2 + 3 + 5 = 10 PE, sur un seul tour.
- Rangs : Coup d'aiguillon est de rang I. Embuscade est de rang II et Plein cœur de rang III : il faut Jindo à 6 XP.
- Pourquoi ça marche : Plein cœur ne lance aucun dé. Contre les armures lourdes, c'est la seule façon sûre de finir un héros entamé.
- Parade : garder ses héros au-dessus de 4 PV, par le soin ou par le retrait. Jindo doit être au contact : une immobilisation avant son activation suffit.

### Zamba

Identité : des guerriers de la savane qui concentrent leurs attaques de base sur une même cible (Tambour de guerre) et vivent de leurs critiques (Chant de la terre).

**1. Tambour de guerre**

- Héros et compétences : Bok, Kifaru (Charge, Gauche-droite), Dzata (Bond, Proie). Variante avec Drill (Mauvais œil).
- Déroulé :
  1. Bok ouvre par un tir de base à 7 cases : la cible est « déjà visée » pour le reste du tour de jeu.
  2. Kifaru lance Charge en ligne droite (+1 dégât par tranche de 2 cases), puis porte son attaque de base : 5 + 1 = 6 dés, avec un dé raté relancé.
  3. Dzata lance Bond pour arriver au contact, puis porte son attaque de base : 5 + 1 dés, et 7 dés si la cible est sa proie.
- Coût : 1 + 3 + 1 + 2 + 1 = 8 PE, sur un seul tour.
- Rangs : Charge est de rang II (Kifaru à 3 XP). Le reste est de rang I. Sans la Charge, le combo coûte 5 PE et ne demande aucun éveil.
- Pourquoi ça marche : le Tambour donne +1 dé à chaque attaque de base contre un ennemi déjà visé ce tour par une attaque de base de son camp. Les compétences ne comptent pas, sauf le Mauvais œil de Drill (3 PE, rang II), qui retire 2 PV et marque la cible à distance.
- Parade : le Chant de la terre se retourne contre eux : si les Zamba subissent 4 critiques dans un tour, leur première touche du tour suivant ne fait aucun dégât. Protéger la cible visée (Rempart d'Akito, Bouclier vivant, ailes de Kuntur) vide le tour adverse.

**2. Embûche**

- Héros et compétences : Sobek (Eaux troubles, Embûche, Roulade de la mort).
- Déroulé :
  1. Tour N : Sobek lance Eaux troubles et devient invisible. Il doit le rester jusqu'à son activation suivante.
  2. Tour N+1 : il lance Embûche sur un ennemi à 3 cases ou moins. Il bondit et attaque à 3 dés : critique sur 4, 5 et 6, chaque critique vaut 2 dégâts, et la cible saigne.
  3. Il porte son attaque de base à 6 dés.
  4. Il lance Roulade de la mort : -2 PV, et la cible est rejetée dans son dos, vers ses alliés.
- Coût : 2 PE au tour N, puis 2 + 1 + 3 = 6 PE au tour N+1. Combo sur deux tours.
- Rangs : Eaux troubles et Embûche sont de rang I. Roulade de la mort est de rang II (Sobek à 3 XP).
- Pourquoi ça marche : l'Embûche vaut jusqu'à 6 dégâts imparables pour 2 PE. La Roulade sort ensuite la cible de sa ligne et la livre aux autres Zamba.
- Parade : tout ce qui révèle un invisible avant son activation annule l'Embûche. Les Drakko ne subissent pas les critiques : le code les change en touches simples (`src/engine/combat.js`), que la défense peut parer. Contre eux, l'Embûche perd l'essentiel de son effet.

**3. Mise à mort**

- Héros et compétences : Dzata (Proie, Mise à mort), Takouba ou Kifaru pour le Tambour.
- Déroulé :
  1. Dzata blesse un ennemi par une attaque : il devient sa proie pour toute la partie.
  2. Plus tard, un allié porte une attaque de base sur la proie (Tambour).
  3. Dzata porte son attaque de base : 5 + 1 (Proie) + 1 (Tambour) = 7 dés.
  4. Elle lance Mise à mort : attaque à 5 + 1 = 6 dés où chaque dé réussi est un critique.
- Coût : 1 + 1 + 5 = 7 PE, sur un seul tour.
- Rangs : Mise à mort est de rang III (Dzata à 6 XP).
- Pourquoi ça marche : six dés dont chaque réussite est imparable. Trois critiques en moyenne nourrissent le Chant de la terre : à 4 critiques dans le tour, la première touche de chaque Zamba fait +1 dégât au tour suivant.
- Parade : la proie est fixée une fois pour toutes. Si elle tombe ou reste hors d'atteinte, la Mise à mort ne sert plus. Les Drakko, immunisés aux critiques, sont la pire proie possible. Le Siphon de Zefyn change ses critiques en touches normales.
- Précision : dans le code, la proie est désignée par une attaque qui fait perdre des PV (`strike`, `src/engine/combat.js`). Le PV retiré par le Bond ne semble donc pas la désigner : à confirmer.

### Kosmo

Identité : des êtres de nuit étoilée sans attaque au corps à corps, qui posent des étoiles au sol et font de la zone entre elles un piège ; la lune change leur bonus à chaque tour de jeu.

**1. Attraction et Effondrement**

- Héros et compétences : Rigel (Étoile d'Orion, Attraction, Effondrement), Algol (Implosion).
- Déroulé :
  1. Rigel pose son Étoile d'Orion à 3 cases, au milieu des ennemis.
  2. Il lance Attraction : chaque ennemi du carré de 5 × 5 centré sur l'étoile est tiré d'une case vers elle.
  3. Il lance Effondrement : chaque ennemi du carré de 3 × 3 perd 3 PV et subit immobilisation. L'étoile reste.
  4. Algol lance Implosion sur la même étoile : les ennemis du carré de 5 × 5 sont tirés de 2 cases, puis ceux du carré de 3 × 3 perdent 3 PV. L'étoile est détruite.
- Coût : 1 + 2 + 4 = 7 PE pour Rigel seul. Avec l'Implosion, 11 PE : le combo complet ne tient qu'en lune croissante (étoile gratuite, 10 PE) ou en lune décroissante (11 PE disponibles). Sinon, l'étaler sur deux tours : les cibles sont immobilisées.
- Rangs : Étoile et Attraction sont de rang I. Effondrement et Implosion sont de rang III (Rigel et Algol à 6 XP chacun).
- Pourquoi ça marche : -6 PV directs sur tout un groupe, sans ligne de vue, avec une immobilisation entre les deux pour que personne ne sorte.
- Parade : un ennemi qui termine son déplacement sur l'étoile l'éteint. Rigel n'a que 3 de MOUV et 12 PV. Rester à plus de 2 cases les uns des autres réduit le combo à une seule victime.

**2. Constellation et Ricochet**

- Héros et compétences : Vega (Carte du ciel, Étoile de la Lyre, Constellation), Altaïr (Ricochet).
- Déroulé :
  1. Tour N : Vega pose ses deux étoiles près des ennemis et Altaïr la sienne, puis Vega lance Constellation. Jusqu'à la fin du tour suivant, dans le carré de 3 × 3 de chaque étoile alliée, un ennemi a -1 dé de DEF et un allié +1 dé en attaque et en défense.
  2. Tour N+1 : Altaïr lance Ricochet : il tire à 3 dés sur chaque ennemi à 2 cases ou moins d'une étoile alliée, où qu'elle soit.
  3. Altaïr et le troisième Kosmo portent leur attaque de base sur les ennemis affaiblis.
- Coût : 1 + 1 + 1 + 4 = 7 PE au tour N, puis 4 + 1 + 1 = 6 PE au tour N+1. Combo sur deux tours.
- Rangs : Constellation et Ricochet sont de rang III (Vega et Altaïr à 6 XP).
- Pourquoi ça marche : le Ricochet n'a ni cible ni portée : il frappe partout où l'équipe a une étoile. Avec trois étoiles en jeu, les ennemis de la zone ont déjà -1 dé de SORT et d'ATT.
- Parade : éteindre les étoiles en finissant un déplacement dessus. Vega et Altaïr n'ont que 12 et 11 PV : un assassin qui passe la ligne d'étoiles les met en danger, puisqu'aucun Kosmo ne frappe au corps à corps.

**3. Point de non-retour**

- Héros et compétences : Wezen (Singularité, Horizon, Point de non-retour), Rigel (Attraction, Effondrement).
- Déroulé :
  1. Wezen ouvre son trou noir (Singularité) à 3 cases, près des ennemis.
  2. Rigel lance Attraction sur le trou noir : les ennemis du carré de 5 × 5 sont tirés d'une case vers lui.
  3. Wezen lance Point de non-retour : jusqu'à la fin du tour suivant, un ennemi du carré de 3 × 3 ne peut plus en sortir en marchant ni en courant, et perd 1 PV au début de son activation.
  4. Tour N+1 : Rigel lance Effondrement sur le trou noir : -3 PV et immobilisation.
- Coût : 1 + 2 + 4 = 7 PE au tour N, 4 PE au tour N+1. Combo sur deux tours.
- Rangs : Singularité et Attraction sont de rang I. Point de non-retour et Effondrement sont de rang III (Wezen et Rigel à 6 XP).
- Pourquoi ça marche : le trou noir compte comme une étoile pour toute l'armée (dans `src/engine/kosmo.js`, les trous noirs sont un sous-ensemble des étoiles). Les ennemis retenus restent sous les zones des Kosmo pendant deux tours, et leurs tirs qui traversent le carré perdent 1 dé (Horizon).
- À confirmer en partie : l'Attraction et l'Effondrement visent « une étoile alliée », et le code leur propose toutes les étoiles de l'équipe, trou noir compris (`src/engine/skills.js`). C'est lu dans le code, pas vérifié en partie.
- Parade : une compétence de déplacement (bond, téléportation) fait encore sortir du carré. Un ennemi retenu peut aussi marcher sur le trou noir pour l'éteindre, au prix de 2 PV.

## 3. Les derniers héros

### Liste retenue et méthode

Neuf héros sont retenus : Onu, Brenna, Wakinya, Snaer, Félix, Mitsuki, Sobek, Wezen et Kuntur. Ce sont les huitièmes héros de neuf factions. Gnome, Elfe et Drakko n'en ont que sept.

La liste vient de l'historique git du fichier `src/data/HerosData.json` :

- Le commit c3a5334 (« Huitièmes héros, invocations de Félix, sons de compétences », 15 décembre 2026) ajoute sept noms : Onu, Brenna, Wakinya, Snaer, Félix, Mitsuki et Sobek.
- Le commit 03659db (15 décembre 2026) ajoute Wezen.
- Kuntur n'est dans aucun commit : il n'existe que dans l'arbre de travail (`git diff` sur `HerosData.json`).
- `docs/prompts-huitiemes-heros.md` confirme Sobek, Félix, Wakinya, Snaer, Onu, Mitsuki et Brenna. `docs/heros-nouveaux.md` décrit les séries précédentes (Maboa à Amanda), qui ne sont pas retenues.
- La vague d'avant (commit e9c6928, 14 décembre) apportait Grim, Azrok et les sept premiers Kosmo. Elle n'est pas analysée ici, mais ces héros figurent dans les combos.

Aucun héros n'est marqué « bientôt » dans les données : les 93 héros sont jouables.

La caractéristique PE des fiches n'est pas reprise dans les tableaux : en jeu, les PE sont un pot commun de 10 par tour et par équipe.

La note de puissance sur 5 est un jugement tiré des fiches. Elle ne vient pas du simulateur. Le taux de victoire est donné à côté, avec l'effectif et le taux moyen de la faction, parce qu'un héros d'une faction qui gagne peu gagne peu lui aussi.

### Vue d'ensemble

| Héros | Faction | Rôle | Note sur 5 | Victoires au simulateur | Faction entière |
|---|---|---|---|---|---|
| Kuntur | Scribs | Tank | 3,5 | 45 % sur 22 parties | 46 % sur 72 parties |
| Onu | Nalga | Soutien | 4 | 14 % sur 37 parties | 22 % sur 95 parties |
| Brenna | Nain | Mage | 3,5 | 63 % sur 41 parties | 63 % sur 93 parties |
| Wakinya | Kawap | Mage | 3 | 52 % sur 25 parties | 63 % sur 81 parties |
| Snaer | Dévian | Assassin | 4 | 54 % sur 24 parties | 54 % sur 80 parties |
| Félix | Nécro | Mage | 3,5 | 57 % sur 28 parties | 54 % sur 89 parties |
| Mitsuki | Hexapoda | Tank | 3 | 33 % sur 33 parties | 33 % sur 95 parties |
| Sobek | Zamba | Guerrier | 4 | 52 % sur 29 parties | 56 % sur 97 parties |
| Wezen | Kosmo | Mage | 3,5 | 71 % sur 21 parties | 60 % sur 87 parties |

Avec 21 à 41 parties par héros, aucun de ces écarts à la moyenne de la faction n'est sûr.

### Kuntur (Scribs, Tank)

| PV | Armure | DEF | MOUV | ATT | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|
| 20 | 0 | 4 | 7 | 3 | 2 | 0 | 0 |

- Ce qu'il apporte : le premier tank des Scribs, une faction de mages et de tireurs à 10 à 15 PV. Il protège au lieu de frapper. Il est de taille « imposant ».
- Capacités : Rempart de plumes intercepte une attaque de base au corps à corps contre un allié à 3 cases, une fois par tour, et envoie l'allié à l'abri. Grande envergure (2 PE) détourne sur 3+ les tirs et attaques magiques qui visent les alliés d'une zone de 3 × 2 cases, à la moitié des dés. Curée (2 PE) lui rend des PV sur 3 dés, deux en moyenne. Sifflement du condor (3 PE) retire 3 points d'armure à tous les ennemis à 4 cases.
- Forces : 20 PV et 7 de MOUV, le tank le plus rapide du jeu. Il couvre contre la mêlée et contre le tir à la fois. Toutes ses compétences sont de rang I : il est complet dès le premier tour.
- Faiblesses : aucune armure et 3 dés d'ATT, donc presque pas de dégâts. La Grande envergure tombe dès qu'il bouge. Le Rempart ne répond qu'aux attaques de base, pas aux compétences. Les dégâts directs ne sont pas détournés. Il n'a rien à éveiller : ses points d'éveil ne lui servent pas.
- Meilleurs partenaires : Blac (10 PV, la cible que tout le monde vise), Sukel et Kujom, qui tirent à l'abri de ses ailes. Skara, qui peut le scarifier sans risque grâce à ses 20 PV.
- Note : 3,5 sur 5. Il change la façon de jouer les Scribs en rendant leurs mages tenables, mais il n'ajoute aucun dégât et son Sifflement ne sert que contre les factions en armure.
- Simulateur : 45 % sur 22 parties, pour 46 % sur 72 parties à la faction. L'IA sait intercepter avec le Rempart. Elle ne cherche probablement pas à placer ses alliés sous les ailes, puisqu'elle ne prépare rien pour le tour adverse.

### Onu (Nalga, Soutien)

| PV | Armure | DEF | MOUV | ATT | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|
| 15 | 4 | 4 | 3 | 4 | 2 | 4 | 0 |

- Ce qu'il apporte : le déplacement de masse. Les Nalga sont lents et n'ont pas de tireur, ce qui est voulu : Onu amène les ennemis à eux.
- Capacités : Bulle d'air (2 PE) pose un piège de 3 × 3 cases à 4 cases, sans ligne de vue, deux au plus. Ressac (2 PE) tire de 3 cases vers une bulle tous les ennemis à 4 cases d'elle ; ceux qui finissent dedans perdent 1 PV et sont immobilisés sur 4+. Marteau de corail (3 PE, rang II) repousse de 2 cases. Maelström (4 PE, rang III) déclenche toutes les bulles et soigne les alliés qui s'y tiennent. Aucun ennemi ne peut le déplacer.
- Forces : Bulle et Ressac sont de rang I et ne coûtent que 4 PE à deux. Le Ressac n'a pas besoin de ligne de vue et peut prendre trois ennemis à la fois. Onu est solide pour un Soutien : 15 PV, 4 d'armure, 4 dés de DEF et d'ATT.
- Faiblesses : 3 de MOUV. Seul, le Ressac ne retire que 1 PV : il ne vaut que par ce que les alliés font ensuite. Il ne fait rien aux héros inébranlables.
- Meilleurs partenaires : Vanatü (Donnant donnant, Frappe du sol), Hunapo (Bain de sang), Aata (Saccageur), Toa (les coraux, où le Ressac peut jeter les ennemis).
- Note : 4 sur 5. C'est la pièce qui manquait à la faction, et ses deux compétences clés sont disponibles d'entrée.
- Simulateur : 14 % sur 37 parties, pour 22 % sur 95 parties à la faction. Ce chiffre est à écarter : l'IA choisit l'action qui rapporte tout de suite, et une bulle posée ne rapporte rien avant le Ressac. Elle ne prépare pas non plus la zone de l'allié suivant.

### Brenna (Nain, Mage)

| PV | Armure | DEF | MOUV | ATT | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|
| 15 | 0 | 4 | 5 | 2 | 1 | 5 | 5 |

- Ce qu'elle apporte : la seule mage des Nains, à la fois dégâts directs, soin et réparation d'armure.
- Capacités : Rosée (2 PE) rend 1 PV par critique à un allié. Souffle de braise (2 PE) retire 2 PV sur une ligne de 3 cases, alliés compris, et brûle sur 3+. Danse des enclumes (3 PE, rang II) rend 1 armure aux alliés à 2 cases. Trempe (4 PE, rang III) retire 2 PV à un ennemi, 4 s'il brûle, ou rend 2 PV à un allié et retire tous ses états. Elle ignore aveuglement et immobilisation.
- Forces : Souffle puis Trempe retire jusqu'à 6 PV directs pour 6 PE (combo Nain n° 2). La Rosée se marie avec la Tournée générale de Merlo, qui change chaque touche en critique. Elle garde sa portée et sa mobilité quoi qu'on lui inflige.
- Faiblesses : aucune armure. Le Souffle de braise touche aussi les alliés et ne porte qu'à 3 cases. La Trempe demande 6 XP. La Danse des enclumes ne lui sert pas à elle-même.
- Meilleurs partenaires : Baldur (Pétarade pose la brûlure sans jet), Frym (6 d'armure à réparer, Souffle du balrog), Thorak et Merlo (Rosée sur une attaque à critiques).
- Note : 3,5 sur 5. Très polyvalente, mais son meilleur coup attend le rang III.
- Simulateur : 63 % sur 41 parties, pour 63 % sur 93 parties à la faction. Elle est dans la moyenne des Nains.

### Wakinya (Kawap, Mage)

| PV | Armure | DEF | MOUV | ATT | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|
| 13 | 0 | 3 | 10 | 1 | 1 | 6 | 5 |

- Ce qu'il apporte : la mobilité absolue et l'invisibilité pour toute l'équipe.
- Capacités : Nuage d'orage le fait voler par-dessus héros et décors, et son attaque magique n'a pas besoin de ligne de vue. Brume (2 PE) rend invisibles, sur 4+, lui et ses alliés d'une zone de 2 × 2 cases. Foudre (3 PE, rang II) fait tomber trois éclairs au hasard dans une zone de 6 × 6 cases : -1 PV à tout héros touché, allié comme ennemi, et aveuglement sur 4+. Grande brume (4 PE, rang III) couvre 4 × 4 cases sans jet.
- Forces : 10 de MOUV, le plus rapide du jeu. Une attaque à 5 dés, à 6 cases, que rien ne bloque. La brume nourrit le Traqueur de Nahuk (combo Kawap n° 2) et met à l'abri une Kaliana à 13 PV.
- Faiblesses : 13 PV, 3 dés de DEF, aucune armure. La Brume échoue une fois sur deux et les PE sont perdus. La Foudre frappe au hasard et touche les alliés. Il n'a que quatre compétences, dont une seule de dégâts.
- Meilleurs partenaires : Nahuk (Traqueur), Kaliana et Gramdah (mages à protéger), Krimah.
- Note : 3 sur 5. Un bon héros d'appui, dont l'effet principal dépend d'un dé avant le rang III.
- Simulateur : 52 % sur 25 parties, pour 63 % sur 81 parties à la faction. Il est sous la moyenne des Kawap, portée par Gramdah et Kaliana. L'IA tire sans doute peu parti d'une invisibilité posée sur un allié, qui ne rapporte rien sur le moment.

### Snaer (Dévian, Assassin)

| PV | Armure | DEF | MOUV | ATT | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|
| 14 | 2 | 3 | 5 | 5 | 1 | 0 | 0 |

- Ce qu'il apporte : le premier assassin d'une faction lente, capable d'entrer et de ressortir.
- Capacités : Crocs de givre (2 PE) est une attaque qui retire 2 MOUV, même parée. Lames au venin (2 PE) est une attaque qui empoisonne si elle blesse. Patte de velours : après une attaque au corps à corps avec au moins un critique, il se désengage et se déplace gratuitement de sa MOUV, et devient invisible sur 4+, une fois par tour de jeu. Saut des cimes (3 PE, rang II) est un bond de 4 cases qui immobilise sur 4+ les ennemis voisins. Tempête blanche (4 PE, rang III) retire 1 PV, aveugle à 2 cases et le rend invisible.
- Forces : trois attaques à 5 dés dans la même activation pour 5 PE (Crocs, Lames, attaque de base), sans aucun éveil. Avec 5 dés, une attaque donne au moins un critique six fois sur dix : la sortie gratuite arrive presque à chaque tour. Chaque critique lui rapporte 1 XP.
- Faiblesses : 14 PV et 2 d'armure. S'il ne critique pas, il reste au contact. Aucune portée.
- Meilleurs partenaires : Grim (Œil de Skuld fait relancer un dé raté contre la cible, Œil d'Urd le ramène à sa case de départ pour 2 PE), Hönur (Porte étendard), Frigg (Dormez! fige la cible).
- Note : 4 sur 5. Le meilleur rapport dégâts par PE de sa faction dès le rang I, avec une sortie intégrée.
- Simulateur : 54 % sur 24 parties, pour 54 % sur 80 parties à la faction. Il est exactement dans la moyenne.

### Félix (Nécro, Mage)

| PV | Armure | DEF | MOUV | ATT | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|
| 11 | 0 | 4 | 5 | 1 | 1 | 5 | 4 |

- Ce qu'il apporte : le seul héros dont les invocations restent en jeu. Il échange des PE contre des pièces qui frappent gratuitement.
- Capacités : Levée des morts (2 PE) fait sortir jusqu'à 3 revenants de 1 PV, qui attaquent chacun à autant de dés qu'il y a de revenants. Goule (3 PE, rang II) : 3 PV, 4 dés. Charnier (5 PE, rang III) : 8 PV, 5 dés, 4 de MOUV, et il prend les dégâts à la place de Félix quand il est à 1 case. Cortège : les invocations le suivent, ont chacune une attaque gratuite par tour, et frappent avec lui quand il attaque au corps à corps. Renvoi (1 PE) les retire toutes.
- Forces : pour 2 PE, trois attaques à 3 dés à 2 cases d'allonge, répétées chaque tour sans payer. Les invocations occupent des cases et gênent le passage. Le Charnier fait de lui une cible presque intouchable.
- Faiblesses : 11 PV, aucune armure, et il ne peut pas courir. Les revenants ont 1 PV et 0 dé de DEF : une zone les efface, et chacun coûte 1 PV à Félix sur 5+ en tombant. Les invocations ne rapportent ni XP ni point. Le Charnier fait éclater les autres invocations.
- Meilleurs partenaires : Amanda (Flamme témoin, +1 dé pour chaque attaque contre la cible), Oktav (Lanterne du veilleur : +3 PV pour Félix s'il reste à 1 case), Herni (Croc de chaîne amène la cible au milieu des revenants).
- Note : 3,5 sur 5. Beaucoup de dés pour peu de PE, contre une fragilité extrême face aux zones.
- Simulateur : 57 % sur 28 parties, pour 54 % sur 89 parties à la faction. L'IA fait frapper les invocations une fois par tour mais ne les place pas : le chiffre sous-estime sans doute le héros.

### Mitsuki (Hexapoda, Tank)

| PV | Armure | DEF | MOUV | ATT | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|
| 13 | 5 | 4 | 5 | 5 | 1 | 3 | 0 |

- Ce qu'elle apporte : un tank de contrôle qui vole, à côté d'un Akito à 2 de MOUV.
- Capacités : Miel (2 PE) couvre 2 × 2 cases jusqu'à la fin du tour suivant : -2 MOUV à tout ennemi qui y entre ou y commence son activation. Reflet (2 PE) aveugle sur 3+. Alvéole (3 PE, rang II) immobilise sur 4+, sur 2+ dans le miel. Soleil levant (4 PE, rang III) aveugle et retire 1 PV à 3 cases. Elle vole, et regagne 1 armure en commençant son activation sur son miel.
- Forces : 5 dés d'ATT, 5 de MOUV en vol, 5 d'armure qui se régénère. Deux entraves de rang I à 2 PE. Elle fixe le groupe adverse pour la Danse de la lune de Sono (combo Hexapoda n° 2).
- Faiblesses : 13 PV seulement. Sa portée de 3 l'oblige à s'approcher. Ses compétences ne font presque aucun dégât. Les héros qui volent ou se téléportent ignorent le miel sauf s'ils s'y posent. Après trois immobilisations ou trois aveuglements, un héros y devient résistant pour la partie.
- Meilleurs partenaires : Sono (zones à longue portée), Kumado (Aragoto : +1 dé s'il ne bouge pas, pendant que le miel retient les ennemis), Jindo et Akito (l'Essaim, quand elle est au contact de leur cible).
- Note : 3 sur 5. Utile et souple, mais elle prépare les coups des autres plus qu'elle ne pèse seule.
- Simulateur : 33 % sur 33 parties, pour 33 % sur 95 parties à la faction. Elle est dans la moyenne d'une faction que l'IA joue mal.

### Sobek (Zamba, Guerrier)

| PV | Armure | DEF | MOUV | ATT | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|
| 14 | 3 | 3 | 4 | 6 | 1 | 0 | 0 |

- Ce qu'il apporte : l'embuscade. C'est le plus gros dé d'attaque des Zamba (6), et le seul qui prépare son coup un tour à l'avance.
- Capacités : Eaux troubles (2 PE) le rend invisible. Embûche (2 PE), s'il a commencé le tour invisible : bond de 3 cases et attaque à 3 dés, critique sur 4+, 2 dégâts par critique, saignement. Point d'eau (2 PE) creuse une mare de 2 × 2 cases où aucun nouvel état ne peut lui être infligé. Roulade de la mort (3 PE, rang II) retire 2 PV et rejette la cible dans son dos.
- Forces : l'Embûche vaut jusqu'à 6 dégâts imparables pour 2 PE, et tout sauf la Roulade est de rang I. Avec le Tambour de guerre, son attaque de base monte à 7 dés. Sur sa mare, il ne peut être ni immobilisé ni aveuglé.
- Faiblesses : 4 de MOUV et 3 dés de DEF. L'Embûche demande un tour de préparation et tombe à l'eau s'il est révélé. Il n'a que quatre compétences et aucun rang III. Les Drakko changent ses critiques en touches simples.
- Meilleurs partenaires : Bok (ouvre le Tambour à 7 cases), Drill (Rassemblement le ramène près de lui, Mauvais œil marque la cible), Bogo (Défi oblige la cible à frapper Bogo pendant que Sobek attend).
- Note : 4 sur 5. Un pic de dégâts très bon marché, équilibré par le tour d'attente.
- Simulateur : 52 % sur 29 parties, pour 56 % sur 97 parties à la faction. L'IA ne prépare pas un coup sur deux tours : l'Embûche est sans doute très peu jouée.

### Wezen (Kosmo, Mage)

| PV | Armure | DEF | MOUV | ATT | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|
| 14 | 0 | 3 | 4 | 0 | 1 | 5 | 4 |

- Ce qu'il apporte : l'anti-jeu des Kosmo. Son étoile est un trou noir qui gêne les tirs, retient les ennemis et retire leurs bonus.
- Capacités : Singularité (1 PE) ouvre le trou noir, qui compte comme une étoile ; un ennemi qui l'éteint perd 2 PV. Horizon : un tir ou une attaque magique ennemie dont la ligne passe par le carré de 3 × 3 du trou noir perd 1 dé. Absorption (2 PE) retire à un ennemi tous ses bonus du moment, et rend 1 PV à Wezen s'il en avait. Lentille (3 PE, rang II) laisse les Kosmo mesurer portée et ligne de vue depuis le trou noir. Point de non-retour (4 PE, rang III) enferme les ennemis du carré jusqu'à la fin du tour suivant.
- Forces : l'Absorption est la réponse à presque tous les combos de ce document qui reposent sur un bonus : Feu de joie, Métamorphose, Étau, Tournée générale, Scarification. Elle est de rang I et coûte 2 PE. Il a 14 PV, le plus solide des Kosmo après Algol.
- Faiblesses : 4 dés de SORT seulement et aucune compétence de dégâts directs. Pas d'attaque au corps à corps, comme tous les Kosmo. L'Absorption ne retire pas les bonus acquis pour la partie. Le Point de non-retour n'arrête ni les bonds ni les téléportations.
- Meilleurs partenaires : Rigel (Attraction et Effondrement sur le trou noir), Altaïr (Lentille : il tire depuis le trou noir ; Pluie d'étoiles à -3 PV près d'une étoile), Algol (Implosion).
- Note : 3,5 sur 5. Peu de dégâts, mais un outil de réponse que rien d'autre ne donne.
- Simulateur : 71 % sur 21 parties, pour 60 % sur 87 parties à la faction. C'est le plus petit effectif des neuf : le chiffre flatteur ne prouve rien.

## 4. Ce que le simulateur ne sait pas jouer

Le bot (`scripts/sim/bot.mjs`, cerveau dans `src/ai/brain.js`) essaie chaque action possible sur une copie de l'état et garde celle qui améliore le plus sa note immédiate : vie et armure des deux camps, héros hors de combat, placement. Il n'anticipe ni la réponse adverse ni le tour suivant. Tout ce qui ne rapporte rien sur le moment est donc mal joué.

Limites lues dans le code :

- Korso : l'IA ne lance jamais Pillage (`def.pillage` est écarté). Elle ne vole donc aucune compétence.
- Aata : la posture du Tranchoir courroucé est tirée au hasard à chaque activation.
- Wyrn : le vrai corps est tiré à pile ou face au Dédoublement, et l'IA ne protège pas le double.
- Oktav : elle ne creuse qu'une fosse par lancer, au lieu de trois.
- Alfred : la Pluie nécrotique alterne feu et air sans choisir.
- Zefyn : la bombe est larguée dès que la zone contient plus d'ennemis que d'alliés, sans attendre mieux.
- Éveil : l'IA éveille la première compétence verrouillée possible, sans la choisir.
- Placement de départ : les héros sont posés au hasard.

Héros dont les chiffres sont à lire avec prudence, parce que leur valeur vient d'une préparation ou d'un allié :

- Les poseurs de pièges et de terrain : Onu (bulles), Toa (coraux), Séí (dunes), Mitsuki (miel), Zefyn (caisses, bombe), Bromm et Faria (sceau, Traquenard), Kaliana (totems).
- Les invocateurs et les doubles : Félix, Wyrn.
- Les héros à deux temps : Sobek (invisible un tour avant l'Embûche), Elyth (faces de jour et de nuit), Amanda (ne pas bouger avant le Souffle retenu), Komoh (trois tours de Cadence).
- Les soutiens purs, dont le bonus profite à l'activation d'un autre : Hotaru (4 % sur 24 parties), Skara, Maboa, Nerdaël, Elowen, Hönur, Merlo pour sa Tournée, Drill, Wakinya, Kuntur.
- Les Kosmo dans leur ensemble : l'IA pose des étoiles, mais ne construit pas une zone pour le tour suivant.
- Les assassins à invisibilité : Marama, Kraama, Mouza, Dzata. Une approche cachée ne rapporte rien sur le moment : l'IA la joue sans doute peu.

Deux factions sont très basses dans la série : Nalga (22 % sur 95 parties) et Hexapoda (33 % sur 95 parties). Ce sont aussi les deux factions les plus faibles du rapport du 9 décembre 2026 (34 % et 32 %). Les Nalga n'ont pas de tireur et sont lents, ce qui est voulu : une IA qui ne prépare pas son approche les joue forcément mal. Ce résultat ne dit pas que la faction est faible entre les mains d'un joueur.

À l'inverse, les héros qui frappent fort tout de suite sont flattés : Azrok (90 % sur 30 parties), Gramdah (82 % sur 40 parties), Merlo (80 % sur 30 parties), Philipp (71 % sur 42 parties).

## 5. Chiffres du simulateur

Série : `node scripts/sim/run.mjs sortie.jsonl 1200 7`, arrêtée à 540 parties. 7 parties se sont terminées sur une erreur du moteur et sont écartées : il reste 533 parties.

- Durée moyenne : 11,6 tours de jeu.
- Le premier joueur gagne 55 % des parties.
- Chaque partie oppose deux factions différentes, avec 3 héros tirés au hasard dans chacune, sur une arène au hasard.

| Faction | Victoires | Parties | Héros, du plus haut au plus bas (victoires, parties) |
|---|---|---|---|
| Drakko | 72 % | 88 | Azrok 90 % (30) ; Brakkar 75 % (36) ; Kalha 74 % (42) ; Jikh 72 % (39) ; Trakna 70 % (40) ; Flink 68 % (37) ; Mouza 58 % (40) |
| Nain | 63 % | 93 | Merlo 80 % (30) ; Baldur 72 % (43) ; Faria 64 % (45) ; Brenna 63 % (41) ; Thorak 61 % (33) ; Bromm 60 % (20) ; Frym 53 % (38) ; Korso 52 % (29) |
| Kawap | 63 % | 81 | Gramdah 82 % (40) ; Kaliana 74 % (34) ; Nahuk 61 % (41) ; Krimah 59 % (27) ; Komoh 57 % (28) ; Séí 53 % (19) ; Wakinya 52 % (25) ; Bawal 52 % (29) |
| Kosmo | 60 % | 87 | Rigel 73 % (26) ; Wezen 71 % (21) ; Mira 69 % (32) ; Altaïr 62 % (37) ; Sirius 55 % (40) ; Deneb 54 % (35) ; Algol 52 % (27) ; Vega 51 % (43) |
| Zamba | 56 % | 97 | Drill 66 % (29) ; Kifaru 64 % (42) ; Kito 62 % (26) ; Bogo 59 % (54) ; Dzata 56 % (36) ; Bok 53 % (38) ; Sobek 52 % (29) ; Takouba 35 % (37) |
| Nécro | 54 % | 89 | Philipp 71 % (42) ; Oktav 60 % (25) ; Félix 57 % (28) ; Herni 53 % (34) ; Amanda 52 % (27) ; Slam 49 % (41) ; Alfred 46 % (48) ; Ernest 41 % (22) |
| Dévian | 54 % | 80 | Stig 76 % (17) ; Ymir 70 % (30) ; Ulf 61 % (33) ; Grim 57 % (30) ; Snaer 54 % (24) ; Frigg 44 % (32) ; Virgil 43 % (37) ; Hönur 41 % (37) |
| Scribs | 46 % | 72 | Sukel 62 % (29) ; Oka 61 % (18) ; Blac 53 % (32) ; Kuntur 45 % (22) ; Kujom 43 % (28) ; Koav 41 % (32) ; Skara 36 % (28) ; Maboa 30 % (27) |
| Gnome | 45 % | 105 | Berim 56 % (50) ; Muryn 55 % (58) ; Duna 48 % (42) ; Brumin 41 % (54) ; Zefyn 39 % (36) ; Fenka 35 % (40) ; Groum 31 % (35) |
| Elfe | 37 % | 84 | Malfuri 62 % (37) ; Nerdaël 43 % (44) ; Vivécorce 33 % (33) ; Elowen 33 % (30) ; Elyth 32 % (34) ; Wyrn 29 % (38) ; Galmir 22 % (36) |
| Hexapoda | 33 % | 95 | Sono 50 % (28) ; Kumado 44 % (43) ; Wagu 39 % (31) ; Jindo 34 % (32) ; Mitsuki 33 % (33) ; Akito 29 % (56) ; Shinzu 24 % (38) ; Hotaru 4 % (24) |
| Nalga | 22 % | 95 | Tavaké 41 % (29) ; Aata 40 % (42) ; Hunapo 26 % (42) ; Vanatü 25 % (20) ; Onu 14 % (37) ; Kraama 13 % (38) ; Marama 11 % (35) ; Toa 10 % (42) |

Lecture :

- Une faction apparaît dans 72 à 105 parties : la marge d'erreur est d'environ 10 points. Un héros apparaît dans 17 à 58 parties : la marge est de 13 à 24 points.
- Le taux d'un héros dépend d'abord de sa faction. Il faut le comparer à la ligne de sa faction, pas aux autres héros du jeu.
- Meilleurs trios : l'échantillon est trop petit. La série contient 453 trios différents, vus 2 fois en médiane et 13 fois au plus. Aucun classement de trios n'est donné.

Trois remarques sur l'outil, relevées en passant :

- Le tirage des trios n'est pas uniforme. `pickComp` mélange avec `sort(() => rng() - 0.5)`, ce qui favorise certains rangs de la liste : Muryn sort 58 fois et Groum 35 fois, Akito 56 fois et Sono 28 fois, Bogo 54 fois et Kito 26 fois. Les effectifs par héros sont donc inégaux.
- Les 7 erreurs sont de deux sortes : « Ce n'est pas la phase de combat » (4 fois) et « a déjà été activé ce tour » (3 fois, avec Sukel, Malfuri et Shinzu). Elles viennent de la boucle du bot ou du moteur, pas d'un héros en particulier d'après ce petit nombre.
- Aucune partie n'a dû être départagée par le bot à la limite de 14 tours : toutes se sont terminées dans le moteur.
