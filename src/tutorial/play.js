/**
 * Jouer une leçon sans écran (tests) : l'élève enchaîne `moves` (chacun doit être permis par la consigne),
 * l'adversaire scénarisé joue seul, « Suivant » passe les étapes de lecture. Rend l'état final, le n° d'étape
 * atteint et, s'il y a lieu, l'erreur rencontrée (au lieu de lever : les tests disent eux-mêmes ce qu'ils attendent).
 */
import { applyAction } from '../engine/game.js';
import { lessonGame } from './setup.js';
import { advance, autoAction, guard, next, rngFor, stepOf } from './runner.js';

export function playLesson(l, moves) {
  let g = lessonGame(l.setup);
  let i = advance(l, 0, g);
  const queue = [...moves];
  for (let n = 0; n < 300 && stepOf(l, i); n++) {
    const auto = autoAction(l, g);
    if (auto) {
      try { g = applyAction(g, auto, rngFor(l, i, auto)); } catch (e) { return { g, i, error: `coup de l'adversaire refusé à l'étape ${i} : ${e.message}` }; }
      i = advance(l, i, g);
      continue;
    }
    if (stepOf(l, i).next || stepOf(l, i).watch) { i = next(l, i, g); continue; }
    const a = queue.shift();
    if (!a) return { g, i, error: `étape ${i} sans action de l'élève (${stepOf(l, i).text.slice(0, 60)})` };
    const refused = guard(l, i, g, a);
    if (refused) return { g, i, error: `${a.type} refusé à l'étape ${i} : ${refused}` };
    try { g = applyAction(g, a, rngFor(l, i, a)); } catch (e) { return { g, i, error: `${a.type} refusé par le moteur à l'étape ${i} : ${e.message}` }; }
    i = advance(l, i, g);
  }
  return { g, i, error: stepOf(l, i) ? `leçon arrêtée à l'étape ${i}` : null };
}
