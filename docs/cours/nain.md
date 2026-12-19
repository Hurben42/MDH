# Nain

*Des bagarreurs robustes qui encaissent le premier coup, puis le rendent avec des critiques, du saignement et du feu.*

## L'essentiel

- Beaucoup de PV et des guerriers à 5 ou 6 dés d'ATT (Thorak 6, Frym 6, Faria 5, Merlo 5).
- **Rancune** : l'ennemi qui critique un Nain est marqué jusqu'à sa chute. Ensuite, chaque critique d'un Nain contre lui fait +1 DMG.
- Merlo transforme une attaque ordinaire en pluie de critiques avec **Tournée générale** (+1D et critique sur 5+).
- Saignement et brûlure préparent les dégâts directs, sans jet ni armure (**Grand cru**, **Trempe**).
- On joue groupé : les bonus des Nains passent par le contact ou par une courte distance.

## Règle de faction

**Rancune** (passif d'armée, chaque Nain l'a).

- Un ennemi qui fait au moins un **critique** sur un Nain est marqué **Rancune**. La marque reste jusqu'à ce qu'il tombe.
- La marque vaut pour toute l'armée naine, pas seulement pour le Nain touché.
- Contre un ennemi marqué, chaque **critique** d'un Nain fait **+1 DMG**. Au corps à corps comme au tir.
- Exemple : Thorak fait 3 critiques sur un ennemi marqué. Il ajoute 3 DMG à son attaque.
- La marque ne se pose que sur une attaque avec des dés (attaque de base ou compétence qui attaque). Les dégâts directs (« -X PV ») ne la posent pas.
- Contre les Drakko, la Rancune ne sert à rien : leur **Aura protectrice** change tout critique en simple touche, donc aucun critique, donc aucun bonus.

À vérifier : l'ancienne règle de faction, la Forge (jauge de chaleur), est en pause. Son code reste dans `factions.js` et `combat.js`, mais aucun Nain ne l'a.

## Capacités hors normes

- **Merlo — Tournée générale** (2 PE, rang I) : les alliés à 1 case autour de lui (diagonales comprises) gagnent +1D ATT jusqu'à la fin du tour de jeu, et leur prochaine attaque critique sur 5+. Utilisable même après une course. Aucune autre faction ne rend une équipe entière aussi « critique ».
- **Merlo — Vendange** (passif) : quand sa Main-crochet fait saigner (1D6 sur 4+, après chacune de ses attaques), l'équipe gagne **+1 PE**, une fois par tour de jeu. Un assassin qui rapporte des PE.
- **Korso — Pillage** (coût de la compétence volée, rang I) : il choisit un ennemi en vue, à portée de tir, et lance aussitôt une de ses compétences actives éveillées comme si c'était la sienne. Le rang volé ne dépasse jamais le plus haut rang que Korso a éveillé. Aucun autre héros ne vole un sort.
- **Brenna — Trempe** (4 PE, rang III) : sur un ennemi, -2 PV, et -2 PV de plus s'il brûle (la brûlure s'éteint). Sur un allié, +2 PV et **toutes** ses conditions retirées. Un même sort qui tue ou qui sauve.
- **Brenna — Fille de la forge** et **Frym — Cœur de braise** (passifs) : Brenna ignore aveuglement et immobilisation ; Frym ignore l'immobilisation. Ils passent un portail sans subir la sortie (voir l'arène).
- **Frym — Sang bouillant** (passif) : à 7 PV ou moins, +2D ATT au corps à corps. Sa **Rage dévorante** lui retire 1 PV à chaque attaque au corps à corps : il entre de lui-même dans la zone de rage.

## Synergies

- **Merlo + Thorak + Frym** : la Tournée générale donne +1D et le critique sur 5+ aux deux guerriers à 6 dés. Thorak attaque à 7 dés, Frym à 7 (9 s'il est à 7 PV ou moins).
- **Brenna + Merlo** : la **Rosée** (2 PE) rend +1 PV par critique à l'allié ciblé. Avec la Tournée, l'allié critique sur 5+ : la Rosée soigne bien plus souvent.
- **Merlo ou Thorak + Merlo (Grand cru)** : **Grand cru** exige une cible qui saigne. **Cadavre de bouteille** (Merlo, 2 PE), **Double tranchant** (Thorak, 1 PE) ou la Main-crochet posent le saignement.
- **Baldur ou Frym + Brenna** : **Pétarade** (Baldur, 3 PE, zone 2 × 2, brûlure sans jet) ou **Souffle du balrog** (Frym, 4 PE, ligne de 4, brûlure) allument la cible ; la **Trempe** retire alors 4 PV directs au lieu de 2.
- **Brenna + Frym ou Thorak** : **Danse des enclumes** (3 PE) rend +1 ARMURE aux alliés à 2 cases ou moins, sans dépasser l'armure de départ. Frym a 6 d'armure, Thorak 4 : il y a de quoi réparer.
- **Bromm + Frym** : **Marteau consacré** (2 PE) rend +2 PV à l'allié le plus mal en point à 2 cases, si l'attaque blesse. Il compense les PV que Frym perd par sa Rage dévorante.

## Combos pas à pas

### 1. Rancune et Rosée

- Héros : Brenna, Merlo, Thorak.
- PE : 2 + 2 + 1 = **5 PE**, sur un tour de jeu. Tout est de rang I.
- Condition : la cible est marquée Rancune (elle a critiqué un Nain plus tôt dans la partie).

1. Brenna lance **Rosée** sur Thorak (portée 5).
2. Merlo se place sur une case voisine de Thorak et lance **Tournée générale**.
3. Thorak attaque la cible marquée : 6 + 1 = 7 dés, critique sur 5+.

Résultat attendu : avec 7 dés, environ 2 à 3 critiques. Chaque critique passe sans parade, fait +1 DMG (Rancune) et rend +1 PV à Thorak (Rosée). Exemple : 6, 5, 5, 4, 3, 2, 1 donne 3 critiques et 1 touche, soit au moins 6 dégâts et +3 PV pour Thorak. Chaque critique rapporte aussi 1 XP.

### 2. Braise et Trempe

- Héros : Brenna (et Baldur ou Frym pour la variante sûre).
- PE : 2 + 4 = **6 PE**, sur un tour de jeu. **Souffle de braise** est de rang I, **Trempe** de rang III (Brenna à 6 XP).

1. Brenna lance **Souffle de braise** sur une ligne de 3 cases : -2 PV à chaque héros touché, alliés compris. Un dé par héros : sur 3+, brûlure.
2. Dans la même activation, elle lance **Trempe** sur un ennemi qui brûle : -2 PV, puis -2 PV de plus, et la brûlure s'éteint.

Résultat attendu : -6 PV directs sur la cible si la brûlure a pris (deux chances sur trois), -4 PV sinon. Aucune défense, aucune armure.
Variante sûre : Baldur ouvre avec **Pétarade** (3 PE, rang II, -2 PV et brûlure sans jet), puis Brenna lance **Trempe** : -6 PV pour 7 PE.

### 3. Grand cru

- Héros : Merlo.
- PE : 2 + 1 + 4 = **7 PE** (6 PE si la Vendange rend 1 PE). **Cadavre de bouteille** est de rang I, **Grand cru** de rang III (Merlo à 6 XP).

1. Merlo lance **Cadavre de bouteille** sur un ennemi à 3 cases ou moins, en vue : -1 PV et saignement.
2. Il va au contact et attaque (5 dés). Après l'attaque, la Main-crochet lance 1D6 : sur 4+, saignement, et la Vendange rend 1 PE à l'équipe (une fois par tour de jeu).
3. Il lance **Grand cru** sur la cible qui saigne : -3 PV, et Merlo récupère 3 PV.

Résultat attendu : 4 PV directs, une attaque à 5 dés, et Merlo regagne 3 PV. Le saignement retire encore 1 PV à la fin du tour.

## Faiblesses et parades

- **Armure et défense moyennes** : Merlo, Korso et Brenna ont 0 d'armure. Parade : Bromm (**Sceau de protection**, +1D DEF et +1 ARMURE, 2 PE) et Brenna (**Danse des enclumes**) sur les héros exposés.
- **Une seule mage** (Brenna) et peu de soins. Parade : Brenna ou Bromm dans chaque trio qui veut durer ; **Grand cru** et la **Rosée** rendent des PV en attaquant.
- **Lents** : Thorak, Frym, Bromm et Korso ont 4 de MOUV. Parade : **Oracle de l'Ours** (Faria, +2 MOUV) ; **Cornes du balrog** (Frym, charge à 2 cases) ; **Abordage** (Korso, bond de 3 cases).
- **Ils doivent rester groupés** pour la Tournée générale. Une zone de dégâts les punit. Parade : se coller seulement au moment de frapper, et garder Brenna hors de sa propre ligne de **Souffle de braise**.
- **La Rancune dépend de l'ennemi** : tant qu'il n'a pas critiqué un Nain, elle ne donne rien. Contre les Drakko, jamais.

## Jouer contre elle

- Évitez d'offrir des critiques inutiles sur un Nain : chaque ennemi marqué devient une cible prioritaire pour toute leur armée. Préférez les dégâts directs et les états.
- Tuez ou éloignez Merlo d'abord : 17 PV, 0 armure, 3 dés de DEF. Sans lui, pas de Tournée générale ni de Vendange. Repousser un guerrier avant l'activation de Merlo casse aussi le combo.
- Retirez la brûlure avant que Brenna ne lance **Trempe**, ou restez hors de sa portée (5 cases). Ne vous groupez pas en ligne face à Frym (**Souffle du balrog**, 4 cases).

## Chez elle : Mines de mithril

Arène `nain` (dans le tirage), 15 × 15, plateau aux coins coupés.

- Au centre, une **statue colossale** de 4 cases ; quatre statues en carré autour, et des gisements de mithril. Ils bloquent passage et vue.
- **Deux portails**, dans deux coins opposés. Passer coûte **1 PE**. À la sortie, le héros est **immobilisé** jusqu'à la fin du tour ; sur 1 ou 2 au 1D6, il est aussi **aveuglé**. Les mages et les tireurs résistent sur 4+.
- **Deux bannières** dans les deux autres coins, et deux cases à orbes près du centre.
- Aucun effet d'entre-tours : pas de tempête, pas de bête qui charge.

Comment les Nains en profitent :

- **Brenna** (Fille de la forge) sort d'un portail sans immobilisation ni aveuglement. **Frym** (Cœur de braise) en sort sans immobilisation. Ils peuvent traverser le plateau et frapper dans le même tour.
- Les statues coupent les lignes de tir : les Nains, lents, s'en servent pour approcher à couvert, puis jouent la Tournée générale derrière la statue colossale.
- Sans effet d'arène, le plan est simple : tenir le centre et ses orbes, où les Nains se battent groupés.

## Trio pour débuter

- **Thorak** : 18 PV, 4 d'armure, 6 dés d'ATT. Il cogne fort sans rien préparer, et **Double tranchant** (1 PE) fait saigner.
- **Merlo** : **Tournée générale** et **Cadavre de bouteille** sont de rang I. Il apprend à jouer « au contact des alliés ».
- **Brenna** : la seule mage, à 5 cases. **Rosée** et **Souffle de braise** dès le départ, **Trempe** plus tard. Elle ne craint ni l'aveuglement ni l'immobilisation.

## Leçon proposée (didacticiel)

**Titre : « Rancune ! »** — 4 à 5 minutes, Mines de mithril, un tour de jeu.

- Élève : **Thorak** (commence à 14 PV sur 18, armure 4), **Merlo**, **Brenna**.
- Adversaire (Nalga) : **Kraama** (assassin, 12 PV, 0 armure, 3 DEF, 4 ATT) et **Tavaké** (mage, reste en retrait).
- Positions : les Nains au sud de la statue colossale, Thorak devant, Merlo à 2 cases derrière lui, Brenna à 4 cases de Thorak. Kraama au contact de Thorak. Tavaké à 6 cases, derrière une statue.
- Effet d'arène : aucun à couper. Les portails ne servent pas dans la leçon.
- Budget : 10 PE ; la leçon en dépense 6 et en regagne 1.

1. **Consigne : « Kraama attaque Thorak. Regardez ses dés. »**
   Action (adversaire) : Kraama attaque Thorak. Dés : ATT 6, 6, 3, 1 ; DEF de Thorak 4, 1.
   L'élève voit : deux critiques imparables, 2 dégâts absorbés par l'armure (4 → 2). Kraama reçoit la marque **Rancune**.
2. **Consigne : « Kraama est marqué. Contre lui, chaque critique d'un Nain fera +1 DMG. »**
   Action : l'élève survole la marque sur Kraama et lit la bulle.
   L'élève voit : l'état Rancune et son explication.
3. **Consigne : « Brenna : lancez Rosée sur Thorak. »**
   Action : Brenna, **Rosée** (2 PE) sur Thorak.
   L'élève voit : les gouttelettes sur Thorak, -2 PE.
4. **Consigne : « Tavaké joue. »**
   Action (adversaire) : Tavaké se déplace derrière une statue, sans attaquer.
   L'élève voit : l'alternance des activations.
5. **Consigne : « Merlo : placez-vous à côté de Thorak et de Kraama, puis lancez Tournée générale. »**
   Action : Merlo se déplace, **Tournée générale** (2 PE).
   L'élève voit : Thorak gagne +1D ATT et « critique sur 5+ ». Merlo n'en profite pas lui-même.
6. **Consigne : « Merlo : attaquez Kraama. »**
   Action : attaque de base de Merlo (1 PE). Dés : ATT 6, 4, 3, 2, 1 ; DEF de Kraama 4, 2, 1 ; Main-crochet 5.
   L'élève voit : 1 critique (+1 DMG de Rancune), la touche parée, 2 dégâts (Kraama 12 → 10). Saignement, puis **Vendange** : +1 PE pour l'équipe.
7. **Consigne : « Thorak : frappez Kraama. C'est le combo. »**
   Action : attaque de base de Thorak (1 PE), 7 dés. Dés : ATT 6, 5, 5, 4, 3, 2, 1 ; DEF de Kraama 4, 2, 1.
   L'élève voit : 3 critiques (le 6 et les deux 5), 1 touche parée. 3 dégâts + 3 de Rancune = 6 dégâts (Kraama 10 → 4). La Rosée rend +3 PV à Thorak (14 → 17). Thorak gagne 3 XP : un point d'éveil de rang II.
8. **Consigne : « Fin du tour : le saignement agit. »**
   Action : l'élève termine le tour.
   L'élève voit : Kraama perd 1 PV (4 → 3). Bilan affiché : Rancune (+3 DMG), Tournée (critique sur 5+), Rosée (+3 PV), Vendange (+1 PE).

Les jets de rôle ne tombent pas dans cette leçon : Kraama n'a pas d'armure (pas de Brise-garde) et personne n'est tank.

## À vérifier

- À vérifier : `docs/combos-par-faction.md` dit que la Tournée générale fait critiquer sur 4+ ; le code (`skillDefs.js`, `next: { critMin: 5 }`) et `docs/competences.md` disent 5+. Ce cours suit le code.
- À vérifier : **Hache embrasée** (Frym) et **Tournée générale** préparent toutes deux la « prochaine attaque ». On ne sait pas si elles se cumulent ou si la seconde remplace la première.
- À vérifier : la marque Rancune se pose-t-elle sur un ennemi dont le critique a été annulé par un effet comme le Siphon de Zefyn ? Le code change ces critiques en touches avant le test de Rancune : a priori non.
