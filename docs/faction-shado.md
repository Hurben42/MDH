# Shado, les chats de l'ombre (14ᵉ faction, en projet)

*Des chats dressés sur leurs pattes, au pelage sombre et aux yeux jaune fluo, dans un monde perse ancien : palais à
coupoles, jardins à bassins, lanternes de laiton ajourées, nuits du désert. Leur façon de jouer : l'illusion. La nuit,
tous les chats sont gris : l'adversaire ne sait pas qui est qui. Ils laissent derrière eux des nappes d'ombre au sol,
frappent, puis plongent dans l'une et ressortent d'une autre.*

Rien n'est dans le jeu : cette fiche est une proposition à valider. Les règles, les noms et tous les chiffres sont de
moi, sauf ce qui est listé dans « Décidé par l'auteur ». Les images sont installées, et leurs prompts sont dans
[prompts-shado.md](prompts-shado.md).

## Les règles de faction

Aucune figure en plus sur le plateau : ni clone, ni leurre, ni invocation. Les ombres des Shado sont **au sol**.

### 1. Les nappes d'ombre

Une nappe d'ombre est une flaque d'encre noire posée au sol, aux bords irréguliers et piquée de reflets jaunes. Comme
les autres zones au sol, elle ne remplit pas la case : on voit le plateau autour.

- **Ombre laissée** : quand un Shado se déplace, la case qu'il quitte devient une nappe d'ombre (une par activation).
- Quelques compétences en posent d'autres (Fanous, Shabnam, Sayeh).
- Une nappe dure **jusqu'à la fin du tour de jeu suivant**. L'équipe en a **six au plus** : la septième efface la
  plus ancienne.
- Les nappes sont **visibles de l'adversaire** : il sait où les Shado peuvent surgir.
- N'importe qui peut marcher dessus. **Un ennemi dans une nappe lance 1D de moins** : il n'y voit rien.
- Un **effet de zone** qui touche une nappe la dissipe, de même que toute lumière qui révèle les invisibles.

### 2. Passer d'ombre en ombre

Une fois par activation, gratuitement, avant ou après son déplacement, un Shado **debout dans une nappe** plonge et
ressort dans **une autre nappe libre à 6 cases ou moins**. C'est une téléportation : aucune attaque d'opportunité, et
il peut ainsi se dégager d'un combat. La nappe qu'il quitte reste en place.

**Une nappe occupée est fermée** : si un héros s'y tient, adversaire ou allié, aucun Shado ne peut en surgir.
L'adversaire peut donc se poster sur une nappe pour bloquer cette sortie.

### 3. La nuit, tous les chats sont gris

Pour l'adversaire, un Shado qui ne s'est pas encore montré est un **chat gris** : une silhouette grise aux yeux
jaunes, la même pour tous. Il voit qu'il y a là un Shado, mais ni son nom, ni son rôle, ni ses PV, ni ses
compétences ; il ne sait pas lequel est le tank et lequel est l'assassin.

- **Le Shado se montre** quand il fait une attaque de base, lance une compétence qui touche un ennemi ou perd des PV.
  Se déplacer, passer d'ombre en ombre ou aider un allié ne le montre pas.
- **Il redevient gris** au début de chaque tour de jeu s'il se tient **dans une nappe d'ombre**, ou si aucun ennemi
  n'est à son contact.

### 4. Le coup de la nuit

L'attaque de base d'un Shado lance **+1D** s'il frappe **depuis une nappe d'ombre** ou s'il est **encore gris**
(+1D en tout, pas +2D).

## Faiblesses voulues

- **Fragiles** : peu de PV, presque pas d'armure (Pashmak et Palang seulement).
- **Les zones** dissipent les nappes et privent les Shado de leurs sorties.
- **La lumière** : tout ce qui révèle un invisible (Signal de Hotaru, Flamme témoin d'Amanda, Sonar de Tavaké,
  Oreilles dressées de Kito, Pas de l'ombre de Kraama) dissipe les nappes à portée et montre les chats gris.
- **Lisibles au sol** : l'adversaire voit les nappes et peut se poster dessus pour bloquer une sortie.
- **Un seul soin**, faible (Feu follet de Fanous), et aucun retrait de malus.
- **Un seul tireur** (Arash) et une seule mage (Sayeh).
- Loin de leurs nappes, ils ne sont que des chats fragiles.

## Caractéristiques

Les PE des héros ne sont pas proposés : ils suivent le quota de la faction.

| Héros | Rôle | PV | Armure | DEF | MOUV | ATT | TIR | Allonge | Portée | SORT |
|---|---|---|---|---|---|---|---|---|---|---|
| Fanous | Soutien | 12 | 0 | 3 | 4 | 2 | 0 | 1 | 5 | 3 |
| Pashmak | Tank | 18 | 2 | 4 | 3 | 4 | 0 | 1 | 0 | 0 |
| Nakhoun | Assassin | 11 | 0 | 4 | 5 | 5 | 0 | 1 | 0 | 0 |
| Shabnam | Assassine | 10 | 0 | 5 | 5 | 4 | 0 | 1 | 0 | 0 |
| Arash | Tireur | 12 | 0 | 3 | 4 | 2 | 5 | 1 | 6 | 0 |
| Shararé | Assassin | 10 | 0 | 4 | 6 | 4 | 0 | 2 | 0 | 0 |
| Palang | Guerrier | 15 | 1 | 3 | 4 | 5 | 0 | 2 | 0 | 0 |
| Sayeh | Mage de l'ombre | 11 | 0 | 3 | 4 | 2 | 0 | 1 | 6 | 5 |

## Fanous — Soutien (le porteur de lanterne)

Petit chat noir sous une grande capuche brodée, une lanterne étoilée au bout de son bâton, un orbe de lumière dans la
main. Sa lanterne projette les ombres des autres. « Fanous » : la lanterne.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Ombre portée | Passif | — | À la fin de son activation, sa lanterne projette une **nappe d'ombre** au contact d'un allié à 3 cases ou moins, du côté opposé à Fanous. |
| Veilleur | Passif | — | Les ennemis invisibles à 3 cases ou moins de Fanous sont visibles pour toute son équipe. |
| Mèche baissée | I | 1 PE | L'allié visé, à 5 cases, **redevient gris**, même au contact d'un ennemi. |
| Feu follet | II | 2 PE | L'orbe vole jusqu'à l'allié visé, à 5 cases : il récupère **2 PV**. |
| Lanterne éteinte | III | 4 PE | Fanous souffle sa lanterne : tous les alliés à 3 cases ou moins redeviennent gris, une nappe d'ombre s'étend sous chacun, et ils deviennent **invisibles** jusqu'à leur prochaine attaque. |

## Pashmak — Tank (le moine colosse)

Énorme chat gris au long poil, robe safran et indigo, grand chapelet ; il joint les paumes, les yeux mi-clos, et deux
petites flammes jaunes dansent autour de ses mains. Même lui, la nuit, n'est qu'un chat gris. « Pashmak » : la barbe à
papa persane.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Paupières closes | Passif | — | Ne peut pas être **aveuglé**. Tant qu'il ne s'est pas déplacé pendant son activation, **+1 DEF**. |
| Grande ombre | Passif | — | Son corps fait une ombre : les alliés à son contact comptent comme **dans une nappe d'ombre** (passage d'ombre en ombre, coup de la nuit, retour au gris). |
| Regard apaisant | I | 2 PE | L'ennemi visé, à 4 cases, croise son regard : il ne peut plus attaquer que Pashmak jusqu'à la fin du tour. |
| Paumes jointes | II | 2 PE | **+2 d'armure** jusqu'à sa prochaine activation ; le premier ennemi qui l'attaque au corps à corps perd **1 PV**. |
| Méditation | III | 4 PE | Échange sa place avec un allié à 6 cases ou moins (téléportation), puis gagne **+2 d'armure** jusqu'à sa prochaine activation. |

## Nakhoun — Assassin (les griffes d'acier)

Chat charbon sec et nerveux, une mèche en lame, un anneau d'or à l'oreille, trois longues griffes d'acier à chaque
avant-bras. Il sort d'une nappe d'ombre, frappe et replonge. « Nakhoun » : l'ongle, la griffe.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Griffes de nuit | Passif | — | **+1D** à l'attaque de base s'il est passé d'ombre en ombre pendant cette activation (en plus du coup de la nuit). |
| Retour à l'ombre | Passif | — | S'il met un ennemi K.O., la case de sa victime devient une nappe d'ombre, il redevient gris et peut passer d'ombre en ombre une seconde fois pendant cette activation. |
| Trois griffes | I | 1 PE | Au contact : **-1 PV** et **saignement** sur 4+. |
| Bond d'ombre | II | 3 PE | Depuis une nappe d'ombre : se téléporte dans le dos d'un ennemi à 5 cases ou moins, puis l'attaque. |
| Mille griffes | III | 4 PE | Frappe tous les ennemis à son contact : **-2 PV** chacun, puis passe d'ombre en ombre même s'il l'a déjà fait. |

## Shabnam — Assassine (la danseuse aux deux sabres)

Chatte grise au long poil, voile brodé sur le museau, grande queue touffue, deux cimeterres. Elle danse : on frappe,
et la lame passe à travers une ombre. « Shabnam » : la rosée.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Danse des voiles | Passif | — | Attaquée au corps à corps alors qu'elle est **dans une nappe d'ombre**, sur **5+** le coup ne frappe que l'ombre : aucun dégât, et elle peut passer d'ombre en ombre aussitôt. |
| Deux sabres | Passif | — | Son attaque de base touche aussi un **second ennemi** à son contact, avec 1D de moins. |
| Pas de danse | I | 1 PE | Se déplace de 2 cases, même engagée, sans attaque d'opportunité. |
| Valse des ombres | II | 2 PE | Échange sa place avec un héros, allié ou ennemi, à 3 cases ou moins. |
| Mirage | III | 4 PE | Pose **trois nappes d'ombre** à 4 cases ou moins, puis passe d'ombre en ombre même si elle l'a déjà fait. |

## Arash — Tireur (l'arbalétrier)

Chat écaille de tortue, cape rouge déchirée, épaulière à pointes, arbalète sculptée, corde et ancre de grappin à la
ceinture ; au cou, l'œil bleu du nazar contre le mauvais œil. « Arash » : le grand archer des légendes perses.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Nazar | Passif | — | Ne peut pas être **aveuglé** ni forcé à attaquer un autre héros que celui qu'il choisit. |
| Tir de l'ombre | Passif | — | Un tir lancé **depuis une nappe d'ombre** ne le montre pas : il reste gris. |
| Carreau marqué | I | 1 PE | Tir : **-1 PV**, et jusqu'à la fin du tour la cible est visible de son équipe même invisible, et chaque allié lance **+1D** contre elle. |
| Ancre et corde | II | 2 PE | Lance son grappin sur une case à 4 cases ou moins et s'y hisse, par-dessus les héros et les obstacles. |
| Pluie de carreaux | III | 4 PE | Zone de 3 × 3 cases à 6 cases : **-2 PV** à chaque ennemi. |

## Shararé — Assassin (l'étincelle acrobate)

Chat noir maigre à queue rayée, lunettes de cuivre sur le front, long manteau safran ; il bondit, son bâton-crochet
au-dessus de la tête, entouré de flammèches jaunes. « Shararé » : l'étincelle.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Acrobate | Passif | — | Son déplacement passe **par-dessus** les héros et les obstacles bas. |
| Rebond | Passif | — | Après son attaque de base, il se replace d'une case, sans attaque d'opportunité. |
| Gerbe d'étincelles | I | 2 PE | Les ennemis à son contact sont **aveuglés** sur 4+ jusqu'à la fin du tour. |
| Crochet | II | 2 PE | À 3 cases : **-1 PV** et attire la cible de 2 cases vers lui. |
| Saut de flamme | III | 4 PE | Bondit jusqu'à 5 cases par-dessus tout ; chaque ennemi à son contact à l'arrivée perd **2 PV** et est **aveuglé**. |

## Palang — Guerrier (le léopard à la lance)

Grand chat noir aux rosettes à peine visibles, rubans jaunes aux oreilles, jupe à losanges d'or, longue lance perse.
Ses taches le fondent dans la nuit. « Palang » : le léopard.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Rosettes | Passif | — | Redevient **gris au début de chaque activation**, même hors d'une nappe et au contact d'un ennemi. |
| Regard du léopard | Passif | — | L'ennemi qu'il a attaqué ne peut pas s'éloigner de lui (sortir de son allonge) jusqu'à la fin du tour. |
| Fer de lune | I | 2 PE | Frappe en ligne les deux cases devant lui : **-2 PV** à chaque ennemi. |
| Garde perse | II | 2 PE | Jusqu'à sa prochaine activation, attaque gratuitement le premier ennemi qui entre dans son allonge. |
| Bond du léopard | III | 4 PE | Bondit jusqu'à 4 cases, au contact d'un ennemi, et l'attaque avec **+2D**. |

## Sayeh — Mage de l'ombre (la mage aux deux ombres)

Chatte d'un noir d'encre, turban crème, sirwal brun et ceinture safran ; derrière elle flotte un grand chat gris
translucide à l'œil jaune, son ombre, qui bouge avant elle (sur son dessin seulement : en jeu, ses ombres sont au sol). « Sayeh » : l'ombre.

| Compétence | Rang | PE | Effet |
|---|---|---|---|
| Ombre longue | Passif | — | Chaque compétence qu'elle lance pose une **nappe d'ombre** sous sa cible (ennemi compris : il y lance 1D de moins). |
| L'ombre d'abord | Passif | — | Ses compétences peuvent partir de **n'importe quelle nappe d'ombre** de son équipe : portée et ligne de vue se comptent depuis la nappe, et lancer ainsi ne la montre pas. |
| Fil d'ombre | I | 2 PE | À 6 cases : **-2 PV**. |
| Faux-semblant | II | 3 PE | À 6 cases : à sa prochaine attaque, la cible frappe le héros le plus proche d'elle, **allié compris**. |
| La nuit tombe | III | 4 PE | Toutes les nappes d'ombre durent un tour de plus ; tous les Shado en jeu redeviennent gris et peuvent passer d'ombre en ombre ; les ennemis à 3 cases ou moins de Sayeh sont **aveuglés** jusqu'à la fin du tour. |

## À l'écran

- **Les nappes d'ombre** : des flaques d'encre noire aux bords irréguliers, piquées de reflets jaune fluo, qui ne
  remplissent pas la case ; le plateau reste visible autour. Elles pâlissent au tour où elles vont disparaître.
- **Le chat gris** : pour l'adversaire, une même silhouette grise aux yeux jaunes remplace le dessin du héros ; dans
  la frise et le panneau, un portrait gris et « ? » à la place du nom et des PV. Les chats gris sont rangés en fin
  d'équipe dans un ordre mêlé ; leur barre de vie sur le plateau est grise et pleine ; à leur tour, la barre d'action
  ne montre ni nom, ni compétences, ni portées, ni zone de déplacement ; le journal et les dés disent « un chat gris »
  et « une ruse d'ombre » pour ce qui s'est fait pendant qu'il était gris ; sa fiche ne s'ouvre pas
  (src/ui/greyCats.js).
- **Pour le joueur Shado**, un petit œil barré jaune fluo sur le médaillon dit que le héros est encore gris pour
  l'adversaire.
- **Le bloc des Shado**, sous le panneau d'équipe : les nappes en jeu (six pastilles, pâles au dernier tour) et les
  chats gris (pour son camp, une pastille par héros ; pour l'adversaire, seulement leur nombre).
- **Passer d'ombre en ombre** : un bouton dans la barre d'action ; les nappes à portée s'allument, on clique
  l'arrivée. Le chat s'enfonce dans la flaque et ressort de l'autre.
- Toute la magie des Shado est teintée de **jaune fluo**.

## Décidé par l'auteur

Le nom Shado ; des félins de l'ombre ; huit héros d'après ses images (soutien, tank, trois assassins, tireur,
guerrier, mage de l'ombre) ; le style du jeu à facettes ; l'ambiance perse ; le jaune fluo pour les yeux, les
broderies et les sorts ; un jeu furtif, dans l'ombre, avec téléportation, illusion et regard (« la nuit, tous les
chats sont gris »).

## Écarté par l'auteur

- Les ombres en figures sur le plateau (un faux chat gris par héros) : pas de héros ni de clone en plus.

## À trancher

- **L'information cachée** : le chat gris marche contre l'IA et en ligne. À deux sur le même écran, le joueur adverse
  voit tout ; il faudrait soit l'accepter, soit masquer les Shado à l'écran pendant le tour adverse.
- **L'IA contre les Shado** : elle ne doit pas « tricher » en lisant les vrais héros ; à coder avec soin.
- **Le passage d'ombre en ombre** gratuit à chaque activation : peut-être trop fort ; les zones, la lumière et les
  ennemis postés sur les nappes sont les parades. Variante plus sage : il coûte 1 PE.
- **Six nappes au plus** et une durée d'un tour : assez pour circuler, sans couvrir le plateau.
- **Le -1D des ennemis dans une nappe** : utile pour piéger, à surveiller avec Ombre longue de Sayeh.
- Les **noms** des héros et des compétences, et tous les chiffres : aucun n'a été joué.
