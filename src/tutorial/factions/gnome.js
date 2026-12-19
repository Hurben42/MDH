/**
 * Leçon de faction : les Gnomes chez eux, dans le Hangar à vapeur. Voir docs/cours/gnome.md.
 * La chaîne de montage est coupée (pas de trappes annoncées au tour 1, pas de livraison de caisses au tour 2 : l'objet
 * d'une caisse est tiré au hasard). Le Cycle des saisons des Elfes (printemps, soins +1 PV) ne change rien ici.
 * L'Établi commence le tour 1 avec 1 rouage ; la leçon finit au début du tour 2, quand il en regagne un.
 *
 * L'écran n'a pas encore de commande pour l'Établi (aucun bouton n'envoie l'action BENCH, aucun compteur de rouages) :
 * l'étape « Réparation » est prête (REPAIR_STEP, jouée par le test) mais n'entre dans la leçon qu'avec ETABLI_UI.
 */
import { getHero } from '../../engine/game.js';
import { cogsOf } from '../../engine/factions.js';

const at = (g, id) => getHero(g, id);
const has = (g, id, nom) => at(g, id).conditions.some((c) => c.nom === nom);

/** L'écran sait-il dépenser les rouages de l'Établi ? À passer à true quand la barre d'action aura ses boutons. */
const ETABLI_UI = false;

/** Berim répare son armure : 1 rouage, 0 PE. */
export const REPAIR_STEP = {
  text: 'Active **Berim** et choisis **Réparation** dans l\'Établi (**1 rouage**, 0 PE) : **+2 ARMURE**. Elle met aussi fin à l\'Immobilisation, sur lui ou sur un Gnome au contact.',
  allow: { ACTIVATE: 'A:Berim', BENCH: (a) => (a.use === 'reparation' && (a.targetId ?? 'A:Berim') === 'A:Berim' ? null : 'Réparation, sur Berim.') },
  done: (g) => cogsOf(g, 'A') === 0,
};

export const lesson = {
  id: 'faction-gnome', faction: 'gnome', num: 'G', title: 'Faites-les venir',
  summary: 'Les Gnomes sont lents : Zefyn amène l\'ennemi à eux, l\'Établi répare, et le piège se referme.',
  learned: [
    'L\'Établi : des rouages (3 au plus), +1 par tour, dépensés sans PE pendant l\'activation d\'un Gnome',
    'Réparation (1 rouage) : +2 ARMURE et fin d\'Immobilisation ; Surrégime (2) ; Remise à neuf (3) : +2 PE',
    'Échange (Zefyn) : un ennemi à 3 cases change de place avec lui et arrive engagé avec vos Gnomes',
    'Double lame (Duna) relance deux dés ratés ; Rage au ventre (Berim) : +1 DMG par critique',
  ],
  reward: { xp: 60, feat: 'Échange piégé' },
  rules: ['engagement'],
  setup: {
    map: 'hangar', mapPatch: { crates: false },
    a: [{ nom: 'Zefyn', x: 5, y: 8 }, { nom: 'Duna', x: 4, y: 8 }, { nom: 'Berim', x: 4, y: 9 }],
    b: [{ nom: 'Galmir', x: 8, y: 8 }, { nom: 'Nerdaël', x: 13, y: 10 }],
  },
  enemy: (g) => {
    const active = g.activeHeroId && at(g, g.activeHeroId);
    // Nerdaël joue d'abord (elle reste loin : pas d'Aura naturelle pour Galmir), puis Galmir, pris au piège.
    if (!active) return { type: 'ACTIVATE', heroId: at(g, 'B:Nerdaël').activated ? 'B:Galmir' : 'B:Nerdaël' };
    // Galmir, immobilisé et engagé, frappe Berim au corps à corps. Dés : ATT 5, 4, 4 ; DEF de Berim 3, 1 ;
    // Encaisseur de Berim 2 (raté).
    if (active.id === 'B:Galmir' && !active.attacked) return { type: 'MELEE', targetId: 'A:Berim', dice: [5, 4, 4, 3, 1, 2] };
    return { type: 'END_ACTIVATION' };
  },
  steps: [
    {
      text: 'Les **Gnomes**, bricoleurs à vapeur, jouent chez eux. Leur règle : l\'**Établi**. Une réserve de **rouages** (3 au plus, **+1 à chaque tour**) qu\'un Gnome dépense **sans PE** pendant son activation. Tu commences avec **1 rouage**.',
      next: true,
    },
    {
      text: 'Nos Gnomes sont **lents** : faisons venir l\'ennemi. Active **Zefyn** et lance **Échange** sur **Galmir** (3 PE sur un ennemi). Ils changent de place, sans jet. Puis **termine l\'activation**.',
      allow: {
        ACTIVATE: 'A:Zefyn',
        USE_SKILL: (a) => (a.index === 1 && a.targetId === 'B:Galmir' ? null : 'Échange, sur Galmir.'),
        END_ACTIVATION: (a, g) => (at(g, 'A:Zefyn').skillsUsed.includes(1) ? null : 'Lance d\'abord l\'Échange.'),
      },
      done: (g) => at(g, 'B:Nerdaël').activated,
    },
    {
      text: 'Galmir, le chasseur, est tombé **entre Duna et Berim** : il arrive **engagé** avec les deux. Au contact, plus question de tirer tranquille. Nerdaël, elle, est restée loin.',
      next: true,
    },
    {
      text: 'Active **Duna** et lance **Droit dans les yeux** sur Galmir (1 PE) : il est **immobilisé**.',
      allow: { ACTIVATE: 'A:Duna', USE_SKILL: (a) => (a.index === 2 && a.targetId === 'B:Galmir' ? null : 'Droit dans les yeux, sur Galmir.') },
      done: (g) => has(g, 'B:Galmir', 'Immobilisation'),
    },
    {
      text: 'Maintenant **attaque** Galmir. **Double lame** : Duna relance **deux dés ratés**, tout seuls. Puis **termine l\'activation**.',
      allow: { MELEE: true, END_ACTIVATION: (a, g) => (at(g, 'A:Duna').attacked ? null : 'Attaque d\'abord Galmir.') },
      // ATT 6, 4, 2, 1 ; Double lame relance le 2 et le 1 : 5, 3 ; DEF de Galmir 4, 2, 1.
      dice: { MELEE: [6, 4, 2, 1, 5, 3, 4, 2, 1] },
      done: (g) => at(g, 'B:Galmir').activated,
    },
    {
      text: ETABLI_UI
        ? 'Galmir, coincé, a frappé Berim : son **armure** a tout pris (6 → 3). C\'est le moment de l\'**Établi**.'
        : 'Galmir, coincé, a frappé Berim : son **armure** a tout pris (6 → 3). L\'**Établi** la remet en état : **Réparation**, 1 rouage, **+2 ARMURE**, sans PE.',
      next: true,
    },
    ...(ETABLI_UI ? [REPAIR_STEP] : []),
    {
      text: `Le combo, pour finir : ${ETABLI_UI ? '' : 'active **Berim**, '}lance **Coup de tête** (2 PE, −1 PV et saignement), puis **attaque** Galmir. **Rage au ventre** : chaque critique fait **+1 DMG**.`,
      allow: {
        ACTIVATE: 'A:Berim',
        USE_SKILL: (a) => (a.index === 2 && a.targetId === 'B:Galmir' ? null : 'Coup de tête, sur Galmir.'),
        MELEE: (a, g) => (at(g, 'A:Berim').skillsUsed.includes(2) ? null : 'D\'abord le Coup de tête.'),
      },
      dice: { MELEE: [6, 6, 3, 4, 2, 1] },
      done: (g) => !!at(g, 'A:Berim').attacked,
    },
    {
      text: 'Deux critiques imparables, **+2 de Rage** : **4 dégâts**. **Termine l\'activation** : le tour s\'achève.',
      allow: { END_ACTIVATION: true }, done: (g) => g.tdj > 1,
    },
    {
      text: 'Fin du tour : Galmir saigne (−1 PV), et l\'Établi regagne **1 rouage**. À retenir : les Gnomes ne courent pas après l\'ennemi, ils le **font venir** (Échange, Grappin), puis le tiennent. Et chaque rouage, c\'est une action **gratuite**.',
      next: true,
    },
  ],
};
