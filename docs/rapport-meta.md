# Rapport de méta — 9 décembre 2026 (soir)

**1 000 combats simulés** avec les valeurs actuelles : toutes les modifications du jour sont incluses (Enfumage, Frym, Merlo, Philipp, Herni, accoutumance aux entraves, Allonge).

Chaque combat oppose deux factions différentes. Chaque camp joue une composition de 3 héros tirée au hasard, sur une arène au hasard. Le bot est le même que pour [rapport-equilibrage.md](rapport-equilibrage.md), qui sert de point de comparaison (colonne « avant »).

- **Force** : la contribution d'un héros à la victoire. 0 = héros moyen ; une équipe avec +1 de plus que l'autre gagne environ 73 % du temps.
- **Incertitude** : ±0,2 à ±0,4 selon le héros. Avec 1 000 combats seulement, deux héros séparés de moins de 0,4 ne se distinguent pas vraiment.
- **Victoires (héros)** : pourcentage de victoires des équipes où il joue. Ce chiffre dépend aussi de sa faction : un héros faible dans une faction forte gagne souvent.
- **Parties** : 12,1 tours en moyenne ; 25 % départagées aux points (vie restante) à la limite de 14 tours. Le premier joueur gagne 52 % du temps : l'avantage est négligeable.

## Classement des factions

| Rang | Faction | Victoires | Avant | Meilleure composition |
|---|---|---|---|---|
| 1 | **Kawap** | **66 %** | 61 % | Gramdah · Kaliana · Bawal |
| 2 | **Drakko** | **65 %** | 66 % | Trakna · Brakkar · Kalha |
| 3 | **Nécro** | **64 %** | 69 % | Herni · Philipp · Oktav |
| 4 | Elfe | 57 % | 52 % | Malfuri · Nerdaël · Galmir |
| 5 | Nain | 51 % | 52 % | Baldur · Thorak · Merlo |
| 6 | Dévian | 41 % | 44 % | Virgil · Ulf · Stig |
| 7 | Nalga | 41 % | 34 % | Aata · Marama · Vanatü |
| 8 | Scribs | 40 % | 48 % | Sukel · Kujom · Blac |
| 9 | Gnome | 39 % | 42 % | Muryn · Berim · Brumin |
| 10 | **Hexapoda** | **34 %** | 32 % | Akito · Wagu · Sono |

**En résumé :**
- **Trois factions dominent** : Kawap, Drakko et Nécro gagnent de 64 % à 66 % de leurs parties.
- **Quatre factions sont à la traîne**, autour de 40 % : Dévian, Nalga, Scribs, Gnome. Hexapoda reste la dernière.
- **L'écart se resserre légèrement** : de 32–69 % à 34–66 %.
- **Nécro descend** à 64 % grâce aux retouches de Philipp.
- **Nalga remonte** de 34 % à 41 %, sans avoir été modifiée. C'est sans doute un effet de l'accoutumance aux entraves : ses tanks lents souffraient beaucoup de l'immobilisation. L'écart reste dans la marge d'incertitude.
- **Scribs perd 8 points** (de 48 % à 40 %), sans avoir été modifiée non plus. Ses héros comptent beaucoup sur les entraves, que l'accoutumance limite. Là aussi, une partie peut venir du hasard.

**Matchs les plus déséquilibrés** (au moins 20 parties) :

| Match | Victoires du premier |
|---|---|
| Kawap contre Hexapoda | 85 % |
| Nécro contre Scribs | 84 % |
| Nécro contre Hexapoda | 80 % |
| Scribs contre Hexapoda | 76 % |
| Drakko contre Nécro | 76 % |
| Drakko contre Gnome | 76 % |

## Classement des héros par type

### Mages

| Héros | Faction | Force | Avant | Victoires | Dégâts/partie |
|---|---|---|---|---|---|
| Philipp | Nécro | **+1,6** | +3,3 | 77 % | 28 |
| Ulf | Dévian | +1,5 | +1,9 | 58 % | 28 |
| Gramdah | Kawap | +1,4 | +1,4 | 78 % | 28 |
| Sono | Hexapoda | +1,3 | +1,8 | 53 % | 30 |
| Kaliana | Kawap | +1,0 | +1,0 | 77 % | 16 |
| Sukel | Scribs | +0,1 | +0,4 | 44 % | 17 |
| Blac | Scribs | +0,1 | +0,1 | 40 % | 11 |
| Alfred | Nécro | −0,5 | −0,8 | 58 % | 6 |
| Frigg | Dévian | −0,8 | −0,7 | 38 % | 4 |

**Le type le plus fort du jeu.** Les cinq premiers mages sont tous au-dessus de +1. Philipp est revenu dans le rang, au niveau d'Ulf et de Gramdah. Kawap a deux mages dans ce groupe de tête, d'où sa première place. Alfred et Frigg font très peu de dégâts.

### Archers

| Héros | Faction | Force | Avant | Victoires | Dégâts/partie |
|---|---|---|---|---|---|
| Baldur | Nain | **+1,2** | +1,7 | 58 % | 23 |
| Trakna | Drakko | +0,5 | +0,3 | 65 % | 14 |
| Muryn | Gnome | +0,2 | 0,0 | 47 % | 13 |
| Kujom | Scribs | +0,2 | +0,1 | 42 % | 12 |
| Brumin | Gnome | 0,0 | −0,2 | 38 % | 14 |
| Jikh | Drakko | −0,2 | −0,1 | 62 % | 10 |

Un groupe homogène, autour de 0. Baldur sort du lot et porte les Nains.

### Chasseurs

| Héros | Faction | Force | Avant | Victoires | Dégâts/partie |
|---|---|---|---|---|---|
| Galmir | Elfe | −0,3 | −0,8 | 52 % | 12 |
| Elowen | Elfe | −0,6 | −0,6 | 47 % | 11 |
| Koav | Scribs | −0,7 | −0,6 | 36 % | 14 |

**Type faible** : les trois sont sous la moyenne. Ils font les dégâts d'un archer, mais tombent plus souvent.

### Assassins

| Héros | Faction | Force | Avant | Victoires | Dégâts/partie |
|---|---|---|---|---|---|
| Flink | Drakko | 0,0 | +0,3 | 64 % | 10 |
| Merlo | Nain | −0,2 | −0,7 | 45 % | 7 |
| Oka | Scribs | −0,4 | −0,4 | 38 % | 6 |
| Marama | Nalga | −0,4 | −0,7 | 36 % | 4 |
| Jindo | Hexapoda | −0,7 | −0,3 | 32 % | 8 |
| Kraama | Nalga | −0,9 | −0,7 | 33 % | 13 |
| Wyrn | Elfe | −1,0 | −0,9 | 42 % | 3 |

**Le type le plus faible.** Aucun assassin n'est au-dessus de la moyenne. Ils font peu de dégâts et tombent souvent : Oka et Kraama sont mis hors de combat dans 95 % de leurs parties. Merlo remonte nettement grâce à la nouvelle Tournée générale. Une partie de la faiblesse vient du bot, qui ne sait pas faire de frappe éclair puis repli. Le cas de Wyrn (double) est le plus touché.

### Tanks

| Héros | Faction | Force | Avant | Victoires | Dégâts/partie |
|---|---|---|---|---|---|
| Malfuri | Elfe | **+2,2** | +1,7 | 77 % | 24 |
| Aata | Nalga | +0,8 | +0,6 | 49 % | 20 |
| Berim | Gnome | +0,7 | +0,9 | 45 % | 17 |
| Vanatü | Nalga | +0,5 | −0,1 | 50 % | 13 |
| Akito | Hexapoda | −0,5 | −1,2 | 30 % | 8 |
| Krimah | Kawap | −0,7 | −0,4 | 58 % | 5 |
| Hönur | Dévian | −0,9 | −1,3 | 35 % | 5 |

**Malfuri est maintenant le héros le plus fort du jeu.** Il fait autant de dégâts qu'un mage, récupère 14,5 PV par partie et ne tombe que dans 13 % de ses parties. Les autres tanks profitent de l'accoutumance aux entraves, notamment Vanatü et Akito.

### Guerriers

| Héros | Faction | Force | Avant | Victoires | Dégâts/partie |
|---|---|---|---|---|---|
| Herni | Nécro | +0,7 | +0,4 | 63 % | 12 |
| Brakkar | Drakko | +0,6 | +0,9 | 68 % | 18 |
| Kalha | Drakko | +0,2 | +0,1 | 65 % | 11 |
| Thorak | Nain | +0,2 | −0,5 | 52 % | 7 |
| Stig | Dévian | 0,0 | +0,2 | 41 % | 18 |
| Bawal | Kawap | −0,2 | −0,6 | 59 % | 5 |
| Faria | Nain | −0,4 | −0,2 | 50 % | 8 |
| Hunapo | Nalga | −0,5 | −0,5 | 39 % | 9 |
| Slam | Nécro | −0,5 | −0,7 | 59 % | 7 |
| Virgil | Dévian | −0,5 | −0,4 | 36 % | 7 |
| Shinzu | Hexapoda | −0,7 | −0,5 | 24 % | 11 |
| Frym | Nain | −0,7 | −0,3 | 45 % | 10 |
| Duna | Gnome | −0,8 | −0,7 | 34 % | 6 |

**Groupe moyen-faible et serré.** Thorak gagne +0,7 grâce à la nouvelle Allonge. Herni monte un peu avec le Festin d'âmes. **Frym** est passé de −0,3 à −0,7 : l'affaiblissement l'a peut-être placé trop bas, mais l'écart reste proche de la marge d'incertitude.

### Soutiens

| Héros | Faction | Force | Avant | Victoires | Soins/partie |
|---|---|---|---|---|---|
| Oktav | Nécro | −0,2 | +0,5 | 63 % | 1 |
| Nerdaël | Elfe | −0,2 | +0,4 | 62 % | 14 |
| Wagu | Hexapoda | −0,4 | −0,9 | 35 % | 1 |
| Séí | Kawap | −0,4 | −0,7 | 54 % | 1 |
| Groum | Gnome | −0,8 | −1,1 | 29 % | 1 |

**Tous sous la moyenne**, mais c'est le type que le bot joue le moins bien : il ne valorise ni les zones, ni les totems, ni les fosses, ni les protections. Nerdaël soigne beaucoup (14 PV par partie) et reste utile. À juger surtout en vraie partie.

## Bilan par type

| Type | Force moyenne | Lecture |
|---|---|---|
| Mage | **+0,6** | Trop fort en bloc : 5 des 9 mages au-dessus de +1 |
| Tank | +0,3 | Tiré vers le haut par Malfuri ; sans lui, dans la moyenne |
| Archer | +0,3 | Équilibré, Baldur au-dessus |
| Guerrier | −0,2 | Correct, un peu bas |
| Soutien | −0,4 | Sous-estimé par le bot |
| Chasseur | −0,5 | Trop faible |
| Assassin | **−0,5** | Trop faible, et ils tombent trop vite |

## Priorités suggérées

1. **Malfuri** (+2,2) : c'est le nouveau héros dominant. Ses soins sont la piste à regarder en premier.
2. **Les mages en général** : la portée et les dégâts sans jet de dé des mages de tête (Ulf, Gramdah, Sono) méritent la même analyse que Philipp.
3. **Hexapoda** : toujours dernière. Sono porte la faction seul ; il faut renforcer Shinzu, Jindo, Akito ou Wagu.
4. **Assassins et chasseurs** : plus de survie, ou des dégâts plus sûrs. À tester d'abord en vraie partie, car le bot les joue mal.
5. **Frym** : vérifier qu'il n'est pas tombé trop bas.

> Pour relancer : `node scripts/sim/run.mjs <sortie.jsonl> 1000` (environ 10 minutes), puis l'analyse.
