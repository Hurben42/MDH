/**
 * Leçon de faction : les Kawap chez eux, dans l'Arène du bison (docs/cours/kawap.md).
 * Les leçons de base montrent déjà Bawal, Kaliana et Gramdah : celle-ci joue Nahuk, Séí et Krimah.
 * Le bison reste (c'est le sujet) : sa porte se tire au dé quand l'annonce du tour 2 se ferme (BISON_CHARGE), et la
 * leçon prévoit ce dé. Les orbes restent aussi : leur tirage vient de la graine de la partie, pas des dés.
 */
import { getHero } from '../../engine/game.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, cell) => { const h = at(g, id); return h.x === cell.x && h.y === cell.y; };
const activated = (g, id) => !!at(g, id).activated;
const aim = (id, nom) => (a) => (a.targetId === id ? null : `Vise ${nom}.`);
const DUNES = [{ x: 10, y: 8 }, { x: 10, y: 9 }];
const dunes = (g) => g.map.obstacles.filter((o) => o.kind === 'dune').length;

export const lesson = {
  id: 'faction-kawap', faction: 'kawap', num: 'K', title: 'Le vent, le sable et le bison',
  summary: 'Un élément par tour, et le bison qui charge le centre : pousse l\'ennemi sur sa route.',
  learned: [
    'Harmonie élémentaire : Vent, Sable, Orage, Soleil, un élément par tour',
    'L\'élément renforce ses compétences : la Bourrasque du Vent pousse plus loin',
    'Le bison charge le centre de l\'arène à chaque tour : −2 PV et MOUV ÷ 2',
    'Séí : des dunes, puis une Tempête de sable qui les fait exploser',
  ],
  reward: { xp: 60, feat: 'Sur la route du bison' },
  rules: [],
  setup: {
    map: 'kawap',
    a: [{ nom: 'Nahuk', x: 5, y: 8 }, { nom: 'Séí', x: 3, y: 11, unlock: [2] }, { nom: 'Krimah', x: 3, y: 9 }],
    b: [{ nom: 'Duna', x: 7, y: 8 }, { nom: 'Groum', x: 13, y: 12 }],
  },
  steps: [
    {
      text: 'Les **Kawap** suivent l\'**Harmonie élémentaire** : un élément par tour. Tour 1 : le **Vent**. Tes Kawap ont **+1 MOUV**, et les compétences du vent sont **renforcées**.',
      next: true,
    },
    {
      text: 'Active **Nahuk** et lance **Bourrasque** (2 PE) sur la **case dorée** : une ligne de 3 cases qui repousse Duna. Avec le Vent, elle recule de **2 cases** au lieu d\'1.',
      goal: [{ x: 7, y: 8 }],
      allow: { ACTIVATE: 'A:Nahuk', USE_SKILL: (a) => (a.index === 3 && a.cell?.x === 7 && a.cell?.y === 8 ? null : 'Bourrasque, sur la case dorée.') },
      done: (g) => at(g, 'A:Nahuk').skillsUsed.includes(3),
    },
    {
      text: 'Duna glisse jusqu\'au **centre de l\'arène**, avec **−2 MOUV**. Retiens bien sa case. **Termine l\'activation** de Nahuk.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Nahuk') && g.currentPlayer === 'A',
    },
    {
      text: 'Active **Séí**. Il ne marche pas : il **se téléporte**, par-dessus tout. Va sur la **case dorée**.',
      goal: [{ x: 7, y: 10 }], allow: { ACTIVATE: 'A:Séí', MOVE: [{ x: 7, y: 10 }] }, done: (g) => on(g, 'A:Séí', { x: 7, y: 10 }),
    },
    {
      text: 'Lance **Dune** (1 PE) sur les deux **cases dorées** : deux dunes qui ferment la route de Duna vers son camp. Puis termine l\'activation.',
      goal: DUNES,
      allow: {
        USE_SKILL: (a) => (a.index === 1 && a.cells?.length === 2 && DUNES.every((c) => a.cells.some((d) => d.x === c.x && d.y === c.y)) ? null : 'Dune, sur les deux cases dorées.'),
        END_ACTIVATION: (a, g) => (dunes(g) ? null : 'Dresse d\'abord les deux dunes.'),
      },
      done: (g) => activated(g, 'A:Séí') && g.currentPlayer === 'A',
    },
    {
      text: 'Active **Krimah**, amène-le sur la **case dorée**, à côté de Séí, puis **termine** : le tour 1 s\'achève.',
      goal: [{ x: 6, y: 10 }],
      allow: { ACTIVATE: 'A:Krimah', MOVE: [{ x: 6, y: 10 }], END_ACTIVATION: (a, g) => (on(g, 'A:Krimah', { x: 6, y: 10 }) ? null : 'Va d\'abord sur la case dorée.') },
      done: (g) => g.tdj > 1,
    },
    {
      text: 'Tour 2 : le **bison** sort du toril ! Il charge **tout droit par le centre**, d\'une porte à celle d\'en face. Ferme l\'annonce et regarde.',
      allow: { BISON_CHARGE: true }, dice: { BISON_CHARGE: [1] }, done: (g) => !g.bisonPending,
    },
    {
      text: 'Il venait du nord : Duna était **sur sa route**. **−2 PV** (l\'armure ne protège pas d\'un esprit) et son **MOUV divisé par 2**. Nouvel élément : le **Sable**. Un ennemi qui commence son activation au contact d\'un Kawap a **−1 MOUV**.',
      next: true,
    },
    {
      text: 'Active **Séí** et lance **Tempête de sable** (3 PE) : Duna, à 2 cases, est **aveuglée**… et **chaque dune explose** : −1 PV par dune.',
      allow: { ACTIVATE: 'A:Séí', USE_SKILL: 2 }, done: (g) => at(g, 'A:Séí').skillsUsed.includes(2),
    },
    {
      text: 'Deux dunes, **−2 PV**. **Termine l\'activation** de Séí.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Séí') && g.currentPlayer === 'A',
    },
    {
      text: 'Active **Krimah**, va sur la **case dorée** au contact de Duna, et lance **Brise-armure** (3 PE) : toute son armure tombe jusqu\'à la fin du tour.',
      goal: [{ x: 8, y: 9 }],
      allow: { ACTIVATE: 'A:Krimah', MOVE: [{ x: 8, y: 9 }], USE_SKILL: (a) => (a.index === 1 && a.targetId === 'B:Duna' ? null : 'Brise-armure, sur Duna.') },
      done: (g) => at(g, 'A:Krimah').skillsUsed.includes(1),
    },
    {
      text: 'Plus d\'armure : chaque touche va aux PV. **Attaque** Duna (1 PE) !',
      allow: { MELEE: aim('B:Duna', 'Duna') }, dice: { MELEE: [6, 5, 5, 4, 1, 4, 2, 1] }, done: (g) => !!at(g, 'A:Krimah').attacked,
    },
    {
      text: '1 critique et 3 touches, 1 parade : **3 dégâts**, tous sur les PV. Bison, dunes, Krimah : Duna est passée de 17 à **10 PV**. L\'élément change à chaque tour, et le bison charge le centre à chaque tour : **pousse l\'ennemi sur sa route**.',
      next: true,
    },
  ],
};
