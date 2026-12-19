/**
 * Leçon de faction : les Elfes chez eux, dans la Clairière des saisons (docs/cours/elfe.md).
 * Les saisons de l'arène restent (c'est le sujet) : printemps au tour 1, été au tour 2. Les orbes aussi : leur
 * tirage vient de la graine de la partie, pas des dés de la leçon.
 */
import { getHero } from '../../engine/game.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, cell) => { const h = at(g, id); return !!h && h.x === cell.x && h.y === cell.y; };
const activated = (g, id) => !!at(g, id)?.activated;
const DOUBLE = 'A:Wyrn-double';
/** Règle `allow` : la cible de l'action doit être ce héros. */
const aim = (id, nom) => (a) => (a.targetId === id ? null : `Vise ${nom}.`);

export const lesson = {
  id: 'faction-elfe', faction: 'elfe', num: 'E', title: 'Le printemps du double',
  summary: 'Une saison par tour, et Wyrn qui double ses dés tant que son double est en jeu.',
  learned: [
    'Le Cycle des saisons : printemps, été, automne, hiver, un par tour',
    'Printemps : +2 MOUV pour tous, et les soins elfes rendent 1 PV de plus',
    'Force du double : Wyrn double ses dés d\'ATT tant que son double est là',
    'Été : 5 PE par équipe, mais le désengagement des Elfes est gratuit',
  ],
  reward: { xp: 60, feat: 'Danse des saisons' },
  rules: [],
  setup: {
    map: 'elfe',
    a: [{ nom: 'Wyrn', x: 6, y: 14, pv: 11 }, { nom: 'Nerdaël', x: 3, y: 14 }, { nom: 'Elowen', x: 4, y: 16 }],
    b: [{ nom: 'Korso', x: 11, y: 14 }, { nom: 'Thorak', x: 11, y: 15 }],
  },
  enemy: (g) => {
    // Tour 2 : Thorak frappe le double, voisin de lui, croyant tenir Wyrn. Tout est paré.
    if (g.tdj < 2) return null;
    const t = at(g, 'B:Thorak');
    if (!t.activated && g.activeHeroId !== t.id) return { type: 'ACTIVATE', heroId: t.id };
    if (g.activeHeroId === t.id && !t.attacked && at(g, DOUBLE)) {
      return { type: 'MELEE', targetId: DOUBLE, dice: [5, 4, 2, 2, 1, 1, 4, 5, 1] };
    }
    return null;
  },
  steps: [
    {
      text: 'Chez les **Elfes**, chaque tour a sa **saison** : printemps, été, automne, hiver, puis on recommence. Tour 1 : c\'est le **printemps**. Tous les héros ont **+2 MOUV**, et tes Elfes ont l\'**Éclosion** : leurs soins rendent **1 PV de plus**.',
      next: true,
    },
    {
      text: 'Active **Nerdaël** et avance-la sur la **case dorée**, près de Wyrn.',
      goal: [{ x: 7, y: 15 }], allow: { ACTIVATE: 'A:Nerdaël', MOVE: [{ x: 7, y: 15 }] },
      done: (g) => on(g, 'A:Nerdaël', { x: 7, y: 15 }),
    },
    {
      text: '**Soigne** Wyrn, blessé (2 PE). Nerdaël lance **3 dés** : chaque **5+** rend 1 PV… et l\'Éclosion en ajoute un.',
      allow: { HEAL: aim('A:Wyrn', 'Wyrn') }, dice: { HEAL: [5, 5, 2] }, done: (g) => g.healUsed.A,
    },
    {
      text: 'Deux 5 : **2 PV**, +1 pour le printemps. Wyrn remonte à **14 PV**. **Termine l\'activation** de Nerdaël.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Nerdaël') && g.currentPlayer === 'A',
    },
    {
      text: 'Active **Elowen** et lance **Appel de la meute** sur Wyrn : **+1D ATT** jusqu\'à la fin du tour. Puis termine son activation.',
      allow: { ACTIVATE: 'A:Elowen', USE_SKILL: (a) => (a.index === 1 && a.targetId === 'A:Wyrn' ? null : 'Appel de la meute, sur Wyrn.'), END_ACTIVATION: (a, g) => (at(g, 'A:Elowen').skillsUsed.includes(1) ? null : 'Lance d\'abord Appel de la meute.') },
      done: (g) => activated(g, 'A:Elowen') && g.currentPlayer === 'A',
    },
    {
      text: 'À **Wyrn**. Active-le et va sur la **case dorée**, au contact de Korso. Le printemps lui donne **7 cases** de marche.',
      goal: [{ x: 10, y: 14 }], allow: { ACTIVATE: 'A:Wyrn', MOVE: [{ x: 10, y: 14 }] },
      done: (g) => on(g, 'A:Wyrn', { x: 10, y: 14 }),
    },
    {
      text: 'Lance **Dédoublement** (2 PE) : pose le **double** sur la **case dorée**, puis garde le **vrai Wyrn** où il est.',
      goal: [{ x: 10, y: 15 }],
      allow: {
        USE_SKILL: (a) => (a.index === 1 && a.cell?.x === 10 && a.cell?.y === 15 ? null : 'Dédoublement, sur la case dorée.'),
        CHOOSE_REAL: (a) => (a.swap ? 'Garde le vrai Wyrn sur sa case.' : null),
      },
      done: (g) => !!at(g, DOUBLE) && !at(g, 'A:Wyrn').doubleChoice,
    },
    {
      text: 'Le double est là : **Force du double**, Wyrn **double ses dés d\'ATT**. (3 + 1 de la meute) × 2 = **8 dés**. **Attaque** Korso !',
      allow: { MELEE: aim('B:Korso', 'Korso') }, dice: { MELEE: [6, 6, 5, 5, 4, 4, 2, 1, 5, 2, 1] },
      done: (g) => !!at(g, 'A:Wyrn').attacked,
    },
    {
      text: '2 critiques et 4 touches, Korso n\'en pare qu\'une : **5 dégâts**, +1 de l\'**Aura naturelle** de Nerdaël, toute proche. Korso tombe à **9 PV**. **Termine l\'activation**.',
      allow: { END_ACTIVATION: true }, done: (g) => g.tdj > 1,
    },
    {
      text: 'Tour 2 : l\'**été**. Chaque équipe n\'a que **5 PE** ce tour. Mais tes Elfes ont la **Sève vive** : leur **désengagement est gratuit**.',
      next: true,
    },
    {
      text: 'Active **Wyrn**, **désengage-toi** (0 PE !) et recule sur la **case dorée**, derrière Nerdaël.',
      goal: [{ x: 6, y: 14 }], allow: { ACTIVATE: 'A:Wyrn', DISENGAGE: true, MOVE: [{ x: 6, y: 14 }] },
      done: (g) => on(g, 'A:Wyrn', { x: 6, y: 14 }),
    },
    {
      text: 'Toujours **5 PE** : le désengagement n\'a rien coûté. **Termine l\'activation**, et regarde Thorak.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'B:Thorak'),
    },
    {
      text: 'Thorak a frappé **le mauvais Wyrn** ! Et le double a tout paré. Le double ne perd jamais de PV : il **disparaît** seulement s\'il est **blessé**.',
      next: true,
    },
    {
      text: 'Une saison par tour : **soigne au printemps**, **décroche en été**, tiens la distance en **automne** (−1D aux ennemis à plus de 3 cases), **tiens bon en hiver**. Et garde le double en jeu : c\'est lui qui donne sa force à Wyrn.',
      next: true,
    },
  ],
};
