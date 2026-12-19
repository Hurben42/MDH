/**
 * Leçon de faction : les Nains chez eux, dans les Mines de mithril. Voir docs/cours/nain.md.
 * Rien à couper : l'arène n'a pas d'effet d'entre-tours, et les portails ne servent pas. Un tour de jeu.
 * Le combat a lieu au sud de la statue colossale ; Tavaké reste derrière une statue, à l'est.
 */
import { getHero } from '../../engine/game.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, c) => { const h = at(g, id); return h.x === c.x && h.y === c.y; };

/** Merlo se poste au contact de Kraama, en diagonale de Thorak : sa Tournée l'atteint. */
const MERLO_TO = { x: 7, y: 11 };

export const lesson = {
  id: 'faction-nain', faction: 'nain', num: 'N', title: 'Rancune !',
  summary: 'Un critique sur un Nain, et l\'ennemi est marqué : chaque critique des Nains contre lui fait +1 DMG.',
  learned: [
    'Rancune : l\'ennemi qui fait un critique sur un Nain est marqué jusqu\'à ce qu\'il tombe',
    'Contre lui, chaque critique d\'un Nain fait +1 DMG',
    'Tournée générale (Merlo) : +1D et critique sur 5+ pour les alliés voisins',
    'Rosée (Brenna) : +1 PV par critique ; Vendange (Merlo) : +1 PE quand il fait saigner',
  ],
  reward: { xp: 60, feat: 'Les Nains n\'oublient jamais' },
  rules: ['des'],
  setup: {
    map: 'nain',
    a: [{ nom: 'Thorak', x: 6, y: 10, pv: 14 }, { nom: 'Merlo', x: 4, y: 12 }, { nom: 'Brenna', x: 3, y: 13 }],
    b: [{ nom: 'Kraama', x: 7, y: 10 }, { nom: 'Tavaké', x: 12, y: 11 }],
  },
  enemy: (g) => {
    const active = g.activeHeroId && at(g, g.activeHeroId);
    if (!active) return { type: 'ACTIVATE', heroId: at(g, 'B:Kraama').activated ? 'B:Tavaké' : 'B:Kraama' };
    // Kraama frappe Thorak : deux 6 imparables. Dés : ATT 6, 6, 3, 1 ; DEF de Thorak 4, 1.
    if (active.id === 'B:Kraama' && !active.attacked) return { type: 'MELEE', targetId: 'A:Thorak', dice: [6, 6, 3, 1, 4, 1] };
    return { type: 'END_ACTIVATION' };
  },
  steps: [
    {
      text: 'Les **Nains** jouent chez eux, au fond des mines. Leur règle : la **Rancune**. Un ennemi qui fait un **critique** sur un Nain est **marqué** jusqu\'à ce qu\'il tombe. Contre lui, chaque **critique d\'un Nain** fait **+1 DMG**.',
      next: true,
    },
    {
      text: 'Active **Brenna** et lance **Rosée** sur **Thorak** (2 PE) : jusqu\'à la fin du tour, chaque **critique** qu\'il réussit en attaquant lui rend **+1 PV**. Puis **termine l\'activation**.',
      allow: {
        ACTIVATE: 'A:Brenna',
        USE_SKILL: (a) => (a.index === 1 && a.targetId === 'A:Thorak' ? null : 'Rosée, sur Thorak.'),
        END_ACTIVATION: (a, g) => (at(g, 'A:Thorak').rosee ? null : 'Lance d\'abord la Rosée sur Thorak.'),
      },
      done: (g) => at(g, 'B:Kraama').activated,
    },
    {
      text: 'Kraama a frappé Thorak : **deux critiques**, que rien ne pare. L\'armure a tout pris… et Kraama porte maintenant la marque **Rancune**. Ouvre sa fiche pour la voir, si tu veux.',
      next: true,
    },
    {
      text: 'Active **Merlo** et poste-le sur la **case dorée**, au contact de Kraama et à côté de Thorak. Lance **Tournée générale** (2 PE) : ses voisins gagnent **+1D d\'ATT** et leur prochaine attaque **critique sur 5+**. Merlo, lui, ne boit pas.',
      goal: [MERLO_TO],
      allow: {
        ACTIVATE: 'A:Merlo', MOVE: [MERLO_TO],
        USE_SKILL: (a, g) => (a.index !== 1 ? 'Tournée générale.' : on(g, 'A:Merlo', MERLO_TO) ? null : 'Va d\'abord sur la case dorée.'),
      },
      done: (g) => at(g, 'A:Merlo').skillsUsed.includes(1),
    },
    {
      text: 'Merlo **attaque** Kraama. Un critique : **+1 DMG** de Rancune. Puis sa **Main-crochet** fait saigner, et **Vendange** change ce sang en **+1 PE** pour l\'équipe. **Termine** ensuite son activation.',
      allow: { MELEE: true, END_ACTIVATION: (a, g) => (at(g, 'A:Merlo').attacked ? null : 'Attaque d\'abord Kraama.') },
      dice: { MELEE: [6, 4, 3, 2, 1, 4, 2, 1, 5] },
      done: (g) => at(g, 'B:Tavaké').activated,
    },
    {
      text: 'Tavaké reste à l\'abri. Le combo, maintenant : active **Thorak** et **frappe** Kraama. **7 dés** avec la Tournée, critique sur **5+**, **+1 DMG** par critique de Rancune, **+1 PV** par critique de Rosée.',
      allow: { ACTIVATE: 'A:Thorak', MELEE: true }, dice: { MELEE: [6, 5, 5, 4, 3, 2, 1, 4, 2, 1] },
      done: (g) => !!at(g, 'A:Thorak').attacked,
    },
    {
      text: '**Trois critiques** : 3 dégâts, plus **3 de Rancune**, soit **6**. Et la Rosée rend **3 PV** à Thorak. **Termine l\'activation** : le tour s\'achève.',
      allow: { END_ACTIVATION: true }, done: (g) => g.tdj > 1,
    },
    {
      text: 'Fin du tour : le saignement coûte **1 PV** à Kraama. À retenir : un Nain qui **encaisse** un critique prépare la vengeance. **Laissez-les frapper** le premier coup, puis rendez-le avec des critiques : la Tournée et la Rosée les font pleuvoir.',
      next: true,
    },
  ],
};
