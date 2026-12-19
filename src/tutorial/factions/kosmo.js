/**
 * Leçon de faction : les Kosmo chez eux, dans la Verrière des constellations. Voir docs/cours/kosmo.md.
 * Tour 1 (nouvelle lune) : la pluie de météorites ne tombe qu'à partir du tour 2, la leçon finit avant ; on la coupe
 * quand même, par sûreté.
 */
import { getHero } from '../../engine/game.js';
import { starsOf } from '../../engine/kosmo.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, c) => { const h = at(g, id); return h.x === c.x && h.y === c.y; };
const stars = (g) => starsOf(g, 'A');
const starOn = (g, c) => stars(g).some((o) => o.x === c.x && o.y === c.y);
/** Compétence `index` sur la case `c` (pose d'étoile). */
const castOn = (index, c) => (a) => (a.index === index && a.cell?.x === c.x && a.cell?.y === c.y ? null : 'Vise la case dorée.');

const LYRE_1 = { x: 8, y: 7 }, LYRE_2 = { x: 8, y: 11 }, CHIEN = { x: 6, y: 13 };
const THORAK_TO = { x: 8, y: 10 };

export const lesson = {
  id: 'faction-kosmo', faction: 'kosmo', num: 'K', title: 'Les Kosmo sous leur verrière',
  summary: 'Poser des étoiles, tisser un ciel, ouvrir un portail et tirer de l\'étoile.',
  learned: [
    'Chaque Kosmo pose son étoile ; toutes les étoiles se relient par des traits',
    'Le ciel étoilé : +1 MOUV, puis +1D SORT, puis +1D ATT, et l\'inverse pour l\'ennemi',
    'Un ennemi qui franchit un trait perd 1 PV',
    'Portail, puis Œil d\'aigle : tirer de très loin depuis une étoile',
  ],
  reward: { xp: 60, feat: 'Tisseur de constellations' },
  rules: [],
  setup: {
    map: 'kosmo', mapPatch: { meteors: false },
    a: [{ nom: 'Vega', x: 5, y: 9 }, { nom: 'Sirius', x: 4, y: 12 }, { nom: 'Altaïr', x: 5, y: 13 }],
    b: [{ nom: 'Thorak', x: 11, y: 9 }, { nom: 'Baldur', x: 15, y: 6 }],
  },
  enemy: (g) => {
    const active = g.activeHeroId && at(g, g.activeHeroId);
    // Thorak fonce vers Vega et s'arrête sur le trait ; Baldur, trop loin pour viser Altaïr, attend.
    if (!active) {
      const t = at(g, 'B:Thorak');
      return { type: 'ACTIVATE', heroId: t.activated ? 'B:Baldur' : 'B:Thorak' };
    }
    if (active.id === 'B:Thorak' && !active.moved) return { type: 'MOVE', ...THORAK_TO };
    return { type: 'END_ACTIVATION' };
  },
  steps: [
    {
      text: 'Les **Kosmo**, êtres de nuit étoilée, jouent chez eux. Leur force : les **étoiles**. Chaque Kosmo pose la sienne au sol ; toutes les étoiles de l\'équipe se relient par des **traits** de lumière.',
      next: true,
    },
    {
      text: 'Le bloc de la **lune** change à chaque tour. Ce tour : **nouvelle lune**, un Kosmo ne peut pas être visé à **plus de 4 cases**. Plus il y a d\'étoiles, plus le **ciel étoilé** est fort : 1 étoile, +1 MOUV ; 2, +1D de SORT ; 3, +1D d\'ATT. Pour l\'ennemi, c\'est l\'inverse.',
      spot: ['.team-panel.team-A .tg-kosmo'], next: true,
    },
    {
      text: 'Active **Vega**. **Carte du ciel** : elle garde **deux étoiles**. Lance **Étoile de la Lyre** sur la **case dorée**.',
      goal: [LYRE_1], allow: { ACTIVATE: 'A:Vega', USE_SKILL: castOn(1, LYRE_1) }, done: (g) => starOn(g, LYRE_1),
    },
    {
      text: 'Une étoile. Relance **Étoile de la Lyre**, sur l\'autre **case dorée** : un **trait** relie les deux étoiles.',
      goal: [LYRE_2], allow: { USE_SKILL: castOn(1, LYRE_2) }, done: (g) => starOn(g, LYRE_2),
    },
    {
      text: 'Le **ciel étoilé** s\'allume autour des étoiles et du trait : avec deux étoiles, un allié qui s\'y tient gagne **+1 MOUV** et **+1D de SORT**. **Termine son activation** et regarde Thorak.',
      allow: { END_ACTIVATION: true }, done: (g) => at(g, 'B:Thorak').activated,
    },
    {
      text: 'Thorak a marché sur le trait : **Trait franchi**, **−1 PV**. Et il est dans le **ciel adverse** : −1 MOUV, −1D de SORT tant qu\'il y reste.',
      next: true,
    },
    {
      text: 'Active **Sirius** et pose **Étoile du Grand Chien** sur la **case dorée**. Trois étoiles : le triangle se ferme, et le palier **+1D d\'ATT** s\'ajoute.',
      goal: [CHIEN], allow: { ACTIVATE: 'A:Sirius', USE_SKILL: castOn(1, CHIEN) }, done: (g) => starOn(g, CHIEN),
    },
    {
      text: 'Le **Portail** : Sirius envoie un allié d\'une étoile à une autre. Lance-le sur **Altaïr**, à côté de l\'étoile du Grand Chien, et fais-le sortir **sur l\'étoile de Vega** (case dorée). **Passeur** : +1D en défense et +1 MOUV.',
      goal: [LYRE_1],
      allow: { USE_SKILL: (a) => (a.index === 2 && a.targetId === 'A:Altaïr' && a.cell2?.x === LYRE_1.x && a.cell2?.y === LYRE_1.y ? null : 'Portail sur Altaïr, vers la case dorée.') },
      done: (g) => on(g, 'A:Altaïr', LYRE_1),
    },
    {
      text: '**Termine l\'activation** de Sirius. Baldur, le tireur nain, voit Altaïr à 7 cases : trop loin pour sa portée, et la nouvelle lune le cache à plus de 4 cases.',
      allow: { END_ACTIVATION: true }, done: (g) => at(g, 'B:Baldur').activated,
    },
    {
      text: 'Le combo. Active **Altaïr** : debout **sur une étoile**, **Œil d\'aigle** lui donne **+2 de portée** (8 cases). Dans le ciel à trois étoiles, il tire avec **+1D**. **Tire sur Baldur**.',
      allow: { ACTIVATE: 'A:Altaïr', RANGED: (a) => (a.targetId === 'B:Baldur' ? null : 'Vise Baldur.') },
      dice: { RANGED: [6, 6, 5, 4, 2, 1, 3, 2, 1, 1] },
      done: (g) => at(g, 'A:Altaïr').attacked,
    },
    {
      text: '**6 dés** : 5 de TIR et 1 du ciel. Baldur perd son armure et **2 PV**, sans pouvoir répondre. **Termine l\'activation** d\'Altaïr.',
      allow: { END_ACTIVATION: true }, done: (g) => g.tdj > 1 || at(g, 'A:Altaïr').activated,
    },
    {
      text: 'À retenir : une étoile seule ne gêne personne, **trois étoiles changent le plateau**. Pose-les tôt, relie-les entre tes héros, et tire de l\'étoile. Au tour suivant, la **lune croissante** rend les étoiles **gratuites**.',
      next: true,
    },
  ],
};
