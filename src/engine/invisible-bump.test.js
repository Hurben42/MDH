import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, applyAction, getHero, moveOptions } from './game.js';

const plain = (nom) => ({ nom, faction: 'test', role: 'Tank', stats: { PV: 10, ARMURE: 0, DEF: 2, MOUV: 4, ATT: 3, CAC: 1, DIST: 0, SORT: 0, PE: 3 }, competences: [] });
const dice = () => () => 0.5;

function battle(positions) {
  let s = createGame({ teamA: ['A1', 'A2', 'A3'].map(plain), teamB: ['B1', 'B2', 'B3'].map(plain), mapId: 'test' }, dice());
  s = structuredClone(s);
  Object.assign(s, { phase: 'BATTLE', currentPlayer: 'A', activeHeroId: null });
  s.map.obstacles = [];
  s.heroes.forEach((h, i) => Object.assign(h, { placed: true, alive: true, x: i, y: 0 }));
  for (const [id, [x, y]] of Object.entries(positions)) Object.assign(getHero(s, id), { x, y });
  return s;
}

test('ennemi invisible non perçu : sa case paraît libre, on bute dessus et il est débusqué', () => {
  let s = battle({ 'A:A1': [5, 5], 'B:B1': [7, 5] });
  getHero(s, 'B:B1').invisible = true;
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:A1' }, dice());
  assert.ok(moveOptions(s).has('7,5'));
  s = applyAction(s, { type: 'MOVE', x: 8, y: 5, path: [{ x: 6, y: 5 }, { x: 7, y: 5 }, { x: 8, y: 5 }] }, dice());
  const a = getHero(s, 'A:A1'), b = getHero(s, 'B:B1');
  assert.deepEqual([a.x, a.y, a.moved], [6, 5, true]);
  assert.deepEqual([b.invisible, b.exposed], [false, true]);

  // Visible : sa case reste fermée.
  s = battle({ 'A:A1': [5, 5], 'B:B1': [7, 5] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:A1' }, dice());
  assert.ok(!moveOptions(s).has('7,5'));
});
