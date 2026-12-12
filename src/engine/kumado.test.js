// Kumado (Hexapoda) : Aragoto, Éventail de scène, Trappe de scène, Mie, Jet corrosif, Nuage de punaise.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, effStat } from './game.js';
import { hasCondition } from './core.js';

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
  const a = [byName('Kumado'), plain('X'), plain('Y')], b = [plain('E', enemy), plain('F'), plain('G')];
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
const end = (s) => applyAction(s, { type: 'END_ACTIVATION' });
const skill = (comp) => byName('Kumado').competences.findIndex((c) => c.nom === comp);
const use = (s, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: skill(comp), ...extra }, rng);
const kumado = (s) => getHero(s, 'A:Kumado');
function nextTdj(s) {
  const tdj = s.tdj;
  for (let guard = 0; s.tdj === tdj && guard < 20; guard++) {
    if (s.phase === 'CLEANUP') { s = applyAction(s, { type: 'END_TDJ' }); break; }
    if (s.activeHeroId) { s = end(s); continue; }
    const next = s.heroes.find((h) => h.alive && !h.activated && h.team === s.currentPlayer) ?? s.heroes.find((h) => h.alive && !h.activated);
    s = end(act(s, next.id));
  }
  return s;
}

const E = (s) => getHero(s, 'B:E');
const fire = (s, rng) => applyAction(s, { type: 'RANGED', targetId: 'B:E' }, rng);

test('Aragoto : +1D à distance sans déplacement, perdu après une marche ou la Trappe de scène', () => {
  let s = act(battle({ 'A:Kumado': [5, 5], 'B:E': [8, 5] }), 'A:Kumado');
  s = fire(s, dice(1));
  assert.equal(s.lastEvent.atkDice.length, 6);
  s = act(battle({ 'A:Kumado': [5, 5], 'B:E': [8, 5] }), 'A:Kumado');
  s = applyAction(s, { type: 'MOVE', x: 5, y: 6 });
  s = fire(s, dice(1));
  assert.equal(s.lastEvent.atkDice.length, 5);
  s = act(battle({ 'A:Kumado': [5, 5], 'B:E': [8, 5] }), 'A:Kumado');
  s = use(s, 'Trappe de scène', { cell: { x: 5, y: 7 } });
  assert.deepEqual([kumado(s).x, kumado(s).y], [5, 7]);
  s = fire(s, dice(1));
  assert.equal(s.lastEvent.atkDice.length, 5);
});

test('Éventail de scène : +1D DEF jusqu\'à la fin du tour de jeu', () => {
  let s = act(battle({ 'A:Kumado': [5, 5] }), 'A:Kumado');
  s = use(s, 'Éventail de scène');
  assert.equal(effStat(kumado(s), 'DEF'), 5);
  s = nextTdj(s);
  assert.equal(effStat(kumado(s), 'DEF'), 4);
});

test('Trappe de scène : quitte le corps à corps', () => {
  let s = act(battle({ 'A:Kumado': [5, 5], 'B:E': [6, 5] }), 'A:Kumado');
  s = use(s, 'Trappe de scène', { cell: { x: 3, y: 4 } });
  assert.deepEqual([kumado(s).x, kumado(s).y], [3, 4]);
  assert.equal(kumado(s).engagedWith.length, 0);
});

test('Mie : épuisement, -1 PE pour l\'équipe adverse', () => {
  let s = act(battle({ 'A:Kumado': [5, 5], 'B:E': [9, 5] }), 'A:Kumado');
  const before = s.pe.B;
  s = use(s, 'Mie', { targetId: 'B:E' });
  assert.equal(s.pe.B, before - 1);
});

test('Jet corrosif : poison et brûlure sur un critique, rien sinon', () => {
  let s = act(battle({ 'A:Kumado': [5, 5], 'B:E': [8, 5] }), 'A:Kumado');
  s = use(s, 'Jet corrosif', { targetId: 'B:E' }, dice(6));
  assert.ok(hasCondition(E(s), 'Poison') && hasCondition(E(s), 'Brûlure'));
  s = act(battle({ 'A:Kumado': [5, 5], 'B:E': [8, 5] }), 'A:Kumado');
  s = use(s, 'Jet corrosif', { targetId: 'B:E' }, dice(4));
  assert.ok(!hasCondition(E(s), 'Poison') && !hasCondition(E(s), 'Brûlure'));
  assert.ok(E(s).pv < 20);
});

test('Nuage de punaise : -2 PV et brûlure sur une ligne de 4 cases', () => {
  let s = act(battle({ 'A:Kumado': [5, 5], 'B:E': [7, 5], 'B:F': [9, 5], 'B:G': [10, 5] }), 'A:Kumado');
  s.pe.A = 9;
  s = use(s, 'Nuage de punaise', { cell: { x: 6, y: 5 } });
  for (const id of ['B:E', 'B:F']) { assert.equal(getHero(s, id).pv, 18); assert.ok(hasCondition(getHero(s, id), 'Brûlure')); }
  assert.equal(getHero(s, 'B:G').pv, 20);
});
