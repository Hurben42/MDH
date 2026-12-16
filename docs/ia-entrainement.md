# Entraînement de l'IA

L'IA tourne en local, dans le navigateur du joueur : aucun service, aucun token. Son entraînement aussi : ce sont des
scripts Node qui font jouer l'IA contre elle-même et réécrivent ses réglages (`src/ai/params.json`).

## Ce qui a changé dans l'IA

| Fichier | Rôle |
|---|---|
| `src/ai/threat.js` | Carte des menaces : pour chaque héros adverse, la chance de mettre chacun de nos héros hors de combat à sa prochaine activation, avec les PE qui restent. Les dégâts sûrs comptent à part (exécutions à 4 PV de Point final et Plein cœur, « -X PV » sans jet, Mise en terre). |
| `src/ai/brain.js` | L'évaluation tient compte du score de la partie, des menaces subies et des menaces exercées. Avec de l'avance en fin de partie, l'IA devient prudente (elle fuit, se cache, ne donne pas de KO) ; en retard, elle prend des risques. Les cases de repli les plus sûres sont toujours examinées, et la course sert aussi à fuir. |
| `src/ai/draft.js` | Sélection selon le niveau : au hasard en Facile, un bon trio en Normal, le meilleur trio pour l'arène et l'adversaire en Difficile. La faction de l'IA aussi (contre celle du joueur). |
| `src/ai/knowledge.json` | Connaissances de départ : notes, étiquettes et meilleurs trios du guide stratégique (`docs/guide-strategique`). |
| `src/ai/params.json` | Réglages appris : poids de l'évaluation par niveau, et statistiques de victoires par héros, trio, arène et affrontement. Écrit par l'entraînement. |
| `scripts/ia/legacy/brain.mjs` | L'IA d'avant, figée, pour mesurer le progrès. |

Les poids de l'évaluation (dans `params.json`, par niveau) :

| Poids | Sens |
|---|---|
| `wScore` | Valeur d'un point de score (un KO en vaut 3). |
| `wThreat` | Poids des menaces adverses sur nos héros. |
| `wOpp` | Poids de nos menaces sur l'adversaire. |
| `wNext` | Part d'une menace qui ne jouera qu'au tour suivant (héros déjà activé). |
| `wLead` | Prudence avec de l'avance, audace en retard ; grandit vers la fin de la partie. |
| `wPlace` | Poids du placement (approcher, garder sa portée). |
| `wPe` | Valeur d'un PE gardé tant qu'un allié doit encore jouer ce tour : l'IA ne gaspille plus ses PE dans de petits bonus. |

## Lancer sur un ordinateur

Il faut Node 22 ou plus récent, et le dépôt cloné.

```bash
git checkout claude/ia-entrainement
npm install
```

### 1. Mesurer : nouvelle IA contre ancienne

```bash
npm run ia:comparer -- --parties 400
```

Chaque affrontement est joué deux fois, camps échangés. Le rapport arrive dans `rapports/ia/comparaison-<date>.md` :
part des points de la nouvelle IA, écart significatif ou non, détail par faction.

### 2. Entraîner

```bash
npm run ia:entrainer -- --generations 30 --parties 160
```

À chaque génération :

1. un candidat : les poids du champion, deux ou trois modifiés au hasard ;
2. des parties candidat contre champion (camps échangés), avec des équipes pour moitié au hasard, pour moitié choisies par la sélection de l'IA ;
3. le candidat devient champion s'il marque au moins 55 % des points avec un écart significatif ;
4. toutes les parties alimentent les statistiques de sélection ;
5. toutes les 5 générations, le champion joue contre l'ancienne IA : c'est la mesure du progrès.

Options :

| Option | Défaut | Sens |
|---|---|---|
| `--generations` | 20 | Nombre de générations. |
| `--parties` | 120 | Parties par génération (candidat contre champion). |
| `--banc` | 5 | Banc d'essai contre l'ancienne IA toutes les N générations. |
| `--parties-banc` | 100 | Parties du banc d'essai. |
| `--sigma` | 0,3 | Ampleur des modifications du candidat (s'ajuste toute seule). |
| `--fils` | cœurs − 1 | Parties jouées en parallèle. |
| `--heures` | 0 | Durée maximale (0 : pas de limite). |

L'entraînement s'arrête proprement avec Ctrl+C : chaque génération finie est déjà écrite. Relancer la commande reprend
à la génération suivante.

### Ce que produit l'entraînement

- `src/ai/params.json` : les nouveaux réglages. Le jeu les utilise dès le prochain `npm run dev` ou `npm run build`.
- `rapports/ia/DERNIER.md` : le rapport de la dernière génération (réglages, progrès, meilleurs héros et trios mesurés).
- `rapports/ia/generation-NNN.md` : un rapport par génération.
- `rapports/ia/historique.json` : toutes les générations, pour suivre la courbe.

Pour garder le résultat : `git add src/ai/params.json rapports/ia && git commit -m "Entraînement de l'IA" && git push`.

## Temps de calcul

Une partie dure 3 à 8 secondes par fil sur un ordinateur portable. Avec 8 cœurs, 160 parties par génération prennent
2 à 3 minutes : une nuit donne une centaine de générations. Un test à 2 cœurs l'a confirmé : 2 parties en 8 secondes.

## Limites connues

- La carte des menaces lit les compétences sans jouer l'activation adverse : ligne de vue et décors sont ignorés
  (l'IA est prudente plutôt que téméraire), et quelques passifs à dégâts ne sont pas comptés (Afflux de mana…).
- Le placement de départ est meilleur (tireurs au fond, contact devant) dans l'entraînement ; dans le jeu, il reste
  à brancher.
- Le niveau Normal suit le champion avec des poids réduits de 30 % ; le Facile ne change pas.
- Prochaines étapes : préparer les coups en deux tours (bulles, coraux, caisses, Embûche), choisir l'ordre
  d'activation selon les bonus, et un petit réseau de neurones d'évaluation si les poids plafonnent.
