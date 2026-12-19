/**
 * Leçon de faction : les Nalga chez eux, dans le Marécage des profondeurs (docs/cours/nalga.md).
 * La Grande Vague reste (c'est le sujet) : son côté se tire au dé quand l'annonce du tour 2 se ferme (TIDE), et la
 * leçon prévoit ce dé. Les orbes restent aussi : leur tirage vient de la graine de la partie, pas des dés.
 */
import { getHero } from '../../engine/game.js';

const at = (g, id) => getHero(g, id);
const activated = (g, id) => !!at(g, id).activated;
const aim = (id, nom) => (a) => (a.targetId === id ? null : `Vise ${nom}.`);
/** Compétence de faction (Courant marin) : à la suite des compétences de la carte. */
const CURRENT = 5;
const BUBBLE = { x: 9, y: 5 };
const isCell = (a, c) => a.cell?.x === c.x && a.cell?.y === c.y;

export const lesson = {
  id: 'faction-nalga', faction: 'nalga', num: 'N', title: 'La marée montante',
  summary: 'Le Courant marin pour arriver, le Ressac pour regrouper, Vanatü pour frapper tout le monde.',
  learned: [
    'Courant marin : 1 PE, toute l\'armée avance de 3 cases, une fois par tour',
    'Onu : une Bulle d\'air, puis le Ressac qui y jette les ennemis',
    'Vanatü : Donnant donnant soigne les alliés, la Frappe du sol touche tous les ennemis au contact',
    'Le marécage : la Grande Vague (+1 PV) puis le Souffle (+1 MOUV), un tour sur deux',
  ],
  reward: { xp: 60, feat: 'Marée montante' },
  rules: [],
  setup: {
    map: 'nalga',
    a: [
      { nom: 'Aata', x: 4, y: 3, pv: 9 },
      { nom: 'Vanatü', x: 5, y: 3, pv: 21, unlock: [4] },
      { nom: 'Onu', x: 3, y: 4, pv: 11 },
    ],
    b: [{ nom: 'Oka', x: 13, y: 4 }, { nom: 'Sukel', x: 9, y: 8 }],
  },
  steps: [
    {
      text: 'Les **Nalga** sont lents, mais ils ont le **Courant marin** : 1 PE, une fois par tour pour toute l\'armée. Le lanceur et les Nalga à 4 cases de lui **avancent de 3 cases**, sans dépenser de MOUV.',
      next: true,
    },
    {
      text: 'Active **Onu** et lance **Courant marin** vers la **droite** (1 PE). Aata et Vanatü, à 4 cases de lui, sont emportés aussi.',
      allow: { ACTIVATE: 'A:Onu', USE_SKILL: (a) => (a.index === CURRENT && a.variant === 0 ? null : 'Courant marin, vers la droite.') },
      done: (g) => at(g, 'A:Onu').skillsUsed.includes(CURRENT),
    },
    {
      text: 'Trois héros, **trois cases** chacun, pour 1 PE, et Onu peut encore agir. Pose une **Bulle d\'air** (2 PE) sur la **case dorée** : elle couvre 3 × 3 cases.',
      goal: [BUBBLE],
      allow: { USE_SKILL: (a) => (a.index === 1 && isCell(a, BUBBLE) ? null : 'Bulle d\'air, sur la case dorée.') },
      done: (g) => at(g, 'A:Onu').skillsUsed.includes(1),
    },
    {
      text: 'Lance **Ressac** (2 PE) sur la bulle : chaque ennemi à 4 cases d\'elle **avance de 3 cases** vers son centre. Ceux qui finissent dedans perdent **1 PV**, et sur **4+** ils sont **immobilisés**.',
      goal: [BUBBLE],
      allow: { USE_SKILL: (a) => (a.index === 2 && isCell(a, BUBBLE) ? null : 'Ressac, sur la bulle.') },
      dice: { USE_SKILL: [5, 4, 2] },
      done: (g) => at(g, 'A:Onu').skillsUsed.includes(2),
    },
    {
      text: 'Les voilà **regroupés et immobilisés**. (Sukel est mage : son **Esprit libre** a tenté de résister, en vain.) **Termine l\'activation** d\'Onu.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Onu') && g.currentPlayer === 'A',
    },
    {
      text: 'Active **Vanatü**, avance sur la **case dorée**, et lance **Donnant donnant** (4 PE) : −2 PV à chaque ennemi à 2 cases, et chaque allié de la zone **récupère tout ce qui a été infligé**.',
      goal: [{ x: 8, y: 4 }],
      allow: { ACTIVATE: 'A:Vanatü', MOVE: [{ x: 8, y: 4 }], USE_SKILL: 4 },
      done: (g) => at(g, 'A:Vanatü').skillsUsed.includes(4),
    },
    {
      text: '4 PV infligés : Aata et Onu en récupèrent **4 chacun**. Maintenant **attaque** Oka (1 PE) : la **Frappe du sol** de Vanatü frappe **tous les ennemis** à son allonge, chacun avec son jet.',
      allow: { MELEE: aim('B:Oka', 'Oka') }, dice: { MELEE: [6, 5, 4, 2, 4, 3, 1, 1, 5, 5, 4, 3, 1, 5, 2, 2, 1] },
      done: (g) => !!at(g, 'A:Vanatü').attacked,
    },
    {
      text: 'Sukel et Oka frappés d\'un seul coup. Le 6 sur Sukel a déclenché **Regain victorieux**, le passif de tous les Nalga : un critique, **+1 PV**. Sukel a voulu immobiliser Vanatü (sa **Piqûre**) : **Force des marées**, 5, rien n\'y fait. **Termine l\'activation**.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Vanatü') && g.currentPlayer === 'A',
    },
    {
      text: 'Plus un seul PE… mais **Aata** frappe quand même. Active-la, choisis la posture **Attaque gratuite** de son **Tranchoir courroucé** (3 dés, 0 PE), va sur la **case dorée** et attaque **Sukel**. Puis termine : le tour 1 s\'achève.',
      goal: [{ x: 8, y: 5 }],
      allow: {
        ACTIVATE: 'A:Aata', CHOOSE_STANCE: (a) => (a.variant === 0 ? null : 'Choisis Attaque gratuite.'), MOVE: [{ x: 8, y: 5 }],
        MELEE: aim('B:Sukel', 'Sukel'), END_ACTIVATION: (a, g) => (at(g, 'A:Aata').attacked ? null : 'Attaque d\'abord Sukel.'),
      },
      dice: { MELEE: [5, 4, 1, 3, 2, 1, 1] },
      done: (g) => g.tdj > 1,
    },
    {
      text: 'Tour 2 : le marécage plonge dans les **profondeurs**. Ferme l\'annonce : la **Grande Vague** balaie le plateau.',
      allow: { TIDE: true }, dice: { TIDE: [1] }, done: (g) => !g.tidePending,
    },
    {
      text: 'La vague rend **1 PV à tous les héros**, des deux camps (et les Scribs ont leur Ponte : +1 PV de plus) ; au tour 3, le **Souffle des Marais** donnera **+1 MOUV** à tous. À retenir : le **Courant marin** pour arriver, le **Ressac** pour regrouper, **Vanatü** pour frapper tout le monde… et soigner les siens.',
      next: true,
    },
  ],
};
