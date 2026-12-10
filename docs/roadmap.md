# Feuille de route

État au 10 décembre 2026 (`main`, commit `cb7d296`). Chaque image se génère avec le prompt indiqué, puis m'est
envoyée : je la découpe, je l'installe et je vérifie en jeu. Le jeu prend chaque image dès qu'elle existe ; sans
elle, il retombe sur la vue de face (décor en miroir, sol tourné).

Légende : ✅ fait · ⏳ prompt prêt, image à générer · 📝 prompt à écrire.

## 1. Quatre vues : décors (25 planches, `prompts-vues.md` § 1)

Une planche = le décor redessiné dans le style des héros + ses vues tournées.

**Priorité haute — les grands décors, ceux qui se voient le plus quand on tourne (14)**

| # | Arène | Décor | État |
|---|---|---|---|
| 1.1 | Mines de mithril | statue | ⏳ |
| 1.2 | Mines de mithril | colosse (2 × 2) | ⏳ |
| 1.3 | Désert aride | tipi | ⏳ |
| 1.4 | Désert aride | totem | ⏳ |
| 1.5 → 1.8 | Clairière des saisons | statue (printemps, été, automne, hiver) | ⏳ ×4 |
| 1.9 | Atelier à vapeur | machine | ⏳ |
| 1.10 | Atelier à vapeur | tuyaux | ⏳ |
| 1.11 | Aire des augures | menhir | ⏳ |
| 1.12 | Ossuaire des âmes | mausolée | ⏳ |
| 1.13 | Ruche d'ambre | obélisque | ⏳ |
| 1.14 | Ruche d'ambre | ruche | ⏳ |

**Priorité moyenne (2)** : 1.15 poteau (Atelier) · 1.16 souche (Marécage) — ⏳

**Style seulement (2)** : 1.17 gisement (Mines) · 1.18 nid (Augures) — ⏳

**Priorité basse, petits décors au sol (7)** : 1.19 chariot · 1.20 outils (Mines) · 1.21 squelette (Désert) ·
1.22 os (Lave) · 1.23 ossements · 1.24 crâne (Augures) · 1.25 mue (Ruche) — ⏳

## 2. Quatre vues : plateaux (51 images, `prompts-vues.md` § 2)

Trois images par plateau : 90 (quart de tour à droite), 180 (vue opposée), 270 (quart de tour à gauche).
Conseil : faire le **180 d'abord** pour chaque arène (c'est la vue la plus différente), puis 90 et 270.

| Arène | Plateau | 90 | 180 | 270 |
|---|---|---|---|---|
| Désert aride | plateau | ⏳ | ✅ | ⏳ |
| Mines de mithril | plateau | ⏳ | ⏳ | ⏳ |
| Lac givré | plateau | ⏳ | ⏳ | ⏳ |
| Clairière des saisons | plateau, été, automne, hiver | ⏳ ×4 | ⏳ ×4 | ⏳ ×4 |
| Atelier à vapeur | plateau, étages 1, 2, 3 | ⏳ ×4 | ⏳ ×4 | ⏳ ×4 |
| Terres de lave | plateau | ⏳ | ⏳ | ⏳ |
| Marécage des profondeurs | plateau, plateau-bas | ⏳ ×2 | ⏳ ×2 | ⏳ ×2 |
| Aire des augures | plateau | ⏳ | ⏳ | ⏳ |
| Ossuaire des âmes | plateau | ⏳ | ⏳ | ⏳ |
| Ruche d'ambre | plateau | ⏳ | ⏳ | ⏳ |

Total : 1 / 51. Le Désert aride 180 a été peint en « sol seul » (prompt dans `prompts-arenes.md`, § Vue opposée du
Désert aride) : pour 90 et 270, reprendre le même principe (aucun objet sur le dessus, le jeu pose les décors).

**Ordre proposé**

1. Désert aride 90 et 270 (l'arène est déjà commencée).
2. Le 180 des arènes à un seul plateau : Mines, Lac, Lave, Augures, Ossuaire, Ruche.
3. Leurs 90 et 270.
4. Les arènes à plusieurs plateaux, plus longues : Marécage (2), Clairière (4 saisons), Atelier (4 étages).

## 3. Animations de déplacement (`prompts-animations-course.md`)

Une planche de course et une de marche par faction (5 héros × 5 pas).

| Faction | Course | Marche |
|---|---|---|
| Scribs | ✅ | ⏳ planche envoyée mais jamais arrivée : à renvoyer |
| Dévian | — | ✅ (planche de poses) |
| Nalga, Nain, Kawap, Gnome, Elfe, Drakko, Nécro, Hexapoda | 📝 | 📝 |

Prochaine faction prévue : **Nalga**.

## 4. En attente

- **Frigg — Dormez!** : planche d'animation envoyée mais jamais arrivée sur le disque, à renvoyer.
- **Icône +1 VEIL** (Posture guerrière de Krimah) : ⏳ prompt dans `prompts-icones.md` § Voile ;
  fichier attendu `src/assets/icons/states/veil-bonus.png`.

## 5. Ménage du dépôt

- Toutes les branches sont fusionnées dans `main`. Les branches distantes `claude/*` peuvent être supprimées
  quand tu veux (rien ne s'y perd).
