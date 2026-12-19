/**
 * Leçon de faction : les Nécro chez eux, dans la Nécropole (docs/cours/necro.md).
 * Les mains des morts restent (c'est le sujet) : les zones qui s'éveillent se tirent au dé quand l'annonce du tour 2
 * se ferme (HANDS_RISE), et la leçon prévoit ces dés. Les orbes restent aussi : leur tirage vient de la graine de la
 * partie, pas des dés.
 */
import { getHero } from '../../engine/game.js';
import { NECROPOLE_HANDS } from '../../engine/maps.js';

const at = (g, id) => getHero(g, id);
const activated = (g, id) => !!at(g, id).activated;
const aim = (id, nom) => (a) => (a.targetId === id ? null : `Vise ${nom}.`);
/** Compétence de faction (Sprit gardien) : à la suite des compétences de la carte. */
const SPRIT = 5;
const SPRIT_CELL = { x: 8, y: 4 };
const PITS = [{ x: 8, y: 2 }, { x: 8, y: 4 }];
const [BX, BY] = NECROPOLE_HANDS.B;
/** Les cases de la zone maudite B (3 × 3), où Virgil est tiré. */
const ZONE_B = [0, 1, 2].flatMap((dx) => [0, 1, 2].map((dy) => ({ x: BX + dx, y: BY + dy })));
const pits = (g) => g.map.obstacles.filter((o) => o.kind === 'fosse').length;

export const lesson = {
  id: 'faction-necro', faction: 'nécro', num: 'N', title: 'Le cimetière se referme',
  summary: 'Tire l\'ennemi dans une zone maudite, ferme-la de fosses, et enterre-le.',
  learned: [
    'Voile nécrotique : sur un 6, la magie ennemie ne touche pas un Nécro',
    'Sprit gardien : 1 PE, une fois par tour, un esprit qui explose autour du héros',
    'Herni attire l\'ennemi à travers tout avec son Croc de chaîne',
    'Dès le tour 2, les mains des morts immobilisent qui se tient dans leur zone',
  ],
  reward: { xp: 60, feat: 'Mise en terre' },
  rules: [],
  setup: {
    map: 'necro',
    a: [{ nom: 'Herni', x: 7, y: 3 }, { nom: 'Oktav', x: 6, y: 2, unlock: [3] }, { nom: 'Slam', x: 5, y: 3 }],
    b: [{ nom: 'Virgil', x: 11, y: 3 }, { nom: 'Frigg', x: 12, y: 6 }],
  },
  enemy: (g) => {
    // Tour 1 : Frigg s'approche et lance une attaque magique sur Slam. Le Voile nécrotique (6) l'ignore.
    if (g.tdj !== 1) return null;
    const f = at(g, 'B:Frigg');
    if (!activated(g, 'A:Oktav') || f.activated) return null;
    if (g.activeHeroId !== f.id) return { type: 'ACTIVATE', heroId: f.id };
    if (!f.moved) return { type: 'MOVE', x: 8, y: 5 };
    if (!f.attacked) return { type: 'RANGED', targetId: 'A:Slam', dice: [6] };
    return null;
  },
  steps: [
    {
      text: 'Les **Nécro** ont deux règles d\'armée. Le **Voile nécrotique** : sur un **6**, la magie ennemie ne les touche pas. Le **Sprit gardien** : 1 PE, une fois par tour pour l\'armée, un esprit qui **explose** autour du héros.',
      next: true,
    },
    {
      text: 'Active **Herni** et lance **Croc de chaîne** (2 PE) sur Virgil, à 4 cases : la chaîne passe **à travers tout** et le tire au contact. Il **saigne**.',
      allow: { ACTIVATE: 'A:Herni', USE_SKILL: (a) => (a.index === 1 && a.targetId === 'B:Virgil' ? null : 'Croc de chaîne, sur Virgil.') },
      done: (g) => at(g, 'A:Herni').skillsUsed.includes(1),
    },
    {
      text: 'Virgil est tiré **dans une zone maudite** (le carré marqué au sol). Lance le **Sprit gardien** (1 PE) : un **Sprit de pierre** sur la **case dorée**. Il explose : **−1 armure** à Virgil, **+1 armure** à Herni.',
      goal: [SPRIT_CELL],
      allow: { USE_SKILL: (a) => (a.index === SPRIT && a.sprits?.length === 1 && a.sprits[0].kind === 'pierre' && a.sprits[0].x === SPRIT_CELL.x && a.sprits[0].y === SPRIT_CELL.y ? null : 'Un Sprit de pierre, sur la case dorée.') },
      done: (g) => at(g, 'A:Herni').skillsUsed.includes(SPRIT),
    },
    {
      text: '**Attaque** Virgil (1 PE). Herni est guerrier : son **Brise-garde** perce encore 1 point d\'armure sur un 5+.',
      allow: { MELEE: aim('B:Virgil', 'Virgil') }, dice: { MELEE: [6, 6, 5, 4, 1, 4, 1, 1, 5] },
      done: (g) => !!at(g, 'A:Herni').attacked,
    },
    {
      text: 'Deux critiques : **3 dégâts**, Virgil tombe à 17 PV. Et **Grognement** : après avoir frappé, Herni a **+1D DEF** jusqu\'à la fin du tour. **Termine l\'activation**.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'A:Herni') && g.currentPlayer === 'A',
    },
    {
      text: 'Active **Oktav** et creuse deux **fosses** (2 PE) sur les **cases dorées**, de part et d\'autre de Virgil. Ses alliés et lui les traversent ; l\'ennemi, non. Puis termine son activation.',
      goal: PITS,
      allow: {
        ACTIVATE: 'A:Oktav',
        USE_SKILL: (a) => (a.index === 1 && a.cells?.length === 2 && PITS.every((c) => a.cells.some((d) => d.x === c.x && d.y === c.y)) ? null : 'Fosse, sur les deux cases marquées.'),
        END_ACTIVATION: (a, g) => (pits(g) ? null : 'Creuse d\'abord les deux fosses.'),
      },
      done: (g) => activated(g, 'B:Frigg'),
    },
    {
      text: 'Frigg a lancé sa magie sur Slam… **Voile nécrotique** : un 6, le sort ne le touche pas ! Slam reste où il est : à côté d\'Oktav, il a **+3 PV** grâce à sa **Lanterne du veilleur**, comme Herni. Active **Slam** et termine son activation : le tour 1 s\'achève.',
      allow: { ACTIVATE: 'A:Slam', END_ACTIVATION: true },
      done: (g) => g.tdj > 1,
    },
    {
      text: 'Tour 2 : les morts s\'éveillent. Une zone de chaque moitié du cimetière va s\'animer. Ferme l\'annonce et regarde.',
      allow: { HANDS_RISE: true }, dice: { HANDS_RISE: [5, 2] }, done: (g) => !g.handsPending,
      goal: ZONE_B,
    },
    {
      text: 'La zone de Virgil ! Les mains l\'**immobilisent** pour tout le tour. Active **Oktav** et lance **Mise en terre** (4 PE) : un ennemi **voisin d\'une fosse** y est précipité. **−4 PV**, sans jet.',
      allow: { ACTIVATE: 'A:Oktav', USE_SKILL: (a) => (a.index === 3 && a.targetId === 'B:Virgil' ? null : 'Mise en terre, sur Virgil.') },
      done: (g) => at(g, 'A:Oktav').skillsUsed.includes(3),
    },
    {
      text: 'La fosse est comblée sur Virgil. À retenir : **attire** l\'ennemi dans une zone maudite, **ferme-la** avec des fosses, et **enterre-le**. Et contre les mages, le Voile veille.',
      next: true,
    },
  ],
};
