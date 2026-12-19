/**
 * Leçon de faction : les Hexapoda chez eux, dans la Ruche d'ambre (docs/cours/hexapoda.md).
 * Un seul tour : Synchronie de Hotaru, l'Essaim (Shinzu puis Jindo au contact de Thorak) et Plein cœur.
 *
 * Simplifiée par rapport au cours (qui partait du tour 4, roue imposée) : lessonGame part toujours du tour 1, et la
 * roue de l'Insecti-cycle y est tirée au hasard (Couvée, Voracité, Mue ou Envol). La leçon la présente sans en
 * dépendre : aucun ennemi n'attaque (Couvée sans effet), aucun état (Mue sans effet), les cases dorées tiennent dans
 * le MOUV de base (Envol sans effet), et Hotaru et Jindo restent à plus de 2 cases de Thorak tant que Shinzu frappe
 * seule (Voracité sans effet). L'éveil de la ruche (miel ou éclosion, dès le tour 2) est coupé : la leçon tient en
 * un tour, et il frappe les deux camps sans rien montrer des Hexapoda.
 */
import { getHero } from '../../engine/game.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, cell) => { const h = at(g, id); return !!h && h.x === cell.x && h.y === cell.y; };
const activated = (g, id) => !!at(g, id)?.activated;
/** Règle `allow` : la cible de l'action doit être ce héros. */
const aim = (id, nom) => (a) => (a.targetId === id ? null : `Vise ${nom}.`);

const THORAK = 'B:Thorak';
const SHINZU_AT = { x: 7, y: 6 };
const JINDO_AT = { x: 6, y: 7 };

export const lesson = {
  id: 'faction-hexapoda', faction: 'hexapoda', num: 'H', title: 'L\'Essaim et la roue',
  summary: 'L\'Essaim, la roue de l\'Insecti-cycle, la Synchronie de Hotaru et le Plein cœur de Jindo.',
  learned: [
    'L\'Essaim : +1D au corps à corps quand un autre Hexapoda est au contact de la cible',
    'L\'Insecti-cycle : un cran par tour, l\'Essaimage aux tours 5 et 10',
    'Synchronie : +1D ATT et DEF à tout l\'essaim, +1 dégât avec deux alliés à portée',
    'Plein cœur : un ennemi au contact à 4 PV ou moins tombe, quelle que soit son armure',
  ],
  reward: { xp: 60, feat: 'Reine de la ruche' },
  rules: [],
  setup: {
    map: 'hexapoda',
    mapPatch: { hive: false },
    a: [{ nom: 'Hotaru', x: 4, y: 4 }, { nom: 'Shinzu', x: 7, y: 3 }, { nom: 'Jindo', x: 3, y: 7, unlock: [3] }],
    // Thorak sort d'un rude combat : 10 PV sur 18, mais toute son armure.
    b: [{ nom: 'Thorak', x: 7, y: 7, pv: 10 }, { nom: 'Baldur', x: 10, y: 9 }],
  },
  steps: [
    {
      text: 'Les **Hexapoda**, insectes guerriers, chassent en **essaim**. Leur **Essaim** : au corps à corps, **+1D** à l\'attaque quand un **autre Hexapoda** est aussi au contact de la cible.',
      next: true,
    },
    {
      text: 'Ils suivent aussi l\'**Insecti-cycle**, une roue de cinq crans : **Couvée**, **Voracité**, **Mue**, **Envol**, puis l\'**Essaimage** (+1 dégât et critique sur 5+ pour l\'Essaim), aux tours 5 et 10. Un cran par tour : regarde celui de ce tour, en haut de l\'écran.',
      next: true,
    },
    {
      text: 'Active **Hotaru** et lance **Synchronie** (2 PE) : ses deux alliés sont à portée. Tout l\'essaim gagne **+1D ATT** et **+1D DEF**, et **+1 dégât** à chaque attaque qui passe.',
      allow: { ACTIVATE: 'A:Hotaru', USE_SKILL: 3 }, done: (g) => at(g, 'A:Hotaru').skillsUsed.includes(3),
    },
    {
      text: 'L\'essaim est synchronisé. **Termine l\'activation** de Hotaru.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, THORAK),
    },
    {
      text: 'Active **Shinzu** et va sur la **case dorée**, au contact de Thorak.',
      goal: [SHINZU_AT], allow: { ACTIVATE: 'A:Shinzu', MOVE: [SHINZU_AT] }, done: (g) => on(g, 'A:Shinzu', SHINZU_AT),
    },
    {
      text: '**Attaque** Thorak. Shinzu est seule à son contact : pas d\'Essaim. 5 dés d\'ATT, **+1D** de la Synchronie.',
      allow: { MELEE: aim(THORAK, 'Thorak') }, dice: { MELEE: [6, 6, 5, 4, 2, 1, 4, 1, 3] },
      done: (g) => at(g, 'A:Shinzu').attacked,
    },
    {
      text: '**4 dégâts** : son **armure** a tout pris, elle est à zéro. **Termine l\'activation** de Shinzu.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'B:Baldur'),
    },
    {
      text: 'À **Jindo**. Active-la et va sur la **case dorée** : au contact de Thorak, **avec Shinzu**. L\'Essaim est formé.',
      goal: [JINDO_AT], allow: { ACTIVATE: 'A:Jindo', MOVE: [JINDO_AT] }, done: (g) => on(g, 'A:Jindo', JINDO_AT),
    },
    {
      text: '**Attaque** Thorak : 6 dés d\'ATT, **+1D** de l\'**Essaim**, **+1D** de la Synchronie. **8 dés** !',
      allow: { MELEE: aim(THORAK, 'Thorak') }, dice: { MELEE: [6, 6, 6, 6, 6, 5, 2, 1, 4, 1] },
      done: (g) => at(g, 'A:Jindo').attacked,
    },
    {
      text: 'Thorak tombe à **4 PV**. Jindo a éveillé **Plein cœur** : un ennemi au contact à **4 PV ou moins** est mis **K.O.**, quelle que soit son armure. Lance-le (5 PE) !',
      allow: { USE_SKILL: (a) => (a.index !== 3 ? 'Plein cœur.' : a.targetId === THORAK ? null : 'Vise Thorak.') },
      done: (g) => !at(g, THORAK).alive,
    },
    {
      text: 'Thorak est **K.O.** ! Retiens : les Hexapoda frappent **à deux sur la même cible**, et chaque tour, **lis la roue**. Une fois par partie, à la fin d\'un tour, tu peux **avancer ou reculer d\'un cran** celle du tour suivant : de quoi tomber sur l\'Essaimage au bon moment.',
      next: true,
    },
  ],
};
