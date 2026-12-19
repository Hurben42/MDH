/**
 * Leçon de faction : les Zamba chez eux, dans la Savane du grand acacia (docs/cours/zamba.md).
 * Un tour de jeu complet et le début du deuxième : le Tambour de guerre, les Cornes de Bok, la Proie de Dzata, puis
 * le Chant de la terre au tour 2. La grande migration reste (c'est la savane) : ses dés la font passer sur les
 * rangées d'Herni, loin des Zamba.
 */
import { getHero } from '../../engine/game.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, cell) => { const h = at(g, id); return !!h && h.x === cell.x && h.y === cell.y; };
const activated = (g, id) => !!at(g, id)?.activated;
/** Règle `allow` : la cible de l'action doit être ce héros. */
const aim = (id, nom) => (a) => (a.targetId === id ? null : `Vise ${nom}.`);

const ERNEST = 'B:Ernest';
/** Où Ernest bondit, au contact de Bok ; où Kifaru frappe (allonge 2) ; où Dzata retombe. */
const ERNEST_AT = { x: 5, y: 8 };
const KIFARU_AT = { x: 6, y: 10 };
const DZATA_AT = { x: 5, y: 9 };

export const lesson = {
  id: 'faction-zamba', faction: 'zamba', num: 'Z', title: 'Le tambour, la proie et le chant',
  summary: 'Le Tambour de guerre, les Cornes de Bok, la Proie de Dzata et le Chant de la terre, sous le grand acacia.',
  learned: [
    'Tambour de guerre : +1D à l\'attaque de base sur un ennemi déjà visé ce tour par ton camp',
    'Chant de la terre : 4 critiques dans le tour, +1 dégât à la première touche du tour suivant',
    'Proie : le premier ennemi blessé par Dzata, +1D contre lui pour toute la partie',
    'Cornes : un ennemi qui frappe Bok sans le blesser perd 1 PV',
  ],
  reward: { xp: 60, feat: 'Roi de la savane' },
  rules: [],
  setup: {
    map: 'zamba',
    a: [{ nom: 'Bok', x: 4, y: 8 }, { nom: 'Kifaru', x: 6, y: 11 }, { nom: 'Dzata', x: 3, y: 11 }],
    b: [{ nom: 'Ernest', x: 11, y: 8 }, { nom: 'Herni', x: 14, y: 14 }],
  },
  enemy: (g) => {
    // Tour 1 : Ernest bondit au contact de Bok et le frappe. Tout est paré : les Cornes le punissent.
    if (g.tdj !== 1) return null;
    const e = at(g, ERNEST);
    if (!e.activated && !g.activeHeroId) return { type: 'ACTIVATE', heroId: ERNEST };
    if (g.activeHeroId !== ERNEST) return null;
    if (!e.moved) return { type: 'MOVE', ...ERNEST_AT };
    if (!e.attacked) return { type: 'MELEE', targetId: 'A:Bok', dice: [5, 4, 3, 2, 1, 6, 4, 2] };
    return null;
  },
  steps: [
    {
      text: 'Les **Zamba**, peuple de la savane, frappent **ensemble**. Leur **Tambour de guerre** : un ennemi déjà visé ce tour par une **attaque de base** de ton camp, chaque attaque de base suivante sur lui lance **+1D**. Le **Chant de la terre** : **4 critiques** dans le tour, et ta première touche du tour suivant fait **+1 dégât**.',
      next: true,
    },
    {
      text: 'Bok ouvre la chasse. Active **Bok** et **tire** sur Ernest (1 PE) : 5 dés de TIR, jusqu\'à 7 cases.',
      allow: { ACTIVATE: 'A:Bok', RANGED: aim(ERNEST, 'Ernest') }, dice: { RANGED: [6, 5, 4, 2, 1, 5, 2, 1] },
      done: (g) => at(g, 'A:Bok').attacked,
    },
    {
      text: 'Un critique et une touche : **2 dégâts**. Ernest porte le **Tambour de guerre** : tes prochaines attaques de base sur lui auront **+1D**. **Termine l\'activation** de Bok.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, ERNEST),
    },
    {
      text: 'Ernest s\'est jeté sur Bok… et tout est paré. Les **Cornes** de Bok : un ennemi qui le frappe au corps à corps **sans le blesser** perd **1 PV**.',
      next: true,
    },
    {
      text: 'À **Kifaru**. Active-le et avance-le sur la **case dorée** : son **allonge de 2** lui suffit pour frapper Ernest.',
      goal: [KIFARU_AT], allow: { ACTIVATE: 'A:Kifaru', MOVE: [KIFARU_AT] }, done: (g) => on(g, 'A:Kifaru', KIFARU_AT),
    },
    {
      text: '**Attaque** Ernest. Le **Tambour** lui donne **6 dés** au lieu de 5, et **Gauche-droite** relance un dé raté.',
      allow: { MELEE: aim(ERNEST, 'Ernest') }, dice: { MELEE: [6, 6, 5, 3, 2, 1, 2, 3, 2, 1] },
      done: (g) => at(g, 'A:Kifaru').attacked,
    },
    {
      text: 'Deux critiques de plus : **3 critiques** ce tour. Encore un pour le **Chant de la terre**. **Termine l\'activation** de Kifaru.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'B:Herni'),
    },
    {
      text: 'À **Dzata**, la chasseuse. Active-la et lance **Bond** (2 PE) sur la **case dorée** : elle saute par-dessus tout, et chaque ennemi au contact à l\'arrivée perd **1 PV**, puis peut **saigner** (4+).',
      goal: [DZATA_AT],
      allow: {
        ACTIVATE: 'A:Dzata',
        USE_SKILL: (a) => (a.index === 2 && a.cell?.x === DZATA_AT.x && a.cell?.y === DZATA_AT.y ? null : 'Bond, sur la case dorée.'),
      },
      dice: { USE_SKILL: [4] },
      done: (g) => at(g, 'A:Dzata').skillsUsed.includes(2),
    },
    {
      text: 'Ernest saigne. Maintenant, **attaque-le** : la première fois que Dzata **blesse** un ennemi, il devient sa **Proie** (+1D contre lui pour toute la partie).',
      allow: { MELEE: aim(ERNEST, 'Ernest') }, dice: { MELEE: [6, 5, 3, 2, 2, 1, 4, 3, 1] },
      done: (g) => at(g, 'A:Dzata').preyId === ERNEST,
    },
    {
      text: 'Ernest est sa **Proie**. Et c\'est le **4e critique** du tour ! **Termine l\'activation** de Dzata : le tour s\'achève.',
      allow: { END_ACTIVATION: true }, done: (g) => g.tdj >= 2,
    },
    {
      text: 'Tour 2. Tes trois Zamba chantent : **Chant de la terre**, leur première touche fera **+1 dégât**. Et voici la savane : ferme l\'annonce, **la grande migration** traverse quatre rangées (−1 PV et −2 MOUV à qui s\'y trouve).',
      allow: { HERD_RUN: true }, dice: { HERD_RUN: [5] },
      done: (g) => g.tdj >= 2 && !g.herdPending,
    },
    {
      text: 'Le troupeau a piétiné Herni. À toi d\'achever : active **Dzata** et attaque sa **Proie**. **+1D** de la Proie, **+1 dégât** du Chant.',
      allow: { ACTIVATE: 'A:Dzata', MELEE: aim(ERNEST, 'Ernest') }, dice: { MELEE: [6, 6, 4, 3, 2, 1, 4, 2, 1] },
      done: (g) => !at(g, ERNEST).alive,
    },
    {
      text: 'Ernest est **K.O.** ! Retiens : chez les Zamba, **le premier tir ouvre la chasse**. Frappe la **même cible** avec tes attaques de base pour le **Tambour**, et vise les **critiques** pour que la terre chante au tour suivant.',
      next: true,
    },
  ],
};
