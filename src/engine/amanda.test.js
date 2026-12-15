// Amanda (Nécro) : Ligne de mire, Sang-froid, Mèche courte, Flamme témoin, Pluie de cire, Souffle retenu, Veillée funèbre.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, effStat, rangedTargets, skillTargets } from './game.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const byName = (n) => HEROS.find((h) => h.nom === n);
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom, stats = {}) => ({
  nom, faction: 'test', role: 'Guerrier', competences: [],
  stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 0, PE: 3, ...stats },
});
const map = {
  width: 12, height: 12, obstacles: [],
  startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) },
};
function battle(pos = {}, enemy = {}) {
  const a = [byName('Amanda'), plain('X'), plain('Y')], b = [plain('E', enemy), plain('F'), plain('G')];
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i].nom}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i].nom}`, x: 11, y: i });
  }
  for (const [id, [x, y]] of Object.entries(pos)) Object.assign(getHero(s, id), { x, y });
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  return s;
}
const act = (s, id) => applyAction(s, { type: 'ACTIVATE', heroId: id });
const skill = (comp) => byName('Amanda').competences.findIndex((c) => c.nom === comp);
const use = (s, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: skill(comp), ...extra }, rng);
const amanda = (s) => getHero(s, 'A:Amanda');
const E = (s) => getHero(s, 'B:E');
const far = { 'A:Amanda': [2, 5], 'B:E': [7, 5], 'B:F': [11, 0], 'B:G': [11, 11] };

test('Ligne de mire : pas de tir sur un ennemi à 2 cases ou moins', () => {
  let s = act(battle({ ...far, 'B:E': [4, 5] }), 'A:Amanda');
  assert.ok(!rangedTargets(s).some((t) => t.id === 'B:E'));
  assert.ok(!skillTargets(s, amanda(s), skill('Veillée funèbre')).includes('B:E'));
  assert.ok(skillTargets(s, amanda(s), skill('Flamme témoin')).includes('B:E'));
  s = act(battle({ ...far, 'B:E': [5, 5] }), 'A:Amanda');
  assert.ok(rangedTargets(s).some((t) => t.id === 'B:E'));
});

test('Sang-froid : critique sur 5 si aucun ennemi à 3 cases ou moins', () => {
  let s = act(battle(far), 'A:Amanda');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(5, 1));
  assert.equal(s.lastEvent.atkDice.length, 5);
  assert.equal(s.lastEvent.critMin, 5);
  s = act(battle({ ...far, 'B:E': [5, 5] }), 'A:Amanda');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(5, 1));
  assert.equal(s.lastEvent.critMin, 6);
});

test('Mèche courte : elle recule de 2 cases, même engagée', () => {
  let s = act(battle({ ...far, 'B:E': [3, 5] }), 'A:Amanda');
  s = use(s, 'Mèche courte', { cell: { x: 0, y: 5 } });
  assert.deepEqual([amanda(s).x, amanda(s).y], [0, 5]);
});

test('Flamme témoin : +1D contre l\'ennemi allumé', () => {
  let s = act(battle(far), 'A:Amanda');
  s = use(s, 'Flamme témoin', { targetId: 'B:E' });
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(1));
  assert.equal(s.lastEvent.atkDice.length, 6);
});

test('Pluie de cire : 3 zones de 2 × 2, -1 PV et -2 MOUV, une seule fois par ennemi', () => {
  let s = act(battle({ 'A:Amanda': [2, 5], 'B:E': [7, 5], 'B:F': [8, 2], 'B:G': [11, 11] }), 'A:Amanda');
  const mouv = effStat(E(s), 'MOUV');
  s = use(s, 'Pluie de cire', { cells: [{ x: 6, y: 4 }, { x: 7, y: 5 }, { x: 7, y: 1 }] });
  assert.equal(E(s).pv, 19);
  assert.equal(effStat(E(s), 'MOUV'), mouv - 2);
  assert.equal(getHero(s, 'B:F').pv, 19);
  assert.equal(getHero(s, 'B:G').pv, 20);
  assert.throws(() => use(act(battle(far), 'A:Amanda'), 'Pluie de cire', { cells: [{ x: 11, y: 5 }] }));
});

test('Souffle retenu : +2D sans déplacement, impossible sinon', () => {
  let s = act(battle(far), 'A:Amanda');
  s = use(s, 'Souffle retenu', { targetId: 'B:E' }, dice(1));
  assert.equal(s.lastEvent.atkDice.length, 7);
  s = act(battle(far), 'A:Amanda');
  s = applyAction(s, { type: 'MOVE', x: 2, y: 4 });
  assert.throws(() => use(s, 'Souffle retenu', { targetId: 'B:E' }, dice(1)), /déplacement/);
});

test('Veillée funèbre : 3 dés, critique sur 3+, +1 PV par critique', () => {
  let s = act(battle(far), 'A:Amanda');
  s.pe.A = 9; amanda(s).pv = 5;
  s = use(s, 'Veillée funèbre', { targetId: 'B:E' }, dice(3, 4, 2, 1, 1, 1, 1));
  assert.equal(s.lastEvent.atkDice.length, 3);
  assert.equal(s.lastEvent.critMin, 3);
  assert.equal(s.lastEvent.crits, 2);
  assert.equal(amanda(s).pv, 5 + 2);
});
