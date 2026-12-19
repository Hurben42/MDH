/**
 * Leçon de faction : les Qomirs chez eux, dans la Citadelle du Soleil. Voir docs/cours/qomirs.md.
 * Deux tours de jeu. L'offrande au Soleil de l'arène est gardée : à la fin du tour 1, l'adversaire donne l'énergie
 * (`enemyCleanup`) et l'élève verse le sang de Tuta (`offering` : la fenêtre de fin de tour attend son offrande).
 */
import { getHero, offeringDue } from '../../engine/game.js';
import { knotsOf } from '../../engine/qomirs.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, c) => { const h = at(g, id); return h.x === c.x && h.y === c.y; };
const knots = (g, id) => knotsOf(at(g, id)).join('');
const moveTo = (c) => (a) => (a.x === c.x && a.y === c.y ? null : 'Vise la case dorée.');

const TUTA_1 = { x: 6, y: 11 }, YUPANKI_TO = { x: 9, y: 9 }, TUTA_2 = { x: 10, y: 10 };

export const lesson = {
  id: 'faction-qomirs', faction: 'qomirs', num: 'Q', title: 'Les Qomirs à la Citadelle',
  summary: 'Nouer son quipu : trois nœuds dans le bon ordre font une offrande.',
  learned: [
    'Marcher noue un nœud vert, attaquer un rouge, une compétence un bleu',
    'Trois nœuds dans le bon ordre : l\'offrande renforce l\'action qui les ferme',
    'Le quipu se garde d\'un tour à l\'autre : une offrande se prépare',
    'Killari verse son sang : un nœud rouge et +2D pour l\'allié',
    'Offrande au Soleil : le sang d\'un héros (−2 PV, +1D) ou 1 PE',
  ],
  reward: { xp: 60, feat: 'Nœud du Soleil' },
  rules: [],
  setup: {
    map: 'qomirs',
    a: [{ nom: 'Yupanki', x: 9, y: 6 }, { nom: 'Tuta', x: 2, y: 12 }, { nom: 'Killari', x: 5, y: 10 }],
    b: [{ nom: 'Thorak', x: 10, y: 9 }, { nom: 'Bromm', x: 8, y: 9 }],
  },
  // L'élève fait son offrande au Soleil lui-même ; l'adversaire, lui, donne l'énergie.
  offering: true,
  enemyCleanup: (g) => (offeringDue(g, 'B') ? { type: 'OFFER', team: 'B', kind: 'pe' } : null),
  enemy: (g) => {
    const active = g.activeHeroId && at(g, g.activeHeroId);
    // Bromm attend ; Thorak riposte sur Yupanki, sans le repousser.
    if (!active) return { type: 'ACTIVATE', heroId: at(g, 'B:Bromm').activated ? 'B:Thorak' : 'B:Bromm' };
    if (active.id === 'B:Thorak' && !active.attacked && on(g, 'A:Yupanki', YUPANKI_TO)) {
      return { type: 'MELEE', targetId: 'A:Yupanki', dice: [6, 5, 4, 2, 1, 1, 1, 5, 2, 1, 1] };
    }
    return { type: 'END_ACTIVATION' };
  },
  steps: [
    {
      text: 'Les **Qomirs**, faune albinos des Andes, jouent chez eux. Chacun tient un **quipu**, une cordelette à nœuds. **Marcher** noue un nœud **vert**, **attaquer** un **rouge**, une **compétence** un **bleu**.',
      spot: ['.tg-quipu'], next: true,
    },
    {
      text: 'Les **trois derniers nœuds** forment parfois une **offrande** : elle renforce l\'action qui noue le troisième, puis les trois se dénouent. Le quipu se garde **d\'un tour à l\'autre**.',
      spot: ['.tg-quipu'], next: true,
    },
    {
      text: 'Active **Tuta** et marche jusqu\'à la **case dorée**. Rien d\'autre : un premier nœud **vert**.',
      goal: [TUTA_1], allow: { ACTIVATE: 'A:Tuta', MOVE: moveTo(TUTA_1) }, done: (g) => on(g, 'A:Tuta', TUTA_1),
    },
    {
      text: '**Termine l\'activation** de Tuta. Bromm, en face, attend.',
      allow: { END_ACTIVATION: true }, done: (g) => at(g, 'B:Bromm').activated,
    },
    {
      text: 'Une offrande en une activation. Active **Yupanki** et marche sur la **case dorée**, entre Bromm et Thorak : un nœud **vert**.',
      goal: [YUPANKI_TO], allow: { ACTIVATE: 'A:Yupanki', MOVE: moveTo(YUPANKI_TO) }, done: (g) => on(g, 'A:Yupanki', YUPANKI_TO),
    },
    {
      text: 'Lance **Fil rouge** et choisis **Rouge** : son dernier nœud vert devient **rouge**, puis la compétence noue un **bleu**. Rouge, bleu… il manque un rouge pour **Les Lames d\'Inti**.',
      allow: { USE_SKILL: (a) => (a.index === 2 && a.variant === 0 ? null : 'Fil rouge, couleur Rouge.') },
      done: (g) => knots(g, 'A:Yupanki') === 'RB',
    },
    {
      text: '**Attaque Thorak** : le nœud rouge ferme l\'offrande, **+2D**. Et **Tumis jumeaux** : sa seconde lame frappe aussi **Bromm**, juste derrière lui.',
      allow: { MELEE: (a) => (a.targetId === 'B:Thorak' ? null : 'Attaque Thorak.') },
      dice: { MELEE: [6, 6, 6, 5, 4, 4, 1, 3, 1, 6, 6, 5, 2, 1, 3, 1, 1] },
      done: (g) => at(g, 'A:Yupanki').attacked,
    },
    {
      text: '**Termine l\'activation** de Yupanki. Thorak riposte : il frappe sans repousser. Un ennemi qui **repousse** un Qomir lui fait perdre son **dernier nœud**.',
      allow: { END_ACTIVATION: true }, done: (g) => at(g, 'B:Thorak').activated,
    },
    {
      text: 'Le sang de Killari. Active **Killari** et lance **Libation** sur **Tuta** (1 PE et **1 PV** de Killari). **Sang versé** : Tuta noue un nœud **rouge**, et sa prochaine attaque lance **+2D**.',
      allow: { ACTIVATE: 'A:Killari', USE_SKILL: (a) => (a.index === 2 && a.targetId === 'A:Tuta' ? null : 'Libation sur Tuta.') },
      done: (g) => knots(g, 'A:Tuta') === 'VR',
    },
    {
      text: 'Le quipu de Tuta : **vert, rouge**. Il attend un **vert** pour **Nuit sans lune**. **Termine l\'activation** de Killari : le tour s\'achève.',
      allow: { END_ACTIVATION: true }, done: (g) => g.phase === 'CLEANUP' || g.tdj > 1,
    },
    {
      text: 'Fin du tour à la Citadelle : l\'**offrande au Soleil**, obligatoire. Le sang d\'un héros (**−2 PV**, et **+1D** à sa prochaine attaque) ou **1 PE** du tour suivant. L\'adversaire a donné l\'énergie. Toi, **offre le sang de Tuta** : **Béni par Inti**.',
      allow: { OFFER: (a) => (a.team === 'A' && a.kind === 'sang' && a.heroId === 'A:Tuta' ? null : 'Offre le sang de Tuta.') },
      done: (g) => !!g.offering?.A || g.tdj > 1,
    },
    {
      text: 'Tour 2. Active **Tuta** et marche sur la **case dorée** : le nœud vert ferme **Nuit sans lune**, **+2D** à sa prochaine attaque.',
      goal: [TUTA_2], allow: { ACTIVATE: 'A:Tuta', MOVE: moveTo(TUTA_2) }, done: (g) => on(g, 'A:Tuta', TUTA_2),
    },
    {
      text: 'Le puma frappe : **attaque Thorak**. 5 dés d\'ATT, +2D de la Libation, +1D du Soleil, +2D de la Nuit sans lune : **10 dés**.',
      allow: { MELEE: (a) => (a.targetId === 'B:Thorak' ? null : 'Attaque Thorak.') },
      dice: { MELEE: [6, 6, 6, 5, 5, 4, 4, 3, 2, 1, 5, 2] },
      done: (g) => at(g, 'A:Tuta').attacked,
    },
    {
      text: 'À retenir : **trois nœuds dans le bon ordre**, c\'est une offrande gratuite. Prépare-la sur deux tours, et garde tes héros **loin des poussées**. Et à chaque fin de tour, choisis bien ton **offrande au Soleil** : du sang pour le héros qui va frapper, de l\'énergie sinon.',
      next: true,
    },
  ],
};
