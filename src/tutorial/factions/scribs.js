/**
 * Leçon de faction : les Scribs chez eux, dans le Sanctuaire des augures (docs/cours/scribs.md).
 * Tour 1 (Grande envolée) : Grande envergure de Kuntur, puis le Verdict scarifié au rang I (Scarification, Coupe-papier).
 * Tour 2 (Ponte) : l'augure s'éveille et annonce son présage ; Kuntur pousse l'augure depuis un mât à l'aigle.
 * L'arène reste entière. Le présage annoncé, tiré au début de la partie, n'est pas imposé (lessonGame ne le permet
 * pas) : la leçon s'arrête avant qu'il frappe, et l'élève pousse l'augure du côté qui convient au présage lu
 * (vers son camp pour un bonus, vers le camp rouge pour un malus : la consigne le vérifie).
 */
import { getHero, OMENS } from '../../engine/game.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, cell) => { const h = at(g, id); return !!h && h.x === cell.x && h.y === cell.y; };
const activated = (g, id) => !!at(g, id)?.activated;

/** Oka file sur 8 cases (7 de MOUV, +1 de la Grande envolée) jusqu'au contact d'Hunapo. */
const OKA_AT = { x: 9, y: 14 };
/** Kuntur, au pied du mât à l'aigle de son camp (8, 12). */
const KUNTUR_AT = { x: 7, y: 13 };
const MAT = { x: 8, y: 12 };

/** Sens où pousser l'augure (-1 : camp bleu, l'élève ; +1 : camp rouge), d'après le présage annoncé. */
export const pushDir = (g) => (OMENS[g.augure?.omens?.[0]]?.bonus ? -1 : 1);
/** Règle `allow` du mât : le bon mât, et le bon sens pour le présage annoncé. */
const pylonRule = (a, g) => {
  if (a.x !== MAT.x || a.y !== MAT.y) return 'Le mât à l\'aigle, à côté de Kuntur.';
  if (a.dir === pushDir(g)) return null;
  return pushDir(g) < 0 ? 'Ce présage est un bonus : pousse l\'augure vers ton camp.' : 'Ce présage est un malus : pousse l\'augure vers le camp rouge.';
};

export const lesson = {
  id: 'faction-scribs', faction: 'scribs', num: 'S', title: 'Le cycle, les ailes et le prix du sang',
  summary: 'Le Cycle de l\'oiseau, les ailes de Kuntur, la Scarification de Skara et l\'augure du sanctuaire.',
  learned: [
    'Le Cycle de l\'oiseau : Grande envolée, Ponte, Garde du nid, Naissance, un par tour',
    'Grande envergure : Kuntur prend pour lui les tirs et la magie visant ses alliés couverts',
    'Scarification puis Coupe-papier : des PV vendus contre des dés, une attaque qui ignore l\'armure',
    'Au sanctuaire, pousse l\'augure : les bonus vers ton camp, les malus vers l\'adversaire',
  ],
  reward: { xp: 60, feat: 'Prix du sang' },
  rules: [],
  setup: {
    map: 'scribs',
    a: [{ nom: 'Kuntur', x: 6, y: 13 }, { nom: 'Skara', x: 4, y: 15 }, { nom: 'Oka', x: 1, y: 14 }],
    b: [{ nom: 'Hunapo', x: 10, y: 14 }, { nom: 'Tavaké', x: 9, y: 15 }],
  },
  enemy: (g) => {
    // Tour 1 : Tavaké lance une attaque magique sur Skara, couverte par les ailes de Kuntur.
    if (g.tdj !== 1) return null;
    const t = at(g, 'B:Tavaké');
    if (!t.activated && !g.activeHeroId) return { type: 'ACTIVATE', heroId: t.id };
    if (g.activeHeroId === t.id && !t.attacked) {
      // Envergure 1D6 : 4 ; SORT à moitié (3 dés) : 5, 4, 2 ; DEF de Kuntur : 5, 3, 2, 1 ; Encaisseur : 2.
      return { type: 'RANGED', targetId: 'A:Skara', dice: [4, 5, 4, 2, 5, 3, 2, 1, 2] };
    }
    return null;
  },
  steps: [
    {
      text: 'Les **Scribs**, sorciers vaudous, vivent au rythme du **Cycle de l\'oiseau** : une phase par tour. Tour 1, **Grande envolée** : **+1 MOUV** pour chaque Scribs. Puis viennent la Ponte, la Garde du nid et la Naissance.',
      next: true,
    },
    {
      text: 'Skara est fragile. Active **Kuntur** et lance **Grande envergure** (2 PE) sur la **zone 4**, celle de Skara : il ouvre ses ailes au-dessus d\'elle.',
      goal: [{ x: 4, y: 15 }],
      allow: {
        ACTIVATE: 'A:Kuntur',
        USE_SKILL: (a) => (a.index === 1 && a.variant === 3 ? null : 'Grande envergure, sur la zone de Skara (zone 4).'),
      },
      done: (g) => at(g, 'A:Kuntur').skillsUsed.includes(1),
    },
    {
      text: 'Ses ailes couvrent Skara. **Termine l\'activation** de Kuntur, et regarde Tavaké.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'B:Tavaké'),
    },
    {
      text: 'Tavaké visait Skara… mais sur **3+**, Kuntur prend le sort pour lui, avec **la moitié des dés**. Il n\'a perdu que **1 PV** sur ses 20.',
      next: true,
    },
    {
      text: 'Préparons le **Verdict scarifié**. Active **Skara** et lance **Scarification** (3 PE) sur **Oka**, option **−3 PV** : elle le vise de n\'importe où, sans ligne de vue.',
      allow: {
        ACTIVATE: 'A:Skara',
        USE_SKILL: (a) => (a.index !== 3 || a.variant !== 2 ? 'Scarification, option −3 PV.' : a.targetId === 'A:Oka' ? null : 'Vise Oka.'),
      },
      dice: { USE_SKILL: [6] },
      done: (g) => at(g, 'A:Skara').skillsUsed.includes(3),
    },
    {
      text: 'Oka perd 3 PV et **saigne**, mais gagne **+4 dés d\'attaque** jusqu\'à la fin du tour. **Termine l\'activation** de Skara.',
      allow: { END_ACTIVATION: true }, done: (g) => activated(g, 'B:Hunapo'),
    },
    {
      text: 'Active **Oka** et file sur la **case dorée**, au contact d\'Hunapo : **8 cases**, ses 7 de MOUV et +1 de la Grande envolée.',
      goal: [OKA_AT], allow: { ACTIVATE: 'A:Oka', MOVE: [OKA_AT] }, done: (g) => on(g, 'A:Oka', OKA_AT),
    },
    {
      text: 'Hunapo porte **10 points d\'armure**. Lance **Coupe-papier** (2 PE) : une attaque au corps à corps qui **ignore l\'armure**, avec **8 dés**.',
      allow: { USE_SKILL: (a) => (a.index !== 1 ? 'Coupe-papier.' : a.targetId === 'B:Hunapo' ? null : 'Vise Hunapo.') },
      dice: { USE_SKILL: [6, 6, 5, 5, 4, 3, 2, 1, 5, 2, 1] },
      done: (g) => at(g, 'A:Oka').skillsUsed.includes(1),
    },
    {
      text: '**4 dégâts** droit dans les PV, l\'armure intacte. Et le **Pacte de sang** de Skara rend à Oka **1 PV par critique**. **Termine l\'activation** d\'Oka : le tour s\'achève.',
      allow: { END_ACTIVATION: true }, done: (g) => g.tdj >= 2,
    },
    {
      text: 'Tour 2, **Ponte** : chaque Scribs récupère **1 PV**. Et le sanctuaire s\'éveille : l\'**augure** annonce son **présage**. Lis-le, puis ferme l\'annonce.',
      allow: { AUGURE_OMEN: true }, done: (g) => !!g.augure?.awake && !g.augurePending,
    },
    {
      text: 'Le présage frappera au tour 3 le camp au-dessus duquel plane l\'augure. Active **Kuntur** et amène-le sur la **case dorée**, au pied du **mât à l\'aigle**.',
      goal: [KUNTUR_AT], allow: { ACTIVATE: 'A:Kuntur', MOVE: [KUNTUR_AT] }, done: (g) => on(g, 'A:Kuntur', KUNTUR_AT),
    },
    {
      text: 'Active le **mât** (gratuit) : un **bonus** (Ibis blanc, Aigle royal), pousse l\'augure vers **ton camp** ; un **malus** (Serpent d\'encre, Vautours), vers le **camp rouge**.',
      goal: [MAT],
      allow: { PYLON: pylonRule },
      done: (g) => g.augure.pos !== 0,
    },
    {
      text: 'L\'augure a glissé d\'un cran. Retiens : les Scribs **lisent le cycle** à chaque tour, **vendent leurs PV** contre des dés quand le coup en vaut la peine, et **tiennent les pylônes** grâce à leur vitesse.',
      next: true,
    },
  ],
};
