import test from 'node:test';
import assert from 'node:assert/strict';
import herosData from '../data/HerosData.json' with { type: 'json' };
import { createGame, applyAction, getHero, meleeTargets, skillTargets } from './game.js';
import { hasCondition } from './core.js';

const byName = (n) => herosData.HerosData.find((h) => h.nom === n);
const INIT = { A: [6, 6], B: [1, 1], winner: 'A', rerolls: 0, ties: [] };
const idx = (nom) => byName('Azrok').competences.findIndex((c) => c.nom === nom);
/** Dés imposés : chaque valeur (1 à 6) dans l'ordre, puis la dernière en boucle. */
const dice = (...faces) => { let i = 0; return () => (faces[Math.min(i++, faces.length - 1)] - 0.5) / 6; };

/** Azrok, Kalha et Flink contre Brumin, Thorak et Faria, sur un plateau nu, Azrok actif, tout éveillé. */
function battle(pos) {
  let s = createGame({ teamA: [byName('Azrok'), byName('Kalha'), byName('Flink')], teamB: ['Brumin', 'Thorak', 'Faria'].map(byName), initiative: INIT, firstPlayer: 'A' });
  s = structuredClone(s);
  s.map = { ...s.map, obstacles: [], portals: [], bases: [] };
  for (const h of s.heroes) { const [x, y] = pos[h.id]; Object.assign(h, { x, y, placed: true }); }
  Object.assign(s, { phase: 'BATTLE', currentPlayer: 'A', activeHeroId: 'A:Azrok', pe: { A: 10, B: 10 }, tdj: 1 });
  const a = getHero(s, 'A:Azrok');
  a.unlocked = a.competences.map((_, i) => i);
  return s;
}
const POS = { 'A:Azrok': [5, 5], 'A:Kalha': [0, 0], 'A:Flink': [0, 2], 'B:Brumin': [12, 12], 'B:Thorak': [12, 10], 'B:Faria': [12, 8] };
const use = (s, nom, extra, rng = () => 0.5) => applyAction(s, { type: 'USE_SKILL', index: idx(nom), ...extra }, rng);
const life = (s, id) => { const h = getHero(s, id); return h.pv + h.arm; };
const at = (s, id) => { const h = getHero(s, id); return [h.x, h.y]; };

test('Azrok : pas d\'attaque au corps à corps, les passifs des Drakkos et du chasseur', () => {
  const s = battle({ ...POS, 'B:Thorak': [6, 5] });
  const a = getHero(s, 'A:Azrok');
  assert.deepEqual(meleeTargets(s), []);
  for (const p of ['auraProtectrice', 'braiseAuBec', 'sansArme', 'roleTireur']) assert.ok(a.passives.includes(p), p);
  assert.deepEqual([a.stats.PV, a.stats.ARM, a.stats.DEF, a.stats.MOUV, a.stats.TIR, a.stats.DIST], [16, 0, 3, 4, 5, 4]);
});

test('Recul : une case libre à 2 cases, même engagé', () => {
  let s = battle({ ...POS, 'B:Thorak': [6, 5] });
  const cells = skillTargets(s, getHero(s, 'A:Azrok'), idx('Recul'));
  assert.ok(cells.some((c) => c.x === 3 && c.y === 3) && !cells.some((c) => c.x === 2 && c.y === 5) && !cells.some((c) => c.x === 6 && c.y === 5));
  s = use(s, 'Recul', { cell: { x: 3, y: 4 } });
  assert.deepEqual(at(s, 'A:Azrok'), [3, 4]);
  assert.equal(s.pe.A, 9);
});

test('Coup de crosse : repousse de 2 cases un ennemi voisin, diagonale comprise, sans dégât', () => {
  let s = battle({ ...POS, 'B:Thorak': [6, 6], 'B:Faria': [5, 7] });
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Azrok'), idx('Coup de crosse')), ['B:Thorak']);
  const before = life(s, 'B:Thorak');
  s = use(s, 'Coup de crosse', { targetId: 'B:Thorak' });
  assert.equal(life(s, 'B:Thorak'), before);
  const [x, y] = at(s, 'B:Thorak');
  assert.equal(Math.abs(x - 6) + Math.abs(y - 6), 2);
});

test('Double détente : deux jets séparés, 5 dés puis 3 dés, sur une ou deux cibles', () => {
  let s = battle({ ...POS, 'B:Thorak': [8, 5], 'B:Faria': [5, 8] });
  const rolls = [];
  const two = applyAction(s, { type: 'USE_SKILL', index: idx('Double détente'), targetIds: ['B:Thorak', 'B:Faria'] }, dice(4));
  for (const e of two.events ?? []) if (e.atkDice) rolls.push([e.targetId, e.atkDice.length]);
  if (!rolls.length) rolls.push(...two.log.filter((l) => l.atkDice).map((l) => [l.targetId, l.atkDice.length]));
  assert.equal(two.lastEvent.atkDice.length, 3);
  assert.equal(two.lastEvent.targetId, 'B:Faria');
  assert.ok(life(two, 'B:Thorak') < life(s, 'B:Thorak'));
  // Une seule cible : elle reçoit les deux tirs.
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Double détente'), targetIds: ['B:Thorak'] }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 3);
  assert.equal(s.lastEvent.targetId, 'B:Thorak');
  assert.equal(s.pe.A, 7);
});

test('Braise au bec : la brûlure à 2 cases ou moins, pas au-delà', () => {
  let s = battle({ ...POS, 'B:Thorak': [7, 5], 'B:Faria': [5, 9] });
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Thorak' }, dice(6, 6, 6, 6, 6, 1));
  assert.ok(hasCondition(getHero(s, 'B:Thorak'), 'Brûlure'));
  let far = battle({ ...POS, 'B:Thorak': [7, 5], 'B:Faria': [5, 9] });
  far = applyAction(far, { type: 'RANGED', targetId: 'B:Faria' }, dice(6, 6, 6, 6, 6, 1));
  assert.ok(life(far, 'B:Faria') < life(battle(POS), 'B:Faria'));
  assert.ok(!hasCondition(getHero(far, 'B:Faria'), 'Brûlure'));
});

test('Gueule de l\'enfer : éventail de 3 × 2, -2 PV et recul pour tous, alliés compris ; Azrok recule', () => {
  // Tir vers +x : cases x 6-7, y 4-6. Thorak (6,4), Flink allié (7,6), Faria hors zone (8,5), Brumin sur le côté (5,6).
  let s = battle({ ...POS, 'B:Thorak': [6, 4], 'A:Flink': [7, 6], 'B:Faria': [8, 5], 'B:Brumin': [5, 6] });
  const before = Object.fromEntries(['B:Thorak', 'A:Flink', 'B:Faria', 'B:Brumin'].map((id) => [id, life(s, id)]));
  s = use(s, 'Gueule de l\'enfer', { cell: { x: 6, y: 5 } }, dice(3));
  assert.equal(life(s, 'B:Thorak'), before['B:Thorak'] - 2);
  assert.equal(life(s, 'A:Flink'), before['A:Flink'] - 2);
  assert.equal(life(s, 'B:Faria'), before['B:Faria']);
  assert.equal(life(s, 'B:Brumin'), before['B:Brumin']);
  assert.deepEqual(at(s, 'B:Thorak'), [7, 4]);
  assert.deepEqual(at(s, 'A:Flink'), [8, 6]);
  assert.deepEqual(at(s, 'A:Azrok'), [4, 5]);
  assert.ok(hasCondition(getHero(s, 'B:Thorak'), 'Brûlure') && hasCondition(getHero(s, 'A:Flink'), 'Brûlure'));
  // Brûlure ratée sur un 2.
  let miss = battle({ ...POS, 'B:Thorak': [6, 4] });
  miss = use(miss, 'Gueule de l\'enfer', { cell: { x: 7, y: 5 } }, dice(2));
  assert.ok(!hasCondition(getHero(miss, 'B:Thorak'), 'Brûlure'));
});
