import test from 'node:test';
import assert from 'node:assert/strict';
import { heldView } from './heldView.js';

const hero = (id, over = {}) => ({ id, pv: 10, arm: 2, xp: 1, alive: true, stats: { PV: 13, ARM: 4 }, ...over });

test('sans retenue, la partie est affichée telle quelle', () => {
  const game = { heroes: [hero('A:x')] };
  assert.equal(heldView(game, []), game);
});

test('les dégâts retenus ne sont pas encore retirés des jauges', () => {
  const game = { heroes: [hero('A:x', { pv: 7, arm: 0 }), hero('B:y')] };
  const view = heldView(game, [{ heroId: 'A:x', pv: 3, arm: 2, until: 100 }]);
  assert.deepEqual([view.heroes[0].pv, view.heroes[0].arm], [10, 2]);
  assert.equal(view.heroes[1], game.heroes[1]);
  assert.equal(game.heroes[0].pv, 7, 'la partie elle-même ne change pas');
});

test('un héros mis K.O. reste debout, et l\'XP gagnée attend son annonce', () => {
  const game = { heroes: [hero('A:x', { pv: 0, alive: false }), hero('B:y', { xp: 4 })] };
  const view = heldView(game, [
    { heroId: 'A:x', pv: 5, arm: 0, until: 100 }, { heroId: 'A:x', alive: true, until: 240 },
    { heroId: 'B:y', xp: 3, until: 750 },
  ]);
  assert.deepEqual([view.heroes[0].pv, view.heroes[0].alive], [5, true]);
  assert.equal(view.heroes[1].xp, 1);
});

test('heldView : les critiques du Chant de la terre sont retenus jusqu\'au coup porté', () => {
  const game = { heroes: [], songCrits: { A: { made: 3, taken: 1 }, B: { made: 0, taken: 0 } } };
  const view = heldView(game, [{ song: { team: 'A', field: 'made', n: 2 }, until: 100 }]);
  assert.deepEqual(view.songCrits.A, { made: 1, taken: 1 });
  assert.equal(game.songCrits.A.made, 3);
  assert.equal(heldView({ heroes: [], songCrits: null }, [{ song: { team: 'A', field: 'made', n: 2 }, until: 100 }]).songCrits, null);
});
