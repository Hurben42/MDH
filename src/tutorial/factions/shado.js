/**
 * Leçon de faction : les Shado, chats de l'ombre. Ils n'ont pas d'arène à eux : la leçon se joue dans les Mines de
 * mithril (id `nain`), qui n'ont pas d'effet d'entre-tours. Voir docs/cours/shado.md.
 * Elle montre les nappes d'ombre (bloc des Shado), la relance de défense de « La nuit, tous les chats sont gris » et le
 * +1D du coup de la nuit.
 */
import { getHero } from '../../engine/game.js';
import { shadowAt } from '../../engine/shado.js';

const at = (g, id) => getHero(g, id);
const on = (g, id, c) => { const h = at(g, id); return h.x === c.x && h.y === c.y; };
const pool = (g, c) => !!shadowAt(g, 'A', c.x, c.y);
const moveTo = (c) => (a) => (a.x === c.x && a.y === c.y ? null : 'Vise la case dorée.');
/** D'ombre en ombre (n° 5 chez les trois chats de la leçon) vers la case `c`. */
const STEP = 5;
const stepTo = (c) => (a) => (a.index === STEP && a.cell?.x === c.x && a.cell?.y === c.y ? null : 'D\'ombre en ombre, vers la case dorée.');

const PASHMAK_TO = { x: 8, y: 10 }, PASHMAK_FROM = { x: 5, y: 10 };
const FANOUS_TO = { x: 6, y: 11 }, CAST = { x: 9, y: 10 };
const BRENNA = { x: 10, y: 11 };

export const lesson = {
  id: 'faction-shado', faction: 'shado', num: 'S', title: 'Les Shado, d\'ombre en ombre',
  summary: 'Laisser des nappes d\'ombre, passer de l\'une à l\'autre et frapper depuis l\'ombre.',
  learned: [
    'Chats gris : un Shado attaqué relance un dé de défense raté',
    'Marcher laisse une nappe ; d\'ombre en ombre, on saute de nappe en nappe (0 PE)',
    'Coup de la nuit : +1D à l\'attaque depuis une nappe',
  ],
  reward: { xp: 60, feat: 'Chat de gouttière' },
  rules: [],
  setup: {
    // Les Mines de mithril, sans les orbes du sol (une case à orbe est sur le chemin de Nakhoun).
    map: 'nain', mapPatch: { orbCells: [] },
    a: [{ nom: 'Pashmak', x: 5, y: 10 }, { nom: 'Fanous', x: 3, y: 12 }, { nom: 'Nakhoun', x: 2, y: 9 }],
    b: [{ nom: 'Thorak', x: 9, y: 9 }, { nom: 'Brenna', x: 10, y: 11, pv: 3 }],
  },
  enemy: (g) => {
    const active = g.activeHeroId && at(g, g.activeHeroId);
    // Thorak frappe Pashmak, venu à son contact ; Brenna, blessée, attend.
    if (!active) return { type: 'ACTIVATE', heroId: at(g, 'B:Thorak').activated ? 'B:Brenna' : 'B:Thorak' };
    if (active.id === 'B:Thorak' && !active.attacked && on(g, 'A:Pashmak', PASHMAK_TO)) {
      // 6 dés d'ATT, 4 de DEF, la relance des chats gris (1 → 6), puis les passifs de rôle : Encaisseur (Pashmak) et
      // Brise-garde (Thorak), ratés.
      return { type: 'MELEE', targetId: 'A:Pashmak', dice: [6, 6, 5, 4, 2, 1, 5, 2, 1, 1, 6, 1, 1] };
    }
    return { type: 'END_ACTIVATION' };
  },
  steps: [
    {
      text: 'Les **Shado**, chats de l\'ombre, n\'ont pas d\'arène à eux : ils rôdent dans les **Mines de mithril**. Le bloc des **Shado** compte tes **nappes d\'ombre**, six au plus. Un ennemi dans ta nappe lance **1D de moins**.',
      spot: ['.tg-shado'], next: true,
    },
    {
      text: 'Active **Pashmak** et marche sur la **case dorée**, au contact de Thorak. La case qu\'il quitte devient une **nappe d\'ombre** : une par activation.',
      goal: [PASHMAK_TO], allow: { ACTIVATE: 'A:Pashmak', MOVE: moveTo(PASHMAK_TO) },
      done: (g) => on(g, 'A:Pashmak', PASHMAK_TO) && pool(g, PASHMAK_FROM),
    },
    {
      text: '**Termine l\'activation** de Pashmak, et regarde Thorak répondre.',
      allow: { END_ACTIVATION: true }, done: (g) => at(g, 'B:Thorak').activated,
    },
    {
      text: '**La nuit, tous les chats sont gris** : chaque fois qu\'un Shado est attaqué, il **relance un dé de défense raté**. Pashmak a changé un 1 en 6 : Thorak n\'entame que son armure.',
      spot: ['.team-panel.team-A'], next: true,
    },
    {
      text: 'Active **Fanous**, marche sur la **case dorée**, puis **termine son activation**. **Ombre portée** : sa lanterne projette une nappe de l\'autre côté de Pashmak, au contact des deux Nains.',
      goal: [FANOUS_TO], allow: { ACTIVATE: 'A:Fanous', MOVE: moveTo(FANOUS_TO), END_ACTIVATION: (a, g) => (on(g, 'A:Fanous', FANOUS_TO) ? null : 'Marche d\'abord sur la case dorée.') },
      done: (g) => pool(g, CAST) && at(g, 'B:Brenna').activated,
    },
    {
      text: 'La règle des Shado : **d\'ombre en ombre**. Active **Nakhoun** et marche sur la **case dorée**, la nappe laissée par Pashmak.',
      goal: [PASHMAK_FROM], allow: { ACTIVATE: 'A:Nakhoun', MOVE: moveTo(PASHMAK_FROM) }, done: (g) => on(g, 'A:Nakhoun', PASHMAK_FROM),
    },
    {
      text: 'Lance **D\'ombre en ombre** (0 PE) vers la nappe de Fanous, sur la **case dorée** : Nakhoun plonge dans la flaque et ressort au contact de Brenna, toujours dans une nappe.',
      goal: [CAST], allow: { USE_SKILL: stepTo(CAST) }, done: (g) => on(g, 'A:Nakhoun', CAST),
    },
    {
      text: 'Sors de l\'ombre : **attaque Brenna**. 5 dés d\'ATT, **+1D coup de la nuit** (il frappe depuis une nappe), **+1D Griffes de nuit** (passé d\'ombre en ombre) : **7 dés**.',
      allow: { MELEE: (a) => (a.targetId === 'B:Brenna' ? null : 'Attaque Brenna.') },
      dice: { MELEE: [6, 6, 5, 4, 4, 2, 1, 4, 3, 1, 1] },
      done: (g) => !at(g, 'B:Brenna').alive,
    },
    {
      text: 'Brenna est K.O. **Retour à l\'ombre** : sa case devient une nappe, et Nakhoun peut replonger. **D\'ombre en ombre** vers la **case dorée**, loin de Thorak.',
      goal: [PASHMAK_FROM], allow: { USE_SKILL: stepTo(PASHMAK_FROM) }, done: (g) => on(g, 'A:Nakhoun', PASHMAK_FROM),
    },
    {
      text: '**Termine l\'activation** de Nakhoun.',
      allow: { END_ACTIVATION: true }, done: (g) => g.tdj > 1 || at(g, 'A:Nakhoun').activated,
    },
    {
      text: 'À retenir : **marche pour laisser des nappes**, frappe **depuis l\'ombre**, et replonge. Les nappes durent jusqu\'à la fin du tour suivant : un effet de zone ennemi les dissipe.',
      next: true,
    },
  ],
};
