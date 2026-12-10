# Feuille de route

État au 10 décembre 2026. Chaque image se génère avec le prompt lié, puis m'est envoyée : je la découpe, je
l'installe et je vérifie en jeu. Le jeu prend chaque image dès qu'elle existe ; sans elle, il retombe sur la vue de
face (décor en miroir, sol tourné).

Légende : ✅ fait · ⏳ prompt prêt, image à générer · 📝 prompt à écrire. Chaque lien ouvre directement le prompt à
copier (avec la liste des images à joindre).

## Méthode et documents

| Sujet | Document |
|---|---|
| Quatre vues : mode d'emploi (joindre, réglages, résolution) | [prompts-vues.md](prompts-vues.md#quatre-vues--tous-les-prompts-prêts-à-copier) |
| Quatre vues : installation (scripts, gabarits) | [§ 3 Installation](prompts-vues.md#3-pour-moi--installation) |
| Plateaux peints « sol seul » (principe, gabarits) | [prompts-arenes.md, sol seul](prompts-arenes.md#plateau-peint--le-sol-seul-le-jeu-pose-tout-le-reste-principe-appliqué-dabord-au-désert-aride) |
| Animations de course et de marche | [prompts-animations-course.md](prompts-animations-course.md) |
| Animations de compétence (joindre, format, bloc commun) | [prompts-animations-competences.md](prompts-animations-competences.md#ce-quil-faut-joindre) |
| Icônes d'états (gabarit commun) | [prompts-icones.md, états v2](prompts-icones.md#icônes-détats-v2--fond-bonus--malus-3-planches-30-icônes) |

## 1. Quatre vues : décors (25 planches)

Une planche = le décor redessiné dans le style et le rendu des héros et des plateaux + ses vues tournées
([§ 1](prompts-vues.md#1-décors--nouveau-style--4-vues)).

| # | Arène | Décor | Planche | Priorité | État |
|---|---|---|---|---|---|
| 1.1 | Mines de mithril | [statue](prompts-vues.md#11--mines-de-mithril--statue-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.2 | Mines de mithril | [colosse](prompts-vues.md#12--mines-de-mithril--colosse-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.3 | Désert aride | [tipi](prompts-vues.md#13--désert-aride--tipi-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.4 | Désert aride | [totem](prompts-vues.md#14--désert-aride--totem-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.5 | Clairière des saisons | [statue](prompts-vues.md#15--clairière-des-saisons--statue-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.6 | Clairière des saisons | [statue-ete](prompts-vues.md#16--clairière-des-saisons--statue-ete-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.7 | Clairière des saisons | [statue-automne](prompts-vues.md#17--clairière-des-saisons--statue-automne-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.8 | Clairière des saisons | [statue-hiver](prompts-vues.md#18--clairière-des-saisons--statue-hiver-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.9 | Atelier à vapeur | [machine](prompts-vues.md#19--atelier-à-vapeur--machine-4-vues-priorité-haute) | 4 vues | haute | ⏳ |
| 1.10 | Atelier à vapeur | [tuyaux](prompts-vues.md#110--atelier-à-vapeur--tuyaux-4-vues-priorité-haute) | 4 vues | haute | ⏳ |
| 1.11 | Aire des augures | [menhir](prompts-vues.md#111--aire-des-augures--menhir-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.12 | Ossuaire des âmes | [mausolee](prompts-vues.md#112--ossuaire-des-âmes--mausolee-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.13 | Ruche d'ambre | [obelisque](prompts-vues.md#113--ruche-dambre--obelisque-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.14 | Ruche d'ambre | [ruche](prompts-vues.md#114--ruche-dambre--ruche-3-vues-la-4e-en-miroir-priorité-haute) | 3 vues (la 4e en miroir) | haute | ⏳ |
| 1.15 | Atelier à vapeur | [poteau](prompts-vues.md#115--atelier-à-vapeur--poteau-3-vues-la-4e-en-miroir-priorité-moyenne) | 3 vues (la 4e en miroir) | moyenne | ⏳ |
| 1.16 | Marécage des profondeurs | [souche](prompts-vues.md#116--marécage-des-profondeurs--souche-4-vues-priorité-moyenne) | 4 vues | moyenne | ⏳ |
| 1.17 | Mines de mithril | [gisement](prompts-vues.md#117--mines-de-mithril--gisement-style-seulement-priorité-style) | style seulement | style | ⏳ |
| 1.18 | Aire des augures | [nid](prompts-vues.md#118--aire-des-augures--nid-style-seulement-priorité-style) | style seulement | style | ⏳ |
| 1.19 | Mines de mithril | [decor-chariot](prompts-vues.md#119--mines-de-mithril--decor-chariot-4-vues-priorité-basse) | 4 vues | basse | ⏳ |
| 1.20 | Mines de mithril | [decor-outils](prompts-vues.md#120--mines-de-mithril--decor-outils-4-vues-priorité-basse) | 4 vues | basse | ⏳ |
| 1.21 | Désert aride | [decor-squelette](prompts-vues.md#121--désert-aride--decor-squelette-4-vues-priorité-basse) | 4 vues | basse | ⏳ |
| 1.22 | Terres de lave | [decor-os](prompts-vues.md#122--terres-de-lave--decor-os-4-vues-priorité-basse) | 4 vues | basse | ⏳ |
| 1.23 | Aire des augures | [ossements](prompts-vues.md#123--aire-des-augures--ossements-4-vues-priorité-basse) | 4 vues | basse | ⏳ |
| 1.24 | Aire des augures | [decor-crane](prompts-vues.md#124--aire-des-augures--decor-crane-4-vues-priorité-basse) | 4 vues | basse | ⏳ |
| 1.25 | Ruche d'ambre | [decor-mue](prompts-vues.md#125--ruche-dambre--decor-mue-4-vues-priorité-basse) | 4 vues | basse | ⏳ |

Ordre conseillé : priorité haute, puis moyenne, style, basse.

## 2. Quatre vues : plateaux (51 images)

Trois images par plateau : 90 (quart de tour à droite), 180 (vue opposée), 270 (quart de tour à gauche)
([§ 2](prompts-vues.md#2-plateaux--vues-90-180-et-270)). Chaque case du tableau ouvre le prompt de la vue.

| Arène | Plateau | 90 | 180 | 270 |
|---|---|---|---|---|
| Mines de mithril | plateau | ⏳ [90](prompts-vues.md#21--mines-de-mithril--plateau-vue-90) | ⏳ [180](prompts-vues.md#22--mines-de-mithril--plateau-vue-180) | ⏳ [270](prompts-vues.md#23--mines-de-mithril--plateau-vue-270) |
| Désert aride | plateau | ⏳ [90](prompts-vues.md#24--désert-aride--plateau-vue-90) | ✅ [180](prompts-vues.md#25--désert-aride--plateau-vue-180) | ⏳ [270](prompts-vues.md#26--désert-aride--plateau-vue-270) |
| Lac givré | plateau | ⏳ [90](prompts-vues.md#27--lac-givré--plateau-vue-90) | ⏳ [180](prompts-vues.md#28--lac-givré--plateau-vue-180) | ⏳ [270](prompts-vues.md#29--lac-givré--plateau-vue-270) |
| Clairière des saisons | plateau | ⏳ [90](prompts-vues.md#210--clairière-des-saisons--plateau-vue-90) | ⏳ [180](prompts-vues.md#211--clairière-des-saisons--plateau-vue-180) | ⏳ [270](prompts-vues.md#212--clairière-des-saisons--plateau-vue-270) |
| Clairière des saisons | plateau-ete | ⏳ [90](prompts-vues.md#213--clairière-des-saisons--plateau-ete-vue-90) | ⏳ [180](prompts-vues.md#214--clairière-des-saisons--plateau-ete-vue-180) | ⏳ [270](prompts-vues.md#215--clairière-des-saisons--plateau-ete-vue-270) |
| Clairière des saisons | plateau-automne | ⏳ [90](prompts-vues.md#216--clairière-des-saisons--plateau-automne-vue-90) | ⏳ [180](prompts-vues.md#217--clairière-des-saisons--plateau-automne-vue-180) | ⏳ [270](prompts-vues.md#218--clairière-des-saisons--plateau-automne-vue-270) |
| Clairière des saisons | plateau-hiver | ⏳ [90](prompts-vues.md#219--clairière-des-saisons--plateau-hiver-vue-90) | ⏳ [180](prompts-vues.md#220--clairière-des-saisons--plateau-hiver-vue-180) | ⏳ [270](prompts-vues.md#221--clairière-des-saisons--plateau-hiver-vue-270) |
| Atelier à vapeur | plateau | ⏳ [90](prompts-vues.md#222--atelier-à-vapeur--plateau-vue-90) | ⏳ [180](prompts-vues.md#223--atelier-à-vapeur--plateau-vue-180) | ⏳ [270](prompts-vues.md#224--atelier-à-vapeur--plateau-vue-270) |
| Atelier à vapeur | plateau-etage-1 | ⏳ [90](prompts-vues.md#225--atelier-à-vapeur--plateau-etage-1-vue-90) | ⏳ [180](prompts-vues.md#226--atelier-à-vapeur--plateau-etage-1-vue-180) | ⏳ [270](prompts-vues.md#227--atelier-à-vapeur--plateau-etage-1-vue-270) |
| Atelier à vapeur | plateau-etage-2 | ⏳ [90](prompts-vues.md#228--atelier-à-vapeur--plateau-etage-2-vue-90) | ⏳ [180](prompts-vues.md#229--atelier-à-vapeur--plateau-etage-2-vue-180) | ⏳ [270](prompts-vues.md#230--atelier-à-vapeur--plateau-etage-2-vue-270) |
| Atelier à vapeur | plateau-etage-3 | ⏳ [90](prompts-vues.md#231--atelier-à-vapeur--plateau-etage-3-vue-90) | ⏳ [180](prompts-vues.md#232--atelier-à-vapeur--plateau-etage-3-vue-180) | ⏳ [270](prompts-vues.md#233--atelier-à-vapeur--plateau-etage-3-vue-270) |
| Terres de lave | plateau | ⏳ [90](prompts-vues.md#234--terres-de-lave--plateau-vue-90) | ⏳ [180](prompts-vues.md#235--terres-de-lave--plateau-vue-180) | ⏳ [270](prompts-vues.md#236--terres-de-lave--plateau-vue-270) |
| Marécage des profondeurs | plateau | ⏳ [90](prompts-vues.md#237--marécage-des-profondeurs--plateau-vue-90) | ⏳ [180](prompts-vues.md#238--marécage-des-profondeurs--plateau-vue-180) | ⏳ [270](prompts-vues.md#239--marécage-des-profondeurs--plateau-vue-270) |
| Marécage des profondeurs | plateau-bas | ⏳ [90](prompts-vues.md#240--marécage-des-profondeurs--plateau-bas-vue-90) | ⏳ [180](prompts-vues.md#241--marécage-des-profondeurs--plateau-bas-vue-180) | ⏳ [270](prompts-vues.md#242--marécage-des-profondeurs--plateau-bas-vue-270) |
| Aire des augures | plateau | ⏳ [90](prompts-vues.md#243--aire-des-augures--plateau-vue-90) | ⏳ [180](prompts-vues.md#244--aire-des-augures--plateau-vue-180) | ⏳ [270](prompts-vues.md#245--aire-des-augures--plateau-vue-270) |
| Ossuaire des âmes | plateau | ⏳ [90](prompts-vues.md#246--ossuaire-des-âmes--plateau-vue-90) | ⏳ [180](prompts-vues.md#247--ossuaire-des-âmes--plateau-vue-180) | ⏳ [270](prompts-vues.md#248--ossuaire-des-âmes--plateau-vue-270) |
| Ruche d'ambre | plateau | ⏳ [90](prompts-vues.md#249--ruche-dambre--plateau-vue-90) | ⏳ [180](prompts-vues.md#250--ruche-dambre--plateau-vue-180) | ⏳ [270](prompts-vues.md#251--ruche-dambre--plateau-vue-270) |

Total : 1 / 51. Le Désert aride 180 a été peint en « sol seul » (aucun objet sur le dessus, le jeu pose les décors) :
[prompt utilisé](prompts-arenes.md#vue-opposée-du-désert-aride-sol-seul). Reprendre le même principe pour 90 et 270.

**Ordre proposé**

1. Désert aride 90 et 270 (l'arène est déjà commencée).
2. Le 180 des arènes à un seul plateau : Mines, Lac, Lave, Augures, Ossuaire, Ruche.
3. Leurs 90 et 270.
4. Les arènes à plusieurs plateaux, plus longues : Marécage (2), Clairière (4 saisons), Atelier (4 étages).

## 3. Animations de déplacement

Une planche de course et une de marche par faction (5 héros × 5 pas), d'après la planche de référence de la faction
(`docs/references-animations/<faction>.png`).

| Faction | Course | Marche |
|---|---|---|
| Scribs | ✅ [prompt](prompts-animations-course.md#scribs--course) | ⏳ [prompt](prompts-animations-course.md#scribs--marche) (planche envoyée mais jamais arrivée : à renvoyer) |
| Dévian | — | ✅ (planche de poses) |
| Nalga, Nain, Kawap, Gnome, Elfe, Drakko, Nécro, Hexapoda | 📝 | 📝 |

Prochaine faction prévue : **Nalga** (je l'écris sur demande).

## 4. En attente

| Quoi | Prompt | État |
|---|---|---|
| Frigg — Dormez! (animation de compétence) | [prompt](prompts-animations-competences.md#dévian--frigg--dormez-) | ⏳ planche envoyée mais jamais arrivée : à renvoyer |
| Icône +1 VEIL (Posture guerrière de Krimah) | [prompt](prompts-icones.md#voile-bonus-veil-1-icône--fond-vert) | ⏳ fichier attendu `src/assets/icons/states/veil-bonus.png` |
| Petits décors du Désert aride | [prompt](prompts-arenes.md#petits-décors-du-désert-aride-images-du-jeu) | ⏳ |

## 5. Ménage du dépôt

- Toutes les branches sont fusionnées dans `main`. Les branches distantes `claude/*` peuvent être supprimées
  quand tu veux (rien ne s'y perd).
