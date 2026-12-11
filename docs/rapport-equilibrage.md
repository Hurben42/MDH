# Rapport de puissance — 9 décembre 2026

**2 077 combats simulés** avec le vrai moteur du jeu. Un bot joue les deux camps. Chaque combat oppose deux factions différentes, avec une composition de 3 héros sur 5 tirée au hasard dans chaque camp, sur une arène au hasard.

> Les valeurs de cette série sont celles **d'avant** les changements du jour : Enfumage, Frym et Merlo jouent encore avec leurs anciennes compétences.
> Outils : `scripts/sim/bot.mjs` (le bot) et `scripts/sim/run.mjs` (les combats en parallèle).

## Comment lire la « force »

Chaque héros reçoit une note de force, estimée sur toutes les parties où il apparaît (régression logistique). La force d'une équipe est la somme des forces de ses trois héros.

Une équipe qui a **+1** de plus que l'autre gagne environ **73 %** du temps, et **+2** donne environ 88 %. La moyenne des héros vaut 0. L'incertitude (±) est d'environ 0,2.

## Limites

- **Le bot est glouton.** Il joue bien les attaques, les soins et les compétences directes, mais il n'anticipe pas la riposte adverse. Il sous-exploite :
  - les héros de soutien et de zone, comme le drapeau de Hönur ;
  - les doubles (Wyrn) et les invocations ;
  - les objectifs : bannières et orbes.
- **Les parties sont longues** : 11,9 tours en moyenne. 24 % des parties arrivent à la limite de 14 tours et sont départagées par la vie restante.
- **Avantage du premier joueur** : 54 % de victoires, un avantage modéré.

## Les factions

| Faction | Victoires | Héros, du plus fort au plus faible (* = capitaine) |
|---|---|---|
| Nécro | **69 %** | Philipp +3,3 · Oktav +0,5 · Herni +0,4 · Slam −0,7 · Alfred* −0,8 |
| Drakko | **66 %** | Brakkar +0,9 · Trakna* +0,3 · Flink +0,3 · Kalha +0,1 · Jikh −0,1 |
| Kawap | **61 %** | Gramdah* +1,4 · Kaliana +1,0 · Krimah −0,4 · Bawal −0,6 · Séí −0,7 |
| Elfe | 52 % | Malfuri* +1,7 · Nerdaël +0,4 · Elowen −0,6 · Galmir −0,8 · Wyrn −0,9 |
| Nain | 52 % | Baldur +1,7 · Faria* −0,2 · Frym −0,3 · Thorak −0,5 · Merlo −0,7 |
| Scribs | 48 % | Sukel* +0,4 · Kujom +0,1 · Blac +0,1 · Oka −0,4 · Koav −0,6 |
| Dévian | 44 % | Ulf +1,9 · Stig +0,2 · Virgil −0,4 · Frigg −0,7 · Hönur* −1,3 |
| Gnome | 42 % | Berim +0,9 · Muryn* 0,0 · Brumin −0,2 · Duna −0,7 · Groum −1,1 |
| Nalga | **34 %** | Aata* +0,6 · Vanatü −0,1 · Hunapo −0,5 · Kraama −0,7 · Marama −0,7 |
| Hexapoda | **32 %** | Sono* +1,8 · Jindo −0,3 · Shinzu −0,5 · Wagu −0,9 · Akito −1,2 |

### Héros hors norme

- **Philipp (+3,3)** gagne **93 %** de ses parties : 36 dégâts et 2,3 éliminations par partie, et presque jamais mis hors de combat. C'est de loin le premier problème d'équilibrage du jeu.
- **Ulf, Sono, Malfuri, Baldur et Gramdah (+1,4 à +1,9)** portent chacun leur faction.
- **Hönur, Akito, Groum, Wyrn et Wagu (−0,9 à −1,3)** font très peu de dégâts : entre 2,6 et 7 par partie. Une partie de cette faiblesse vient du bot, qui joue mal le soutien et les doubles.

### Matchs les plus déséquilibrés (sur au moins 44 parties)

| Match | Victoires du premier |
|---|---|
| Drakko contre Nalga | 87 % |
| Nécro contre Scribs | 81 % |
| Scribs contre Hexapoda | 80 % |
| Kawap contre Hexapoda | 80 % |
| Elfe contre Nalga | 79 % |
| Drakko contre Hexapoda | 78 % |

## La question des capitaines

**Aujourd'hui, le titre de capitaine ne fait rien en jeu.** La réserve est de 10 PE par tour pour toute l'équipe, quels que soient les héros. Le PE = 5 du capitaine sert seulement à le placer au centre de l'affichage.

Pour juger une règle, j'ai regardé la **meilleure composition** de chaque faction, celle qu'un joueur choisira, puis l'écart entre la faction la plus forte et la plus faible. Plus cet écart est petit, plus le jeu est équilibré.

| Règle | Compositions par faction | Écart entre factions |
|---|---|---|
| Libre (aujourd'hui) | 10 | 4,2 |
| Capitaine actuel obligatoire | 6 | 3,0 |
| 2 capitaines au choix, un seul par armée (le meilleur 2e possible pour chaque faction) | 6 | 3,1 |
| Libre, mais Philipp ramené à +1,5 | 10 | **2,4** |

**Ce que ça montre :**

- La règle des 2 capitaines ne change la meilleure composition que pour **2 factions sur 10**, Nécro et Dévian. Pour les 8 autres, le meilleur trio reste le même.
- Le gain vient presque entièrement de Nécro : la règle empêche de jouer Philipp avec Herni et Oktav. C'est un nerf détourné de Philipp, pas un vrai outil d'équilibrage.
- Corriger **un seul héros** (Philipp) réduit plus l'écart que n'importe quelle règle de capitaine.
- Ce qui déséquilibre le jeu, ce sont quelques héros isolés, trop forts ou trop faibles, et deux factions faibles (Nalga, Hexapoda). Ce n'est pas l'empilement des deux meilleurs héros d'une faction, et c'est précisément le seul problème qu'une règle de capitaine corrige.

**Recommandation : abandonner les capitaines.** La règle à 2 capitaines ne facilite pas l'équilibrage, et elle retire 4 compositions sur 10 à chaque faction. Mieux vaut équilibrer héros par héros.

## Priorités suggérées

1. **Philipp** : trouver ce qui le rend si fort (sort, portée de 7, survie) et l'affaiblir nettement.
2. **Nalga et Hexapoda** : renforcer les héros faibles (Akito, Wagu, Kraama, Marama). Pour Hexapoda, éviter que Sono porte la faction seul.
3. **Héros qui font peu de dégâts** (Hönur, Groum, Wyrn) : à revoir après un test en vraie partie, car le bot les joue mal.
4. **Relancer une série** avec les changements du jour (Enfumage, Frym, Merlo) et après chaque correction : `node scripts/sim/run.mjs <sortie.jsonl> 2000`.
