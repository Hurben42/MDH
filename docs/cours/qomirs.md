# Qomirs

*Une armée qui gagne par l'ordre de ses actions : chaque geste noue un nœud sur le quipu, et la bonne suite de trois nœuds déclenche une offrande gratuite.*

## L'essentiel

- Pensez en suites de trois actions, pas en actions isolées : le troisième nœud d'une offrande renforce l'action qui le noue, sans coût.
- Préparez sur deux tours : les nœuds restent d'un tour à l'autre. Une suite à deux rouges ou deux verts demande deux activations.
- Killari paie de ses PV pour donner des dés et des nœuds rouges à ses alliés.
- Gardez vos héros à l'abri des poussées : un Qomir repoussé ou tiré par l'ennemi perd son dernier nœud.
- Sans offrande, les Qomirs sont un peu faibles : jouez chaque activation pour en finir une.

## Règle de faction

**Le quipu.** Chaque Qomir porte une cordelette de **trois nœuds** (six pour Yupanki), affichée autour de son portrait. Chaque action noue un nœud, à la suite des autres :

| Nœud | Dieu | Action qui le noue |
|---|---|---|
| Rouge | Inti, le Soleil | une attaque de base (corps à corps, tir ou magie), qu'elle touche ou non |
| Vert | Pachamama, la Terre | un déplacement (marche ou course) d'au moins une case |
| Bleu | Illapa, la Foudre | une compétence active |

- Le quatrième nœud chasse le plus ancien : le quipu garde toujours les trois dernières actions, dans l'ordre.
- Les nœuds restent d'une activation à l'autre et d'un tour à l'autre.
- Un Qomir repoussé, tiré ou aspiré par l'ennemi perd son dernier nœud (sauf Rumi tant qu'il a de l'armure, et Sinchi, qu'on ne peut pas déplacer).
- L'adversaire voit les nœuds.

**L'offrande.** Quand les deux derniers nœuds plus celui qu'on noue forment une suite que le héros connaît, l'offrande part toute seule : elle renforce l'action qui noue ce troisième nœud, puis ces trois nœuds se dénouent. Un héros ne se déplace et n'attaque qu'une fois par activation, et chaque compétence ne sert qu'une fois par activation.

**Les offrandes communes** (tous les Qomirs) :

| Offrande | Suite | Effet |
|---|---|---|
| **La Griffe de Pachamama** | vert, vert, rouge | l'attaque blesse aussi chaque ennemi au contact de la cible : −1 PV |
| **Le Sang d'Inti** | rouge, rouge, bleu | la compétence ne coûte aucun PE |
| **L'Ombre du condor** | bleu, vert, rouge | après l'attaque, le héros devient invisible |

**Les offrandes propres** (premier passif de chaque héros, d'après le code) :

| Héros | Offrande | Suite | Effet |
|---|---|---|---|
| Rumi | **Mur de Sacsayhuamán** | rouge, bleu, vert | à l'arrivée du déplacement, Rumi et les alliés à son contact gagnent +2 d'armure jusqu'à la fin du tour |
| Yupanki | **Les Lames d'Inti** (dans **Six perles**) | rouge, bleu, rouge | l'attaque lance +2D |
| Wayra | **Vent des cimes** | rouge, vert, rouge | le tir repousse la cible de 2 cases |
| Tuta | **Nuit sans lune** | vert, rouge, vert | après ce déplacement, sa prochaine attaque lance +2D |
| Willka | **Colère d'Illapa** | bleu, bleu, rouge | la foudre saute sur l'ennemi le plus proche de la cible (3 cases au plus) : −2 PV |
| Killari | **Faveur de Mama Killa** | bleu, rouge, bleu | la compétence ne lui coûte aucun PV |
| Sinchi | **Coup de sabot** | bleu, rouge, vert | à l'arrivée du déplacement, chaque ennemi à son contact perd 1 PV |
| Samay | **Sommeil de la Terre** | bleu, bleu, bleu | la compétence touche aussi les ennemis au contact de sa cible |

**Les compétences qui nouent deux nœuds.** **Demi-lune** (Yupanki) et **Ruade** (Sinchi) nouent un bleu puis un rouge ; **Pas de velours** (Tuta) noue un bleu puis un vert. Seul le bleu peut finir une offrande ; le second nœud se noue après et reste.

À vérifier : la fiche docs/faction-qomirs.md est en retard sur le code pour les offrandes de Tuta, Wayra et Sinchi, pour **Têtu**, **Sang versé**, **Capacocha**, **Lianes**, **Songe**, **Coup au cœur** et **Éclipse**. Ce cours suit le code et docs/competences.md.

## Capacités hors normes

- **Yupanki — Six perles et Fil rouge** : son quipu garde six nœuds, et une offrande n'en dénoue que trois ; il en prépare deux à la fois. **Fil rouge** (1 PE) change la couleur de son dernier nœud avant de nouer le bleu : il fabrique la suite qu'il veut.
- **Killari — Sang versé** : ses compétences lui coûtent des PV en plus des PE (1, 2 ou 4). À chaque sacrifice, l'allié Qomir visé noue un nœud rouge. Il ne peut jamais se mettre K.O. lui-même.
- **Killari — Capacocha** (3 PE, 4 PV, rang II) : jusqu'à la fin du tour de jeu, aucune attaque ne fait descendre l'allié visé, à 4 cases ou moins, sous 1 PV.
- **Willka — Inti Raymi** (5 PE, rang III) : chaque ennemi à 6 cases ou moins, sans ligne de vue, perd 1 PV par nœud rouge porté par les Qomirs de son camp (3 au plus).
- **Sinchi — Têtu** : on ne peut ni le repousser ni le tirer. Il ne perd donc jamais de nœud.
- **Samay — Rêveur et Sommeil de la Terre** : ses compétences ignorent la ligne de vue ; sa troisième compétence de suite touche aussi les ennemis au contact de sa cible.

## Synergies

- **Killari + Tuta** : **Libation** donne +2D et un nœud rouge à Tuta. Si Tuta avait un vert, il a vert, rouge : sa marche finit **Nuit sans lune** (+2D). Voir le combo 2.
- **Killari + Willka** : chaque sacrifice de Killari met un nœud rouge sur un allié. Plus il y a de rouges dans l'armée, plus **Inti Raymi** fait mal (3 PV au plus).
- **Sinchi + tous** : **Caravane** (4 PE) charge jusqu'à 4 cases en ligne droite ; à l'arrivée, chaque Qomir allié au contact de Sinchi noue un vert. C'est un vert gratuit pour **Griffe de Pachamama**, **Nuit sans lune** ou **Mur de Sacsayhuamán**.
- **Rumi + les héros fragiles** : **Mur de Sacsayhuamán** (attaque, **Provocation**, marche) donne +2 d'armure à Rumi et à chaque allié à son contact. **Provocation** oblige en plus l'ennemi à frapper Rumi au corps à corps.
- **Tuta seul : Pas de velours puis attaque** : **Pas de velours** noue bleu puis vert ; l'attaque qui suit finit **L'Ombre du condor** (bleu, vert, rouge). Tuta frappe et devient invisible jusqu'à sa prochaine activation.
- **Sinchi seul : Ruade puis marche** : **Ruade** (2 PE) noue bleu puis rouge ; la marche qui suit finit **Coup de sabot** : −1 PV à chaque ennemi au contact à l'arrivée.

## Combos pas à pas

Rappel des rangs : une compétence de 1 ou 2 PE est de rang I (acquise dès le départ) ; 3 PE, rang II (palier de 3 XP) ; 4 ou 5 PE, rang III (palier de 6 XP). Une attaque de base coûte 1 PE.

### 1. Les Lames d'Inti en une activation

- Héros : Yupanki.
- PE : 2 (**Fil rouge** 1 + attaque 1). Rang I.
- Suite de nœuds : vert → (le vert devient rouge) + bleu → rouge = **rouge, bleu, rouge**.

1. Yupanki marche au contact d'un ennemi. Nœud : vert. Quipu : vert.
2. Il lance **Fil rouge**, couleur **Rouge** (1 PE). Le vert devient rouge, puis le bleu de la compétence se noue. Quipu : rouge, bleu.
3. Il attaque (1 PE). Nœud rouge : la suite rouge, bleu, rouge finit **Les Lames d'Inti** : +2D. ATT 5 + 2 = 7 dés, allonge 2.
4. **Tumis jumeaux** : si un autre ennemi se tient sur la case juste derrière Yupanki, à l'opposé de la cible, il subit une seconde attaque (sans les +2D).
5. Les trois nœuds se dénouent. Avec **Six perles**, les nœuds plus anciens restent.

Résultat : une attaque à 7 dés dès le premier tour, pour 2 PE.

### 2. Le puma de la nuit

- Héros : Killari, Tuta.
- PE : 2 (**Libation** 1 + attaque 1), plus 1 PV de Killari. Rang I.
- Suite de nœuds de Tuta : vert (tour 1) → rouge (donné par Killari) → vert = **vert, rouge, vert**.

1. Tour 1 : Tuta marche, sans attaquer ni lancer de compétence. Quipu de Tuta : vert.
2. Tour 2 : Killari lance **Libation** sur Tuta, à 4 cases ou moins (1 PE, Killari perd 1 PV). Tuta lancera +2D à sa prochaine attaque. **Sang versé** : Tuta noue un rouge. Quipu de Tuta : vert, rouge.
3. Tuta s'active et marche au contact de sa cible. Nœud vert : la suite vert, rouge, vert finit **Nuit sans lune** : sa prochaine attaque lance +2D. Les trois nœuds se dénouent.
4. Tuta attaque (1 PE) : ATT 5 + 2 (Libation) + 2 (Nuit sans lune) = 9 dés. Sur la Citadelle du Soleil, si Tuta a reçu le sang à la fin du tour 1, encore +1D : 10 dés.

Résultat : un assassin à 9 ou 10 dés d'attaque pour 2 PE.

### 3. La fête du Soleil gratuite

- Héros : Willka (avec un allié qui porte un nœud rouge, par exemple Tuta après le combo 2).
- PE : 2 (deux attaques magiques) au lieu de 7. **Inti Raymi** est de rang III.
- Suite de nœuds de Willka : rouge (tour 1) → rouge (tour 2) → bleu = **rouge, rouge, bleu**.

1. Tour 1 : Willka fait son attaque magique (1 PE), en dernière action. Il peut marcher avant, pas après. Quipu : …, rouge.
2. Tour 2 : Willka attaque d'abord, sans marcher avant (1 PE). Quipu : …, rouge, rouge.
3. Toujours dans la même activation, il lance **Inti Raymi**. La suite rouge, rouge, bleu finit **Le Sang d'Inti** : 0 PE au lieu de 5.
4. Les nœuds rouges sont comptés avant le bleu : les deux de Willka + un rouge d'un allié = 3. Chaque ennemi à 6 cases ou moins, même hors de vue, perd 3 PV.
5. Willka peut marcher après coup.

Résultat : −3 PV à tous les ennemis à 6 cases, pour 2 PE en deux tours.

## Faiblesses et parades

- **Aucun archer, et en pratique aucun tir.** Parade : **Rayon** de Willka et les compétences sans ligne de vue de Samay (**Rêveur**) remplacent le tir ; **Caravane** et **Feuilles de coca** rapprochent les guerriers.
- **Aucun soin, aucun retrait de malus.** Killari donne ses PV, personne ne les lui rend. Parade : **Capacocha** sur l'allié menacé, **Mur de Sacsayhuamán** pour l'armure, et des combats courts.
- **Une poussée casse une suite.** Parade : Rumi garde ses nœuds tant qu'il a de l'armure, Sinchi ne bouge jamais ; finissez vos offrandes dans la même activation quand c'est possible (combo 1).
- **Prévisibles.** Les nœuds sont visibles. Parade : Yupanki prépare deux offrandes à la fois et **Fil rouge** change la couleur au dernier moment.
- **Faibles à froid.** Sans offrande, leurs chiffres sont un peu en dessous de la moyenne.

## Jouer contre elle

- Repoussez, tirez ou aspirez le Qomir qui a deux nœuds amorcés : il perd le dernier et sa suite tombe. Visez en priorité ceux qui ne sont ni Rumi ni Sinchi.
- Lisez les quipus : deux nœuds posés annoncent la suite. Écartez-vous de Tuta quand il porte vert, rouge, et de Willka quand il porte rouge, rouge.
- Usez Killari : chaque sacrifice lui coûte des PV que rien ne rend. Sans lui, plus de Capacocha ni de nœuds offerts.

## Chez elle : Citadelle du Soleil

Arène `qomirs` dans `DRAFT_ARENAS` de maps.js, 16 × 16 cases, jouable par `?arene=qomirs`. Une esplanade de pierre blanche au sommet d'une cité inca. Ni bannière, ni portail, ni orbe : la partie se joue aux points. Tous les décors (perles de jade, pavés herbus) sont bas : on voit et on tire par-dessus.

**L'offrande au Soleil.** À la fin de chaque tour (sauf le dernier), chaque camp doit faire une offrande avant de valider la fin du tour :
- **le sang** : un héros de son choix perd 2 PV (il doit en avoir plus de 2) et lance +1D à sa prochaine attaque ;
- **ou l'énergie** : l'équipe aura 1 PE de moins au tour suivant, sans bonus.

Comment en profiter :
- Le +1D du sang s'ajoute aux autres dés préparés : **Libation** (+2D), **Nuit sans lune** (+2D), **Les Lames d'Inti** (+2D). Donnez le sang au héros qui va finir une offrande d'attaque.
- L'adversaire paie aussi : chaque tour, il perd 2 PV ou 1 PE.
- Le terrain ouvert sert Willka (**Rayon**, attaque magique) et Samay ; les décors bas n'arrêtent pas la vue.
- Sans soin, choisissez l'énergie quand vos héros sont trop bas.

## Trio pour débuter

- **Yupanki** : **Fil rouge** fait une offrande en une seule activation (combo 1). Il apprend à lire et à fabriquer une suite.
- **Rumi** : 18 PV, 3 d'armure, garde ses nœuds tant qu'il a de l'armure. **Mur de Sacsayhuamán** (attaque, **Provocation**, marche) se fait en une activation.
- **Killari** : il apprend à nourrir les autres (**Libation**, **Sang versé**) et à garder un œil sur ses PV.

## Leçon proposée (didacticiel)

**Arène :** Citadelle du Soleil (16 × 16).
**Garder :** l'offrande au Soleil : elle fait partie de la leçon.
**Élève :** Yupanki (9, 6), Tuta (2, 12), Killari (5, 10).
**Ennemis (Nains) :** Thorak (10, 9), Bromm (8, 9).
**Durée :** deux tours de jeu, environ 5 minutes. Compétences utilisées : toutes de rang I.

1. **Le quipu.** Consigne : « Activez Tuta et marchez jusqu'en (6, 11). Ne faites rien d'autre. » Action attendue : marche. L'élève voit la première perle de Tuta s'allumer en vert dans le bloc des Quipus.
2. **Bromm attend.** Bromm (script) passe son activation.
3. **Une offrande en une activation (combo 1).** Consigne : « Activez Yupanki. Marchez en (9, 9), entre Bromm et Thorak. Lancez Fil rouge et choisissez Rouge. Puis attaquez Thorak. » Action attendue : marche (vert), **Fil rouge** (le vert devient rouge, puis bleu), attaque (rouge). Avant l'attaque, l'élève survole Yupanki dans le bloc des Quipus : « Un nœud rouge : Les Lames d'Inti ». Puis il voit « Les Lames d'Inti » au-dessus de Yupanki. Dés à prévoir : ATT : 6, 6, 5, 4, 4, 2, 1 (5 + 2 dés) ; DEF de Thorak : 4, 1. Puis **Tumis jumeaux** frappe Bromm, juste derrière : ATT : 6, 5, 2, 1, 1.
4. **Thorak riposte.** Thorak (script) attaque Yupanki. Message : « Si un ennemi vous repousse, vous perdez votre dernier nœud. Thorak, lui, frappe sans pousser. »
5. **L'offrande au Soleil (arène).** Killari ne fait rien ce tour. Fin du tour : la fenêtre de l'offrande s'ouvre. Consigne : « Donnez le sang de Tuta. » Action attendue : offrande sang sur Tuta. L'élève voit −2 PV et « Béni par Inti : +1D » sur Tuta. L'adversaire (script) donne l'énergie.
6. **Le sang de Killari (capacité hors normes).** Tour 2. Consigne : « Activez Killari. Lancez Libation sur Tuta. » Action attendue : **Libation**, 1 PE ; Killari perd 1 PV. L'élève voit le quipu de Tuta passer à vert, rouge (**Sang versé**) et l'annonce « +2D » sur Tuta.
7. **Le puma de la nuit (combo 2).** Consigne : « Le quipu de Tuta attend un vert. Activez Tuta, marchez en (10, 10), puis attaquez Thorak. » Action attendue : marche (vert : **Nuit sans lune**), puis attaque. L'élève voit « Nuit sans lune », puis 10 dés d'attaque. Dés à prévoir : ATT : 6, 6, 6, 5, 5, 4, 4, 3, 2, 1 ; DEF de Thorak : 5, 2.
8. **Bilan.** Message : « Trois nœuds dans le bon ordre : une offrande gratuite. Préparez-la sur deux tours, et gardez vos héros loin des poussées. »

À vérifier : d'après le code, l'invisibilité de **L'Ombre du condor** s'arrête au début de la prochaine activation du héros (règle générale de l'invisibilité, game.js), pas « jusqu'à sa prochaine attaque » comme le dit la fiche.
