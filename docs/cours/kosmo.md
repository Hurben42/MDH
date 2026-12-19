# Kosmo

*Une armée de tireurs et de mages sans corps à corps : elle pose des étoiles, les relie en constellation et fait du plateau son terrain.*

## L'essentiel

- Posez vite **trois étoiles** : dans leur zone, vos héros gagnent MOUV, dés de SORT et dés d'ATT, et l'ennemi les perd.
- Jouez avec la lune : le tour 2 (lune croissante) les étoiles sont gratuites, le tour 3 (pleine lune) vos tirs et sorts près d'une étoile ont +1D, le tour 4 (lune décroissante) vous avez 11 PE.
- Restez à distance : aucun Kosmo ne frappe au contact. Un Kosmo engagé ne peut plus tirer.
- Servez-vous des étoiles comme portails (Sirius), puits (Rigel), murs (Vega) et rampes de lancement (Deneb).
- Tenez vos étoiles en vie : un ennemi qui s'arrête dessus les éteint.

## Règle de faction

**Les étoiles.**
- Chaque Kosmo a une compétence **Étoile de…** (1 PE, rang I) : il pose son étoile sur une case libre à 3 cases ou moins, sans ligne de vue.
- Une seule étoile par héros : la nouvelle remplace l'ancienne. Vega en a deux (**Carte du ciel**) et peut poser les deux dans la même activation.
- Une étoile ne gêne ni le passage ni la vue.
- Un ennemi qui **termine son déplacement** sur une étoile l'éteint. Poussé ou tiré dessus, il ne l'éteint pas. L'étoile s'éteint aussi si son héros est mis hors de combat.

**Les traits.**
- Toutes les étoiles d'une équipe sont reliées entre elles, sans condition de distance : trois étoiles font un triangle.
- Un ennemi dont le déplacement franchit un trait, ou s'y arrête, perd **1 PV**, une fois par tour de jeu.
- Un Kosmo debout sur une étoile ou sur un trait est **à l'abri** : +1D en défense.

**Le ciel étoilé (la zone).** La zone, c'est le carré de 3 × 3 autour de chaque étoile, plus une case de chaque côté de chaque trait. Seul le nombre d'étoiles en jeu compte :

| Étoiles en jeu | Vos héros dans la zone | Les ennemis dans la zone |
|---|---|---|
| 1 | +1 MOUV | −1 MOUV |
| 2 | en plus +1D de SORT | en plus −1D de SORT |
| 3 ou plus | en plus +1D d'ATT (corps à corps et tir) | en plus −1D d'ATT |

**La lune (Pouvoir lunaire).** Une phase par tour de jeu, toujours dans cet ordre :

| Tour | Phase | Effet |
|---|---|---|
| 1, 5, 9, 13 | Nouvelle lune | Un Kosmo ne peut pas être visé à plus de 4 cases. |
| 2, 6, 10, 14 | Lune croissante | Poser son étoile coûte 0 PE. |
| 3, 7, 11 | Pleine lune | +1D aux tirs et à la magie d'un Kosmo à 1 case ou moins d'une étoile alliée. |
| 4, 8, 12 | Lune décroissante | L'armée a +1 PE pour ce tour de jeu (11 PE au lieu de 10). |

**Yeux de nuit.** Un Kosmo n'est jamais aveuglé, d'où que vienne l'Aveuglement.

**Sans arme.** Aucun Kosmo n'a d'attaque au corps à corps (ATT 0). Un Kosmo au contact d'un ennemi ne peut pas prendre un **Portail**.

À vérifier : la note de jeu de **Carte du ciel** (skillDefs.js) dit « ses étoiles se relient à 6 cases », mais le moteur (starLinks, kosmo.js) relie toutes les étoiles sans limite de distance. Ce cours suit le moteur.

## Capacités hors normes

- **Sirius — Portail** (1 PE) : téléporte un allié (ou lui-même) de la zone de 3 × 3 d'une étoile vers la zone de 3 × 3 d'une autre. Avec **Passeur**, l'allié gagne +1D en défense et +1 MOUV jusqu'à la fin du tour. **Grand passage** (4 PE) ramène tous les Kosmo autour d'une étoile, même au contact d'un ennemi.
- **Vega — Trait de lumière** (3 PE) : un trait devient un mur jusqu'à la fin du tour de jeu. Les ennemis ne le traversent pas et ne s'y arrêtent pas, mais il ne bloque pas la vue.
- **Altaïr — Ricochet** (4 PE) : sans cible ni portée. Il tire à 3 dés sur chaque ennemi à 2 cases ou moins de n'importe quelle étoile alliée, où qu'elle soit sur la carte.
- **Algol — Implosion** (4 PE) : une étoile s'effondre. Chaque ennemi du carré de 5 × 5 est tiré de 2 cases vers elle, puis chaque ennemi du carré de 3 × 3 perd 3 PV. L'étoile disparaît.
- **Mira — Pleine lune** (4 PE) : la lune passe tout de suite en pleine lune pour le reste du tour, et chaque ennemi à 1 case ou moins d'une étoile alliée perd 2 PV.
- **Wezen — Lentille** (3 PE) : jusqu'à la fin du tour, chaque Kosmo peut mesurer la portée et la ligne de vue de son tir ou de sa magie depuis le trou noir de Wezen.

À vérifier : la fiche donne **Portail** à 2 PE, le code à 1 PE ; **Passeur** donne en plus +1 MOUV dans le code ; **Implosion** tire de 2 cases dans le code. Ce cours suit le code.

À vérifier : la fiche ne parle ni de **Wezen** (8e Kosmo, mage, trou noir) ni de **Péage** (6e compétence de Sirius, 2 PE).

## Synergies

- **Vega + n'importe quel Kosmo** : Vega pose deux étoiles, un allié en pose une troisième. Le palier de 3 étoiles (+1D d'ATT) arrive dès le premier tour de pose.
- **Sirius + Altaïr** : **Portail** dépose Altaïr sur une étoile. **Œil d'aigle** lui donne alors +2 de portée (6 + 2 = 8 cases) et l'abri +1D en défense.
- **Rigel + Altaïr** : **Attraction** tire les ennemis d'une case vers une étoile, puis **Pluie d'étoiles** sur cette étoile fait −3 PV au lieu de −2 (une étoile alliée est dans la zone).
- **Rigel + Algol** : **Attraction** (1 case) puis **Implosion** (2 cases) resserrent les ennemis ; l'Implosion fait −3 PV dans le carré de 3 × 3.
- **Vega + Deneb** : les deux étoiles de Vega tracent un long trait à travers les lignes ennemies. **Filante** de Deneb le parcourt et blesse tout ce qui le touche.
- **Mira + n'importe quel tireur** : **Pleine lune** force la phase : +1D aux tirs et à la magie près d'une étoile, même au tour 1, 2 ou 4.

## Combos pas à pas

Rappel des rangs : une compétence de 1 ou 2 PE est de rang I (acquise dès le départ) ; 3 PE, rang II (éveil au palier de 3 XP) ; 4 ou 5 PE, rang III (éveil au palier de 6 XP). Une attaque de base coûte 1 PE.

### 1. Le passeur et l'aigle

- Héros : Sirius, Altaïr.
- PE : 4 (2 en lune croissante). Tout est de rang I.

1. Altaïr pose **Étoile de l'Aigle** à côté de lui (1 PE, 0 en lune croissante). Il reste dans le carré de 3 × 3 de son étoile.
2. Sirius pose **Étoile du Grand Chien** loin devant, sur une case d'où l'on voit l'ennemi (1 PE, 0 en lune croissante). Il doit être à 3 cases ou moins de cette case.
3. Sirius lance **Portail** (1 PE) sur Altaïr : Altaïr apparaît sur la case de l'étoile de Sirius. **Passeur** : +1D en défense et +1 MOUV jusqu'à la fin du tour.
4. Altaïr s'active. Sur l'étoile, **Œil d'aigle** lui donne 8 cases de portée, et l'abri +1D en défense.
5. Altaïr tire (1 PE) sur un ennemi à 7 ou 8 cases. En pleine lune, il lance +1D. Avec trois étoiles en jeu, encore +1D.

Résultat : un tir de 5 à 7 dés sur une cible qui ne peut pas répondre (la plupart des tireurs ont 6 cases ou moins), et un Altaïr à 2D de défense en plus.

### 2. Le puits d'Orion

- Héros : Rigel.
- PE : 7 (6 en lune croissante). **Effondrement** est de rang III.

1. Rigel pose **Étoile d'Orion** (1 PE, 0 en lune croissante) sur une case libre à 3 cases ou moins de lui, au milieu d'un groupe d'ennemis (idéalement à 2 cases de chacun).
2. Toujours dans la même activation, **Attraction** (2 PE) sur cette étoile : chaque ennemi du carré de 5 × 5 est tiré d'une case vers elle.
3. **Effondrement** (4 PE) sur la même étoile : chaque ennemi du carré de 3 × 3 perd 3 PV et subit Immobilisation. L'étoile reste.
4. Au tour suivant, **Pesanteur** : un ennemi qui commence son activation dans le carré de 5 × 5 de l'étoile de Rigel a −1 MOUV.

Résultat : deux ou trois ennemis regroupés, −3 PV chacun, immobilisés. Une cible parfaite pour **Ricochet** ou **Pluie d'étoiles** d'Altaïr au tour suivant.

### 3. La comète

- Héros : Vega, Deneb.
- PE : 6 (3 en lune croissante). Tout est de rang I.

1. Vega pose ses deux étoiles avec **Étoile de la Lyre** (1 PE chacune, 0 en lune croissante), de part et d'autre de la ligne ennemie : le trait passe à travers les ennemis ou à côté d'eux.
2. Deneb pose **Étoile du Cygne** à 1 case ou moins d'elle (1 PE, 0 en lune croissante). Il y a maintenant 3 étoiles : +1D d'ATT dans la zone.
3. Deneb lance **Filante** (2 PE) vers une étoile de Vega : elle file le long du trait et arrive près de cette étoile. Chaque ennemi sur le trait, ou sur une case qui le touche, perd 1 PV. Elle peut le faire même au contact d'un ennemi.
4. **Sillage** : son prochain tir de l'activation inflige Brûlure s'il blesse.
5. Deneb tire (1 PE) sur un ennemi à 3 cases ou moins : TIR 4 + 1D (trois étoiles) = 5D, avec Brûlure s'il blesse.

Résultat : −1 PV sur tout un rang d'ennemis, Deneb repositionnée sans attaque d'opportunité, et une Brûlure sur la cible.

## Faiblesses et parades

- **Aucun corps à corps.** Un ennemi au contact empêche le tir et le Portail. Parade : restez à plus d'une case, utilisez **Filante** ou **Grand passage** pour vous dégager, ou **Trait de lumière** pour bloquer le chemin.
- **Fragiles.** 11 à 12 PV, aucune armure ; seul Algol encaisse (23 PV, **Coque**). Parade : jouez sur l'abri (+1D en défense sur une étoile ou un trait) et la nouvelle lune (pas de tir sur vous à plus de 4 cases).
- **Dépendants des étoiles.** Sans étoile, presque aucune compétence ne marche. Parade : posez vos étoiles hors de portée de marche ennemie, et reposez-les en lune croissante (gratuit).
- **Lents à démarrer.** Le tour 1 sert à poser. Parade : gardez les grosses compétences pour le tour 4 (11 PE).
- **Sans Sirius, pas de téléportation.** Seule Deneb file d'étoile en étoile.

## Jouer contre elle

- Allez au contact : un Kosmo engagé ne tire plus, ne prend plus de Portail, et n'a aucune attaque pour vous répondre.
- Terminez vos déplacements sur leurs étoiles pour les éteindre. Chaque étoile en moins fait perdre un palier (MOUV, puis SORT, puis ATT). Attention : éteindre le trou noir de Wezen coûte 2 PV.
- Frappez tôt : au tour 1, leur dessin n'est pas posé. Approchez à 4 cases ou moins pour les viser en nouvelle lune. Inutile de les aveugler, ils sont immunisés.

## Chez elle : Verrière des constellations

Arène `kosmo` dans `DRAFT_ARENAS` de maps.js, 18 × 18 cases, jouable par `?arene=kosmo`. Un plateau de verre posé sur le ciel, avec des cristaux d'étoile et des lunettes d'or (décors hauts, qui coupent la vue), des orbes et deux bases de bannière.

**Pluie de météorites.** À partir du tour 2, au début de chaque tour, trois météorites frappent chacune une zone de 3 × 3 tirée au hasard. Chaque héros dans une zone perd 1 PV et subit Aveuglement.

**Protection étoilée.** Si une des trois météorites tombe sur une étoile posée (de n'importe quelle équipe), les Kosmo ne subissent rien de la pluie ce tour-là.

Comment en profiter :
- Les Kosmo ne sont jamais aveuglés : la pluie ne leur coûte au pire que 1 PV, alors qu'elle aveugle l'adversaire (portée réduite à rien pour ses tirs).
- Plus vous avez d'étoiles, plus la Protection étoilée a de chances de partir.
- Les décors hauts coupent la vue : **Flèche filante**, **Ricochet**, **Lentille** et les compétences d'étoile (sans ligne de vue) passent quand même.

## Trio pour débuter

- **Vega** : deux étoiles par tour, le palier de 3 étoiles arrive vite. Ses compétences de rang I (**Étoile de la Lyre**, **Compas**) sont simples.
- **Altaïr** : le seul vrai tireur. Il apprend à se placer sur une étoile ou un trait (portée +2, abri).
- **Algol** : 23 PV et **Coque** ; il tient le terrain pendant que les deux autres tirent. **Regard fixe** (2 PE) immobilise sur 3+.

## Leçon proposée (didacticiel)

**Arène :** Verrière des constellations (18 × 18). La leçon commence au **tour de jeu 2 (lune croissante)**, pour que les étoiles soient gratuites.
**Couper :** la pluie de météorites (elle commence au tour 2). On peut la remontrer à la fin, en bonus, avec une zone tirée sur une étoile.
**Élève :** Vega (5, 9), Sirius (4, 12), Altaïr (5, 13).
**Ennemis (Nains) :** Thorak (11, 9), Baldur (15, 6).
**Durée :** un tour de jeu, environ 4 minutes. 10 PE ; la leçon en dépense 2.

1. **Regardez la lune.** Consigne : « Le bloc de la lune dit Lune croissante : poser une étoile ne coûte rien ce tour. » Action : aucune, clic sur Suivant. L'élève voit le bloc de la lune et la phase suivante (pleine lune).
2. **Deux étoiles pour Vega.** Consigne : « Activez Vega. Posez Étoile de la Lyre en (8, 7), puis encore en (8, 11). » Action attendue : deux poses, 0 PE. L'élève voit un trait de lumière entre les deux étoiles, la zone du ciel étoilé s'allumer, et le texte vert « Ciel étoilé » sur Vega (+1 MOUV, +1D de SORT).
3. **Le trait qui blesse.** Thorak (script) marche de (11, 9) à (8, 10) et s'arrête sur le trait (on évite la case à orbe (8, 9)). L'élève voit « Trait franchi » et −1 PV sur Thorak, puis « Ciel étoilé adverse » en rouge : Thorak a −1 MOUV et −1D de SORT dans la zone.
4. **La troisième étoile.** Consigne : « Activez Sirius. Posez Étoile du Grand Chien en (6, 13). » Action attendue : une pose, 0 PE. L'élève voit le triangle se fermer et le palier 3 : +1D d'ATT pour ses héros dans la zone, −1D d'ATT pour Thorak.
5. **Le Portail (capacité hors normes).** Consigne : « Toujours avec Sirius, lancez Portail sur Altaïr, et choisissez la case de l'étoile de Vega en (8, 7). » Action attendue : Portail, 1 PE. L'élève voit Altaïr disparaître et réapparaître sur l'étoile, avec « Passeur » (+1D en défense, +1 MOUV).
6. **Baldur passe.** Baldur (script) ne bouge pas. Message : « Baldur tire à 6 cases : Altaïr, à 7 cases, est hors de sa portée. »
7. **Le tir de l'aigle (combo).** Consigne : « Activez Altaïr. Sur une étoile, Œil d'aigle lui donne 8 cases de portée. Tirez sur Baldur. » Action attendue : tir de base, 1 PE. Dés à prévoir : ATT : 6, 6, 5, 4, 2, 1 (5 de TIR + 1D du palier de 3 étoiles) ; DEF de Baldur : 5, 2, 1, 1. L'élève voit 6 dés d'attaque et Baldur perdre des PV sans pouvoir répondre.
8. **Bilan.** Message : « Une étoile ne gêne personne, mais trois étoiles changent le plateau. Au prochain tour : pleine lune, +1D aux tirs près d'une étoile. » En bonus, on peut montrer une météorite qui tombe sur une étoile : « Protection étoilée ».
