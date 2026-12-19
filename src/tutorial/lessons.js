/**
 * Leçons du didacticiel (V1 : leçons 0 à 5). Voir docs/plan-didacticiel.md.
 *
 * Une leçon : { id, num, title, summary, learned (bilan de fin), reward ({ xp, feat } : XP de compte et haut fait),
 *   rules (sections du Livre des règles), setup (voir setup.js), steps, enemy? }
 * Une étape :
 *   text   consigne affichée dans le bandeau (**gras** permis)
 *   goal   cases dorées sur le plateau : [{ x, y }]
 *   next   étape de lecture : bouton « Suivant »
 *   free   toutes les actions sont permises
 *   allow  actions permises : { TYPE: true | 'id du héros' | [cases] | n° de compétence | (action, game) => message|null }
 *   done   (game) => vrai quand l'étape est réussie
 *   dice   dés prévus par type d'action de l'élève : { MELEE: [6, 5, …] }
 *   spot   éléments de l'interface mis en lumière (sélecteurs CSS)
 *   watch  geste dans l'interface (ouvrir une fiche, tourner la vue…) : () => valeur lue à l'écran ; l'étape passe
 *          quand elle change (et, avec `until(valeur)`, quand elle remplit la condition)
 * `enemy(game)` : action de l'adversaire quand c'est à lui de jouer (par défaut, il active un héros et passe).
 * `enemyCleanup(game)` : son action dans la fenêtre de fin de tour (offrande au Soleil…) ; `offering: true` : la leçon
 *   attend l'offrande de l'élève (étape qui permet OFFER) avant de fermer le tour.
 */
import { getHero } from '../engine/game.js';
import { diagDistance } from '../engine/grid.js';

const at = (g, id) => getHero(g, id);

/**
 * Lectures de l'écran pour les étapes `watch` (tour de l'interface) : l'étape passe quand la valeur change.
 * Hors navigateur (tests), elles rendent null.
 */
const ui = {
  has: (sel) => () => (typeof document === 'undefined' ? null : !!document.querySelector(sel)),
  attr: (sel, name) => () => (typeof document === 'undefined' ? null : document.querySelector(sel)?.getAttribute(name) ?? null),
};
const on = (g, id, cell) => { const h = at(g, id); return h.x === cell.x && h.y === cell.y; };
const activated = (g, id) => !!at(g, id).activated;
/** Héros de l'élève qui ont fini leur activation pendant ce tour de jeu. */
const doneA = (g) => g.heroes.filter((h) => h.team === 'A' && h.activated && h.alive).length;

export const LESSONS = [
  {
    id: 'but', num: 0, title: 'Découvrir l\'arène', summary: 'Le but du jeu, puis l\'écran : panneaux, frise, outils.',
    learned: [
      'Trois héros contre trois : tous les ennemis K.O. pour gagner',
      'Les panneaux des deux camps : PE, points, orbes, héros',
      'La frise du tour et la fiche d\'un héros',
      'Les outils : vue, son, journal, règles',
    ],
    reward: { xp: 30, feat: 'Bienvenue dans l\'arène' },
    rules: ['but', 'victoire'],
    setup: {
      a: [{ nom: 'Bawal', x: 4, y: 8 }, { nom: 'Kaliana', x: 3, y: 10 }, { nom: 'Gramdah', x: 3, y: 6 }],
      b: [{ nom: 'Virgil', x: 13, y: 8 }, { nom: 'Frigg', x: 14, y: 10 }, { nom: 'Hönur', x: 14, y: 6 }],
    },
    steps: [
      // --- Le but du jeu
      {
        text: 'Bienvenue dans l\'arène ! Chaque joueur dirige **trois héros**. Voici les tiens, trois **Kawap** : Bawal le guerrier, Kaliana la mage et Gramdah la sorcière.',
        goal: [{ x: 4, y: 8 }, { x: 3, y: 10 }, { x: 3, y: 6 }], next: true,
      },
      {
        text: 'En face, trois guerriers du Nord. Pour gagner, mets-les **tous les trois hors de combat** (K.O.) : un héros qui tombe à 0 PV quitte la partie.',
        goal: [{ x: 13, y: 8 }, { x: 14, y: 10 }, { x: 14, y: 6 }], next: true,
      },
      {
        text: 'Personne n\'est tombé à la fin du **tour 14** ? On compte les **points** : vie restante, ennemis abattus… Le meilleur score gagne.',
        next: true,
      },
      // --- L'écran, élément par élément
      {
        text: 'Faisons le tour de l\'écran. À gauche, **ton camp** : la jauge de **PE** (points d\'énergie, 10 par tour pour toute l\'équipe), tes **points**, tes **orbes**, et une carte par héros avec ses **PV** et son **armure**.',
        spot: ['.team-panel.team-A'], next: true,
      },
      {
        text: 'À droite, le **camp adverse**, présenté de la même façon : tu vois toujours où il en est.',
        spot: ['.team-panel.team-B'], next: true,
      },
      {
        text: 'En haut, la **frise** : le numéro du **tour** (14 en tout) et les six héros. Un héros qui a joué ce tour-ci s\'y grise. On peut aussi y cliquer un héros pour l\'activer.',
        spot: ['.timeline'], next: true,
      },
      {
        text: 'En haut à gauche, le nom de l\'**arène**. Clique dessus en partie : sa fiche dit ce qu\'elle a de particulier (pièges, bonus, malus).',
        spot: ['.map-badge'], next: true,
      },
      {
        text: 'En haut à droite, les **outils** : le **chrono** (temps limité par activation), la **vue dégagée** (le décor devient transparent) et les **portées** (jusqu\'où tirent les héros).',
        spot: ['[aria-label="Chrono"]', '[aria-label="Vue dégagée"]', '[aria-label="Portées"]'], next: true,
      },
      {
        text: 'Puis la **vue** : tourner le plateau d\'un quart de tour, et le **zoom** (molette de la souris, glisser pour déplacer). Ensuite le **son**, le **journal** et le **menu** du jeu.',
        spot: ['.view-group', '.music-control .tool', '[aria-label="Journal"]', '[aria-label="Menu du jeu"]'], next: true,
      },
      {
        text: 'En bas, la **barre d\'action** du héros que tu joues. Pour l\'instant, elle te dit seulement quoi faire : choisir un héros.',
        spot: ['.hud-bottom > *'], next: true,
      },
      // --- À toi
      {
        text: 'À toi ! Ouvre la **fiche de Bawal** : clique sur sa carte, dans le panneau de gauche.',
        spot: ['.hero-card[data-hero="A:Bawal"]'], watch: ui.has('.sheet-back'),
      },
      {
        text: 'Sa fiche : ses **caractéristiques** et toutes ses **compétences**. Ferme-la (la croix, ou Échap).',
        watch: ui.has('.sheet-back'),
      },
      {
        text: '**Tourne la vue** : une des flèches en haut à droite, ou la touche **R**.',
        spot: ['.view-group'], watch: ui.attr('.arena', 'data-view'),
      },
      {
        text: 'Le plateau a tourné. Tourne-le encore jusqu\'à **revenir de face**, comme au départ.',
        spot: ['.view-group'], watch: ui.attr('.arena', 'data-view'), until: (v) => v === '0',
      },
      {
        text: 'Le **son** : clique sur le haut-parleur pour le couper, ou le remettre.',
        spot: ['.music-control .tool'], watch: ui.attr('.music-control .tool', 'aria-label'),
      },
      {
        text: 'Ouvre le **journal** : tout ce qui s\'est passé dans la partie, avec le détail de chaque jet de dés.',
        spot: ['[aria-label="Journal"]'], watch: ui.has('[aria-label="Journal"].on'),
      },
      {
        text: 'Il est encore vide : la partie n\'a pas commencé. Ferme-le.',
        watch: ui.has('[aria-label="Journal"].on'),
      },
      {
        text: 'Tu connais l\'écran. Les leçons suivantes t\'apprennent à jouer, une chose à la fois. Le **Livre des règles** (touche L) reste là pour tout le reste.',
        next: true,
      },
    ],
  },

  {
    id: 'deplacement', num: 1, title: 'Se déplacer', summary: 'Marcher, contourner un obstacle, courir.',
    learned: ['Activer un héros, puis finir son activation', 'Marcher de MOUV cases, sans diagonale', 'Courir : MOUV + 1D6, mais plus d\'attaque', 'Le décor bloque le passage'],
    reward: { xp: 30, feat: 'Premiers pas' },
    rules: ['deplacement', 'course'],
    setup: { a: [{ nom: 'Bawal', x: 3, y: 8 }], b: [{ nom: 'Frigg', x: 16, y: 3 }] },
    steps: [
      {
        text: 'Pour jouer un héros, on l\'**active**. Clique sur **Bawal** : sur le plateau (la flèche dorée), ou sur son portrait dans la **frise en haut** de l\'écran.',
        allow: { ACTIVATE: 'A:Bawal' }, done: (g) => g.activeHeroId === 'A:Bawal',
      },
      {
        text: 'Les cases éclairées montrent où il peut marcher : **3 cases**, sa caractéristique **MOUV**, **sans diagonale**. Amène-le sur la **case dorée**.',
        goal: [{ x: 5, y: 9 }], allow: { MOVE: [{ x: 5, y: 9 }] }, done: (g) => on(g, 'A:Bawal', { x: 5, y: 9 }),
      },
      {
        text: 'Bien joué. Un héros ne joue qu\'une fois par tour : **termine son activation** (bouton en bas à droite, ou la touche Espace).',
        allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Bawal') || g.tdj > 1,
      },
      {
        text: 'L\'adversaire a joué, un **nouveau tour** commence. Active de nouveau **Bawal**.',
        allow: { ACTIVATE: 'A:Bawal' }, done: (g) => g.tdj > 1 && g.activeHeroId === 'A:Bawal',
      },
      {
        text: 'Cette fois, il **court** : choisis **Course** dans la barre d\'action. Il ajoute **1D6** à son MOUV (1 PE), mais ne pourra plus attaquer de ce tour.',
        allow: { START_RUN: true }, dice: { START_RUN: [5] }, done: (g) => !!at(g, 'A:Bawal').ran,
      },
      {
        text: 'Un 5 : il peut aller jusqu\'à **8 cases**. Rejoins la **case dorée**, derrière le totem. Le décor bloque le passage : on le contourne.',
        goal: [{ x: 5, y: 13 }], allow: { MOVE: [{ x: 5, y: 13 }] }, done: (g) => on(g, 'A:Bawal', { x: 5, y: 13 }),
      },
      {
        text: 'Parfait. **Termine l\'activation** de Bawal.',
        allow: { END_ACTIVATION: true }, done: (g) => g.tdj > 1 && activated(g, 'A:Bawal'),
      },
    ],
  },

  {
    id: 'cac', num: 2, title: 'Le corps à corps', summary: 'Frapper, lire les dés, l\'armure, l\'engagement.',
    learned: ['4 ou 5 touche, 6 est un critique', 'Chaque 4+ en DEF pare une touche', 'L\'armure prend les dégâts avant les PV', 'Engagé : on se désengage pour partir'],
    reward: { xp: 30, feat: 'Premier sang' },
    rules: ['cac', 'des', 'engagement'],
    setup: { a: [{ nom: 'Bawal', x: 6, y: 8 }], b: [{ nom: 'Frigg', x: 9, y: 8 }] },
    steps: [
      {
        text: 'Active **Bawal** et approche-le de Frigg : il frappe à **1 case** (son allonge). Va sur la **case dorée**.',
        goal: [{ x: 8, y: 8 }], allow: { ACTIVATE: 'A:Bawal', MOVE: [{ x: 8, y: 8 }] },
        done: (g) => on(g, 'A:Bawal', { x: 8, y: 8 }),
      },
      {
        text: '**Attaque** : clique sur Frigg. Bawal lance **5 dés**, sa caractéristique **ATT** (1 PE).',
        allow: { MELEE: true }, dice: { MELEE: [6, 5, 5, 4, 2, 4, 2, 1, 1, 3] }, done: (g) => !!at(g, 'A:Bawal').attacked,
      },
      {
        text: 'Lis les dés. Chaque **4 ou 5 touche**, chaque **6 est un critique** que rien ne pare. Frigg se défend avec ses dés de **DEF** : chaque 4+ annule une touche. Ici, 3 touches et 1 critique, moins 1 parade : **3 dégâts**.',
        next: true,
      },
      {
        text: 'Les dégâts frappent d\'abord l\'**armure** (la barre grise), puis les **PV**. Frigg avait 2 points d\'armure : elle perd **1 PV**.',
        next: true,
      },
      {
        text: 'Les voilà **engagés au corps à corps** : pour s\'éloigner, il faudra se **désengager** (1 PE). **Termine l\'activation**.',
        allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Bawal') || g.tdj > 1,
      },
    ],
  },

  {
    id: 'distance', num: 3, title: 'Attaquer à distance', summary: 'La portée et la ligne de vue.',
    learned: ['Portée : DIST cases', 'Le décor coupe la ligne de vue', 'Se replacer pour voir sa cible', 'Maj : la vue dégagée'],
    reward: { xp: 30, feat: 'Œil de lynx' },
    rules: ['distance', 'vue-degagee'],
    setup: { a: [{ nom: 'Kaliana', x: 9, y: 12 }], b: [{ nom: 'Frigg', x: 14, y: 12 }] },
    steps: [
      {
        text: 'Active **Kaliana**. Elle attaque de loin par la magie : **5 dés** (SORT), jusqu\'à **5 cases** (DIST).',
        allow: { ACTIVATE: 'A:Kaliana' }, done: (g) => g.activeHeroId === 'A:Kaliana',
      },
      {
        text: 'Frigg est à portée… mais le **totem** la cache : pas de **ligne de vue**, pas de tir. Déplace Kaliana sur la **case dorée** pour la voir.',
        goal: [{ x: 10, y: 10 }], allow: { MOVE: [{ x: 10, y: 10 }] }, done: (g) => on(g, 'A:Kaliana', { x: 10, y: 10 }),
      },
      {
        text: 'Frigg est en vue. **Attaque magique** : clique sur elle (1 PE). Les autres héros ne cachent rien à une mage : seul le décor coupe sa vue.',
        allow: { RANGED: true }, dice: { RANGED: [6, 5, 4, 4, 2, 5, 1, 1, 2] }, done: (g) => !!at(g, 'A:Kaliana').attacked,
      },
      {
        text: 'Touché ! Son passif **Afflux de mana** ajoute **+1 dégât** à ses sorts. Astuce : maintiens **Maj** pour la **vue dégagée**, qui montre les cases qui bloquent.',
        next: true,
      },
      {
        text: '**Termine l\'activation** de Kaliana.',
        allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Kaliana') || g.tdj > 1,
      },
    ],
  },

  {
    id: 'competences', num: 4, title: 'Les compétences', summary: 'Barre d\'action, PE, cible, zone et passif.',
    learned: ['Les compétences coûtent des PE', '10 PE par tour pour toute l\'équipe', 'Une compétence vise un ennemi ou une zone', 'Les passifs agissent seuls'],
    reward: { xp: 40, feat: 'Maître des arcanes' },
    rules: ['competences', 'barre-action', 'pe'],
    setup: {
      a: [{ nom: 'Bawal', x: 5, y: 8, unlock: [3] }, { nom: 'Kaliana', x: 5, y: 11 }],
      b: [{ nom: 'Frigg', x: 9, y: 8 }, { nom: 'Virgil', x: 9, y: 10 }],
    },
    enemy: (g) => {
      // Frigg réplique sur Bawal : l'occasion de voir son passif Insaisissable.
      const f = at(g, 'B:Frigg');
      if (g.activeHeroId === 'B:Frigg' && !f.attacked && diagDistance(f, at(g, 'A:Bawal')) <= 1) {
        return { type: 'MELEE', targetId: 'A:Bawal', dice: [5] };
      }
      return null;
    },
    steps: [
      {
        text: 'Chaque héros a ses **compétences**, dans la barre d\'action. Elles coûtent des **PE**, pris dans la réserve de l\'équipe : **10 PE par tour**, à partager entre tes héros.',
        next: true,
      },
      {
        text: 'Active **Bawal** et lance **Court-jus** sur Frigg : il bondit à côté d\'elle (5 cases au plus), lui retire 1 PV et l\'**épuise**.',
        allow: { ACTIVATE: 'A:Bawal', USE_SKILL: 3 }, done: (g) => at(g, 'A:Bawal').skillsUsed.includes(3),
      },
      {
        text: '**Termine l\'activation** de Bawal, et regarde la réponse de Frigg.',
        allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Bawal') && activated(g, 'B:Frigg'),
      },
      {
        text: 'Frigg l\'a attaqué… pour rien ! **Insaisissable** est une compétence **passive** de Bawal : elle agit toute seule. Sur un 5 ou un 6, l\'attaque est annulée.',
        next: true,
      },
      {
        text: 'À **Kaliana**. Active-la et amène-la sur la **case dorée**, tout près des deux ennemis.',
        goal: [{ x: 8, y: 9 }], allow: { ACTIVATE: 'A:Kaliana', MOVE: [{ x: 8, y: 9 }] }, done: (g) => on(g, 'A:Kaliana', { x: 8, y: 9 }),
      },
      {
        text: 'Lance **Rayon brûlant** : c\'est une **zone**. Chaque ennemi à 2 cases ou moins d\'elle perd 1 PV… et +1 avec son Afflux de mana.',
        allow: { USE_SKILL: 0 }, done: (g) => at(g, 'A:Kaliana').skillsUsed.includes(0),
      },
      {
        text: 'Deux ennemis touchés d\'un coup. **Termine l\'activation**.',
        allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Kaliana') || g.tdj > 1,
      },
    ],
  },

  {
    id: 'tour', num: 5, title: 'Le tour de jeu', summary: 'Chacun son tour, un héros à la fois.',
    learned: ['Les joueurs activent un héros à tour de rôle', 'Chaque héros joue une fois par tour', 'Nouveau tour : 10 PE et tout le monde rejoue'],
    reward: { xp: 50, feat: 'Stratège' },
    rules: ['deroulement', 'initiative', 'fin-de-tour'],
    setup: {
      a: [{ nom: 'Bawal', x: 4, y: 8 }, { nom: 'Kaliana', x: 3, y: 10 }, { nom: 'Gramdah', x: 3, y: 6 }],
      b: [{ nom: 'Virgil', x: 13, y: 8 }, { nom: 'Frigg', x: 14, y: 10 }, { nom: 'Hönur', x: 14, y: 6 }],
    },
    steps: [
      {
        text: 'Un **tour de jeu** : les deux joueurs activent leurs héros **à tour de rôle**, un héros chacun. La frise en haut de l\'écran montre qui joue.',
        next: true,
      },
      {
        text: 'Active **un héros de ton choix**, joue-le comme tu veux, puis termine son activation.',
        free: true, done: (g) => doneA(g) >= 1,
      },
      {
        text: 'L\'adversaire répond avec un de ses héros. À toi : joue un **deuxième héros**.',
        free: true, done: (g) => doneA(g) >= 2,
      },
      {
        text: 'Et le **dernier**.',
        free: true, done: (g) => g.tdj > 1,
      },
      {
        text: '**Nouveau tour** : la réserve repasse à **10 PE** et chaque héros peut rejouer. Au début d\'une vraie partie, l\'**initiative** (2D6 chacun) décide qui commence.',
        next: true,
      },
    ],
  },
];
