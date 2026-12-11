import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyAction, getHero, moveOptions, rangedTargets } from '../engine/game.js';
import { LESSONS } from './lessons.js';
import { lessonGame, scriptedRng } from './setup.js';
import { advance, autoAction, guard, next, rngFor, stepOf } from './runner.js';

const lesson = (id) => LESSONS.find((l) => l.id === id);

/**
 * Joue une leçon comme l'écran : l'élève enchaîne `moves` (chacun doit être permis), l'adversaire joue seul,
 * « Suivant » passe les étapes de lecture. Renvoie l'état final et le n° d'étape atteint.
 */
function play(l, moves) {
  let g = lessonGame(l.setup);
  let i = advance(l, 0, g);
  const queue = [...moves];
  for (let guardN = 0; guardN < 200 && stepOf(l, i); guardN++) {
    const auto = autoAction(l, g);
    if (auto) { g = applyAction(g, auto, rngFor(l, i, auto)); i = advance(l, i, g); continue; }
    // Lecture, ou geste dans l'interface (fiche, vue, son…) : rien à jouer dans la partie.
    if (stepOf(l, i).next || stepOf(l, i).watch) { i = next(l, i, g); continue; }
    const a = queue.shift();
    assert.ok(a, `${l.id} : étape ${i} sans action de l'élève (${stepOf(l, i).text.slice(0, 50)})`);
    assert.equal(guard(l, i, g, a), null, `${l.id} : ${a.type} refusé à l'étape ${i}`);
    g = applyAction(g, a, rngFor(l, i, a));
    i = advance(l, i, g);
  }
  return { g, i };
}

test('chaque leçon part d\'une partie au tour 1, l\'élève commence', () => {
  for (const l of LESSONS) {
    const g = lessonGame(l.setup);
    assert.equal(g.phase, 'BATTLE');
    assert.equal(g.currentPlayer, 'A');
    for (const h of [...l.setup.a, ...l.setup.b]) {
      const hero = g.heroes.find((x) => x.nom === h.nom);
      assert.deepEqual([hero.x, hero.y], [h.x, h.y], `${l.id} : ${h.nom}`);
    }
  }
});

test('dés prévus : une file de faces, puis le hasard', () => {
  const r = scriptedRng([6, 1]);
  assert.equal(Math.floor(r() * 6) + 1, 6);
  assert.equal(Math.floor(r() * 6) + 1, 1);
  assert.equal(r.used, 2);
  assert.ok(r() < 1);
});

test('leçon 0 : lecture et tour de l\'interface, sans coup à jouer', () => {
  const { i } = play(lesson('but'), []);
  assert.equal(i, lesson('but').steps.length);
});

test('leçon 1 : marcher, courir, contourner', () => {
  const l = lesson('deplacement');
  let g = lessonGame(l.setup);
  // Un autre héros, une autre case : refusés.
  assert.match(guard(l, 0, g, { type: 'MOVE', x: 4, y: 8 }), /consigne/);
  g = applyAction(g, { type: 'ACTIVATE', heroId: 'A:Bawal' });
  assert.equal(guard(l, 1, g, { type: 'MOVE', x: 5, y: 8 }), 'Vise la case dorée.');
  assert.ok(moveOptions(g).has('5,9'), 'case dorée atteignable');
  const { g: end, i } = play(l, [
    { type: 'ACTIVATE', heroId: 'A:Bawal' }, { type: 'MOVE', x: 5, y: 9 }, { type: 'END_ACTIVATION' },
    { type: 'ACTIVATE', heroId: 'A:Bawal' }, { type: 'START_RUN' }, { type: 'MOVE', x: 5, y: 13 }, { type: 'END_ACTIVATION' },
  ]);
  assert.equal(i, l.steps.length);
  assert.deepEqual([getHero(end, 'A:Bawal').x, getHero(end, 'A:Bawal').y], [5, 13]);
});

test('leçon 2 : 3 dégâts, 2 sur l\'armure, 1 PV', () => {
  const l = lesson('cac');
  const { g, i } = play(l, [
    { type: 'ACTIVATE', heroId: 'A:Bawal' }, { type: 'MOVE', x: 8, y: 8 }, { type: 'MELEE', targetId: 'B:Frigg' }, { type: 'END_ACTIVATION' },
  ]);
  assert.equal(i, l.steps.length);
  const f = getHero(g, 'B:Frigg');
  assert.equal(f.pv, f.stats.PV - 1);
  assert.equal(f.arm, 0);
});

test('leçon 3 : le totem cache Frigg, la case dorée la montre', () => {
  const l = lesson('distance');
  let g = applyAction(lessonGame(l.setup), { type: 'ACTIVATE', heroId: 'A:Kaliana' });
  assert.deepEqual(rangedTargets(g), []);
  g = applyAction(g, { type: 'MOVE', x: 10, y: 10 });
  assert.deepEqual(rangedTargets(g).map((h) => h.id), ['B:Frigg']);
  const { g: end, i } = play(l, [
    { type: 'ACTIVATE', heroId: 'A:Kaliana' }, { type: 'MOVE', x: 10, y: 10 }, { type: 'RANGED', targetId: 'B:Frigg' }, { type: 'END_ACTIVATION' },
  ]);
  assert.equal(i, l.steps.length);
  assert.ok(getHero(end, 'B:Frigg').pv < getHero(end, 'B:Frigg').stats.PV);
});

test('leçon 4 : Court-jus, Insaisissable, Rayon brûlant sur deux ennemis', () => {
  const l = lesson('competences');
  const { g, i } = play(l, [
    { type: 'ACTIVATE', heroId: 'A:Bawal' }, { type: 'USE_SKILL', index: 3, targetId: 'B:Frigg' }, { type: 'END_ACTIVATION' },
    { type: 'ACTIVATE', heroId: 'A:Kaliana' }, { type: 'MOVE', x: 8, y: 9 }, { type: 'USE_SKILL', index: 0 }, { type: 'END_ACTIVATION' },
  ]);
  assert.equal(i, l.steps.length);
  assert.equal(getHero(g, 'A:Bawal').pv, getHero(g, 'A:Bawal').stats.PV, 'l\'attaque de Frigg est annulée');
    const v = getHero(g, 'B:Virgil');
  assert.ok(v.pv + v.arm < v.stats.PV + v.stats.ARM, 'Virgil touché par le rayon');
});

test('leçon 5 : trois activations, puis le tour suivant', () => {
  const l = lesson('tour');
  const { g, i } = play(l, [
    { type: 'ACTIVATE', heroId: 'A:Bawal' }, { type: 'END_ACTIVATION' },
    { type: 'ACTIVATE', heroId: 'A:Kaliana' }, { type: 'END_ACTIVATION' },
    { type: 'ACTIVATE', heroId: 'A:Gramdah' }, { type: 'END_ACTIVATION' },
  ]);
  assert.equal(i, l.steps.length);
  assert.equal(g.tdj, 2);
});
