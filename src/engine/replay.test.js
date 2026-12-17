// Partie rejouable : avec `actionRng`, la même graine et la même liste d'actions donnent exactement la même partie.
// C'est ce qui permet à deux écrans de rester identiques (duel en ligne) et de rejouer une partie à partir de son journal.
import test from 'node:test';
import assert from 'node:assert/strict';
import data from '../data/HerosData.json' with { type: 'json' };
import { createGame, applyAction, actionRng } from './game.js';
import { aiStep } from '../ai/duel.js';

const pick = (...noms) => noms.map((n) => data.HerosData.find((h) => h.nom === n));
const teams = () => ({ teamA: pick('Faria', 'Baldur', 'Thorak'), teamB: pick('Sukel', 'Oka', 'Skara') });

/** Joue une partie IA contre IA avec les dés de la graine ; renvoie le journal des actions et l'état final. */
function playOut(seed) {
  let s = createGame({ ...teams(), seed });
  const log = [];
  const act = (a) => { s = applyAction(s, a, actionRng(s)); log.push(a); };
  const pending = { bisonPending: 'BISON_CHARGE', handsPending: 'HANDS_RISE', hivePending: 'HIVE_WAKE', stormPending: 'ICE_STORM', tidePending: 'TIDE', augurePending: 'AUGURE_OMEN' };
  act({ type: 'ROLL_INITIATIVE' });
  let n = 0;
  while (s.phase !== 'END' && s.tdj <= 6 && n++ < 2000) {
    const due = Object.keys(pending).find((k) => s[k]);
    if (due) { act({ type: pending[due] }); continue; }
    const acts = aiStep(s, s.phase === 'CLEANUP' ? 'A' : s.currentPlayer, 'normal') ?? (s.phase === 'CLEANUP' ? aiStep(s, 'B', 'normal') : null);
    if (!acts) { act({ type: 'END_TDJ' }); continue; }
    acts.forEach(act);
  }
  return { log, end: s };
}
const replay = (seed, log) => log.reduce((s, a) => applyAction(s, a, actionRng(s)), createGame({ ...teams(), seed }));

test('Journal rejoué : même graine et mêmes actions, même partie au dé près', () => {
  const { log, end } = playOut(123456);
  assert.ok(log.length > 30, `partie trop courte pour prouver quelque chose (${log.length} actions)`);
  assert.equal(end.seq, log.length, 'chaque action appliquée compte pour un numéro');
  assert.deepEqual(replay(123456, log), end);
});

test('Une autre graine donne d\'autres dés', () => {
  const dice = (seed) => { const r = actionRng({ seed, seq: 0 }); return [r(), r(), r(), r()]; };
  assert.notDeepEqual(dice(1), dice(2));
  assert.deepEqual(dice(7), dice(7));
});

test('Deux actions de suite n\'ont pas les mêmes dés, et une action refusée ne consomme pas de numéro', () => {
  const s = createGame({ ...teams(), seed: 99 });
  const a = actionRng(s)(), b = actionRng({ ...s, seq: 1 })();
  assert.notEqual(a, b);
  assert.throws(() => applyAction(s, { type: 'ACTION_QUI_N_EXISTE_PAS' }, actionRng(s)));
  assert.equal(s.seq, 0);
});
