/**
 * Leçon de faction : les Dévians chez eux, sur le Lac givré. Voir docs/cours/devian.md.
 * La Tempête des glaces est coupée (elle tomberait au début du tour 2, au hasard). L'Harmonie élémentaire des Kawaps
 * joue normalement : tour 1 Vent (+1 MOUV pour Bawal), tour 2 Sable.
 * Le combat a lieu au sud-est de l'épave ; Grim se tient sur le côté, pour qu'Hönur (imposant) ne lui cache pas Bawal.
 */
import { getHero } from '../../engine/game.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, c) => { const h = at(g, id); return h.x === c.x && h.y === c.y; };
const frost = (g) => (g.glyphs ?? []).find((x) => x.frost && x.team === 'A');

const BAWAL = { x: 11, y: 10 };
/** Snaer marche au contact de Bawal… */
const SNAER_TO = { x: 12, y: 11 };
/** … puis s'en va par Patte de velours. */
const SNAER_OUT = { x: 14, y: 14 };

export const lesson = {
  id: 'faction-devian', faction: 'dévian', num: 'Dé', title: 'Le froid ralentit tout',
  summary: 'Chaque critique contre un Dévian gèle son auteur ; la Plaque de givre et les Crocs finissent de le figer.',
  learned: [
    'Engelure : l\'ennemi qui fait un critique sur un Dévian perd 1 MOUV par critique',
    'Plaque de givre : 2 × 2 cases, −2 MOUV à l\'ennemi dessus, jusqu\'à la fin du tour suivant (1 PE, une par armée et par tour)',
    'Œil de Skuld (Grim) : chaque attaque contre la cible relance un dé raté',
    'Patte de velours (Snaer) : un critique, et il s\'en va gratuitement, souvent invisible',
  ],
  reward: { xp: 60, feat: 'Pris dans la glace' },
  rules: ['bonus-malus'],
  setup: {
    map: 'devian', mapPatch: { iceStorm: false },
    a: [{ nom: 'Hönur', x: 11, y: 11 }, { nom: 'Grim', x: 7, y: 10 }, { nom: 'Snaer', x: 12, y: 14 }],
    b: [{ nom: 'Bawal', ...BAWAL }, { nom: 'Gramdah', x: 14, y: 4 }],
  },
  enemy: (g) => {
    const active = g.activeHeroId && at(g, g.activeHeroId);
    if (!active) return { type: 'ACTIVATE', heroId: at(g, 'B:Bawal').activated ? 'B:Gramdah' : 'B:Bawal' };
    // Tour 1 : Bawal frappe Hönur, deux critiques. Dés : ATT 6, 6, 4, 3, 1 ; DEF d'Hönur 5, 2, 1 ;
    // Encaisseur d'Hönur 1 (raté) ; Brise-garde de Bawal 2 (raté).
    if (active.id === 'B:Bawal' && g.tdj === 1 && !active.attacked) return { type: 'MELEE', targetId: 'A:Hönur', dice: [6, 6, 4, 3, 1, 5, 2, 1, 1, 2] };
    return { type: 'END_ACTIVATION' };
  },
  steps: [
    {
      text: 'Les **Dévians**, guerriers du Nord, jouent chez eux, sur le lac gelé. Leur règle : l\'**Engelure**. L\'ennemi qui fait un **critique** sur un Dévian perd **1 MOUV par critique**, jusqu\'à la fin du tour. Ici, on ne fuit pas un Dévian : on s\'y colle.',
      next: true,
    },
    {
      text: 'Active **Grim**. Son œil rouge lit l\'avenir : lance **Œil de Skuld** sur **Bawal** (2 PE). Jusqu\'à la fin du tour, **chaque attaque contre lui relance un dé raté**. Puis **termine l\'activation**.',
      allow: {
        ACTIVATE: 'A:Grim',
        USE_SKILL: (a) => (a.index === 1 && a.targetId === 'B:Bawal' ? null : 'Œil de Skuld, sur Bawal.'),
        END_ACTIVATION: (a, g) => (at(g, 'B:Bawal').foreseen === g.tdj ? null : 'Lance d\'abord l\'Œil de Skuld.'),
      },
      done: (g) => at(g, 'B:Bawal').activated,
    },
    {
      text: 'Bawal a frappé Hönur : **deux critiques**, l\'armure a tenu. Mais regarde sa MOUV : **Engelure −2**. Avec le Vent des Kawaps (+1), il ne lui reste que **2 cases**.',
      next: true,
    },
    {
      text: 'Active **Hönur** et pose la **Plaque de givre** (1 PE) **sous Bawal** (case dorée). C\'est la compétence de **toute l\'armée** : une fois par tour, n\'importe quel Dévian peut la lancer. L\'ennemi dessus perd **2 MOUV**. Puis **termine**.',
      goal: [BAWAL],
      allow: {
        ACTIVATE: 'A:Hönur',
        USE_SKILL: (a) => (a.index === 5 && a.cell?.x === BAWAL.x && a.cell?.y === BAWAL.y ? null : 'Plaque de givre, sur la case dorée.'),
        END_ACTIVATION: (a, g) => (frost(g) ? null : 'Pose d\'abord la Plaque de givre.'),
      },
      done: (g) => at(g, 'B:Gramdah').activated,
    },
    {
      text: 'Bawal est à **0 MOUV**. Active **Snaer**, amène-le sur la **case dorée**, au contact de Bawal, et lance **Crocs de givre** (2 PE) : une attaque, et encore **−2 MOUV**. L\'Œil de Skuld relancera son dé raté.',
      goal: [SNAER_TO],
      allow: {
        ACTIVATE: 'A:Snaer', MOVE: [SNAER_TO],
        USE_SKILL: (a, g) => (a.index !== 1 || a.targetId !== 'B:Bawal' ? 'Crocs de givre, sur Bawal.' : on(g, 'A:Snaer', SNAER_TO) ? null : 'Va d\'abord sur la case dorée.'),
      },
      // Insaisissable de Bawal 2 (raté) ; ATT 5, 4, 3, 2, 1, Skuld relance le 3 : 6 ; DEF de Bawal 3, 2, 1 ;
      // Patte de velours 5 (invisible).
      dice: { USE_SKILL: [2, 5, 4, 3, 2, 1, 6, 3, 2, 1, 5] },
      done: (g) => at(g, 'A:Snaer').skillsUsed.includes(1),
    },
    {
      text: 'Un **critique**, grâce à la relance : **Patte de velours** ! Snaer devient **invisible** et se **désengage gratuitement** de toute sa MOUV. File sur la **case dorée**, puis **termine** : le tour s\'achève.',
      goal: [SNAER_OUT],
      allow: { MOVE: [SNAER_OUT], END_ACTIVATION: (a, g) => (on(g, 'A:Snaer', SNAER_OUT) ? null : 'Va d\'abord sur la case dorée.') },
      done: (g) => g.tdj > 1,
    },
    {
      text: '**Tour 2**. La Plaque tient encore, et Bawal y commence son tour. Active **Grim** et **termine** aussitôt son activation : regarde Bawal.',
      allow: { ACTIVATE: 'A:Grim', END_ACTIVATION: true }, done: (g) => g.tdj > 1 && at(g, 'B:Bawal').activated,
    },
    {
      text: 'Bawal n\'a **pas pu bouger** : la Plaque lui prend 2 MOUV, les Crocs encore 2. Le combo des Dévians : **ralentir d\'abord** (Engelure, Plaque, Crocs), puis frapper celui qui ne peut plus fuir.',
      next: true,
    },
  ],
};
