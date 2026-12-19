/**
 * Leçon de faction : les Drakko chez eux, sur les Terres de lave. Voir docs/cours/drakko.md.
 * Tout se joue au tour 1 : le centre est fermé (pics levés) et personne ne s'y tient. La leçon finit au début du
 * tour 2 (le centre s'ouvre, sans effet sur personne) ; elle ne va jamais au tour 3. Rien à couper.
 * Le combat a lieu sur l'île du nord-est, au bout de la grande passerelle.
 */
import { getHero } from '../../engine/game.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, c) => { const h = at(g, id); return h.x === c.x && h.y === c.y; };
const bleed = (g) => at(g, 'B:Hunapo').conditions.find((c) => c.nom === 'Saignement');

/** Malkhor s'envole au-dessus de la lave : la passerelle est fermée par Brakkar, à pied il n'y arrive pas. */
const MALKHOR_TO = { x: 12, y: 0 };
/** Mouza file dans sa fumée, loin de Hunapo. */
const MOUZA_TO = { x: 16, y: 1 };

export const lesson = {
  id: 'faction-drakko', faction: 'drakko', num: 'D', title: 'Pas de chance contre nous',
  summary: 'Aucun critique contre un Drakko, et les leurs comptent double : la Malédiction en meute.',
  learned: [
    'Aura protectrice : aucun critique contre un Drakko, les 6 deviennent de simples touches',
    'Étincelle (Mouza) critique sur 5+ ; Couverture émaillée (Brakkar) ignore l\'armure',
    'Malédiction : chaque critique d\'un Drakko ajoute une charge, jusqu\'à 3',
    'Chaque charge coûte 1 PV à la fin du tour, armure ou pas',
  ],
  reward: { xp: 60, feat: 'Malédiction en meute' },
  rules: ['etats'],
  setup: {
    map: 'drakko',
    a: [{ nom: 'Malkhor', x: 8, y: 2 }, { nom: 'Mouza', x: 14, y: 3 }, { nom: 'Brakkar', x: 12, y: 2 }],
    b: [{ nom: 'Hunapo', x: 13, y: 2 }, { nom: 'Aata', x: 14, y: 14 }],
  },
  enemy: (g) => {
    const active = g.activeHeroId && at(g, g.activeHeroId);
    if (!active) return { type: 'ACTIVATE', heroId: at(g, 'B:Hunapo').activated ? 'B:Aata' : 'B:Hunapo' };
    // Hunapo frappe Brakkar : deux 6… que l'Aura protectrice change en simples touches.
    // Dés : ATT 6, 6, 4, 2, 1 ; DEF de Brakkar 5 ; Brise-garde 2 (raté).
    if (active.id === 'B:Hunapo' && !active.attacked) return { type: 'MELEE', targetId: 'A:Brakkar', dice: [6, 6, 4, 2, 1, 5, 2] };
    return { type: 'END_ACTIVATION' };
  },
  steps: [
    {
      text: 'Les **Drakko**, démons de la lave, jouent chez eux. Leur règle : **Aura protectrice**. **Aucun critique** ne peut être fait contre un Drakko : les 6 de l\'ennemi deviennent de simples touches, que la défense peut parer.',
      next: true,
    },
    {
      text: 'Active **Malkhor**. **Ailes du démon** : il **vole**, par-dessus la lave et les héros. Brakkar bouche la passerelle ? Survole-le : pose-toi sur la **case dorée**.',
      goal: [MALKHOR_TO], allow: { ACTIVATE: 'A:Malkhor', MOVE: [MALKHOR_TO] }, done: (g) => on(g, 'A:Malkhor', MALKHOR_TO),
    },
    {
      text: 'Lance **Malédiction** sur Hunapo, choix **Saignement** (2 PE). Jusqu\'à la fin du tour, **chaque critique d\'un Drakko** sur lui ajoute **une charge**. Puis **termine l\'activation**.',
      allow: {
        USE_SKILL: (a) => (a.index === 2 && a.variant === 1 && a.targetId === 'B:Hunapo' ? null : 'Malédiction, choix Saignement, sur Hunapo.'),
        END_ACTIVATION: (a, g) => (bleed(g) ? null : 'Lance d\'abord la Malédiction.'),
      },
      done: (g) => at(g, 'B:Hunapo').activated,
    },
    {
      text: 'Hunapo a frappé Brakkar avec **deux 6**… mais l\'**Aura protectrice** en a fait de simples touches : Brakkar en pare une, son **armure** prend le reste. Pas de critique, donc pas de **Regain victorieux** pour le Nalga.',
      next: true,
    },
    {
      text: 'Active **Mouza** et **attaque** Hunapo. **Étincelle** : ses dés font un **critique sur 5+**, tout le temps.',
      allow: { ACTIVATE: 'A:Mouza', MELEE: true }, dice: { MELEE: [6, 4, 3, 1, 4, 2, 1] },
      done: (g) => !!at(g, 'A:Mouza').attacked,
    },
    {
      text: 'Un critique : la Malédiction ajoute **une charge**, saignement ×2. Maintenant **Nuage de poudre** (2 PE) : Mouza quitte le corps à corps, devient **invisible** et gagne **+2 MOUV**. File sur la **case dorée**, puis termine.',
      goal: [MOUZA_TO],
      allow: {
        USE_SKILL: 4,
        MOVE: (a, g) => (!at(g, 'A:Mouza').skillsUsed.includes(4) ? 'Lance d\'abord Nuage de poudre.' : a.x === MOUZA_TO.x && a.y === MOUZA_TO.y ? null : 'Vise la case dorée.'),
        END_ACTIVATION: (a, g) => (on(g, 'A:Mouza', MOUZA_TO) ? null : 'Va d\'abord sur la case dorée.'),
      },
      done: (g) => at(g, 'A:Mouza').activated,
    },
    {
      text: 'Aata a passé son tour. À **Brakkar** : active-le et **attaque** Hunapo. **Couverture émaillée** : au corps à corps, il **ignore l\'armure**. Les 10 points d\'armure du Nalga ne servent à rien.',
      allow: { ACTIVATE: 'A:Brakkar', MELEE: true }, dice: { MELEE: [6, 5, 5, 4, 2, 1, 5, 3, 1] },
      done: (g) => !!at(g, 'A:Brakkar').attacked,
    },
    {
      text: '**3 dégâts** droit dans les PV. Et son critique ajoute une charge : **saignement ×3**, le plafond. Chaque charge coûtera **1 PV** à la fin du tour. **Termine l\'activation** : le tour s\'achève.',
      allow: { END_ACTIVATION: true }, done: (g) => g.tdj > 1,
    },
    {
      text: 'Fin du tour : **trois charges**, **−3 PV** pour Hunapo. Le **combo des Drakko** : maudire d\'abord, puis frapper avec ceux qui critiquent souvent. Et en face, pas de critique contre vous : jouez **au contact** sans crainte.',
      next: true,
    },
  ],
};
