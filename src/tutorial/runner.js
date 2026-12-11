/**
 * Moteur de leçon : ce que l'élève a le droit de faire, les dés prévus, le passage d'une étape à l'autre et les
 * coups de l'adversaire. Fonctions pures : l'écran (Tutorial.jsx) garde le n° d'étape.
 */
import { activatable, getHero } from '../engine/game.js';
import { scriptedRng } from './setup.js';

/** L'étape en cours, ou null quand la leçon est finie. */
export const stepOf = (lesson, i) => lesson.steps[i] ?? null;

/**
 * Refus d'une action de l'élève : un message, ou null si elle est permise. Les coups de l'adversaire (`auto`)
 * passent toujours ; la leçon finie, tout est permis.
 */
export function guard(lesson, i, game, action, { auto = false } = {}) {
  if (auto) return null;
  const step = stepOf(lesson, i);
  if (!step || step.free) return null;
  if (game.currentPlayer === 'B' && game.phase === 'BATTLE') return 'C\'est au tour de l\'adversaire.';
  const rule = step.allow?.[action.type];
  if (rule === undefined || rule === false) {
    return step.next ? 'Lis la consigne, puis « Suivant ».' : 'Pas maintenant : suis la consigne du bandeau.';
  }
  if (rule === true) return null;
  if (typeof rule === 'function') return rule(action, game);
  if (typeof rule === 'string') {
    return action.heroId === rule ? null : `Pas ce héros-là : c'est au tour de ${getHero(game, rule)?.nom ?? 'un autre'}.`;
  }
  if (typeof rule === 'number') return action.index === rule ? null : 'Pas cette compétence-là.';
  if (Array.isArray(rule)) return rule.some((c) => c.x === action.x && c.y === action.y) ? null : 'Vise la case dorée.';
  return null;
}

/** Dés de l'action : ceux que prévoit l'étape (ou l'action de l'adversaire), sinon le hasard. */
export function rngFor(lesson, i, action) {
  const faces = action.dice ?? stepOf(lesson, i)?.dice?.[action.type];
  return faces ? scriptedRng(faces) : Math.random;
}

/** Étape atteinte après un changement d'état : on saute toutes les étapes déjà réussies. */
export function advance(lesson, i, game) {
  let n = i;
  for (;;) {
    const step = stepOf(lesson, n);
    if (!step || step.next || !step.done?.(game)) return n;
    n += 1;
  }
}

/** Étape de lecture : le bouton « Suivant » passe à la suivante (et saute celles déjà réussies). */
export const next = (lesson, i, game) => advance(lesson, i + 1, game);

/**
 * Coup suivant de l'adversaire scénarisé, ou null. Il joue quand c'est à lui (il active un héros et passe, sauf
 * consigne de la leçon), et il ferme le tour de jeu quand vient le nettoyage des malus.
 */
export function autoAction(lesson, game) {
  if (game.phase === 'CLEANUP') return { type: 'END_TDJ' };
  if (game.phase !== 'BATTLE' || game.currentPlayer !== 'B') return null;
  const scripted = lesson.enemy?.(game);
  if (scripted) return scripted;
  const active = game.activeHeroId && getHero(game, game.activeHeroId);
  if (active?.team === 'B') return { type: 'END_ACTIVATION' };
  const h = activatable(game)[0];
  return h ? { type: 'ACTIVATE', heroId: h.id } : null;
}

/** Leçons terminées, gardées dans le navigateur. */
const STORE = 'mdh-didacticiel';
export function doneLessons() {
  try { return JSON.parse(localStorage.getItem(STORE) ?? '[]'); } catch { return []; }
}
export function markDone(id) {
  try { localStorage.setItem(STORE, JSON.stringify([...new Set([...doneLessons(), id])])); } catch { /* navigation privée */ }
}
