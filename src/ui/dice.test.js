import { test } from 'node:test';
import assert from 'node:assert/strict';
import { diceTimeline, diceRevealMs, readAttackRoll, chanceTimeline, chanceVerdictMs, DODGE_TIMING } from './dice.js';

test('lecture d\'un jet : chaque parade annule une touche, les critiques passent', () => {
  const ev = { type: 'attack', atkDice: [4, 6, 5, 2], defDice: [5, 1, 6], hits: 2, crits: 1, blocks: 2 };
  const { atk, def, cancelled } = readAttackRoll(ev);
  assert.deepEqual(atk.map((d) => d.face), ['hit', 'crit', 'hit', 'miss']);
  assert.equal(cancelled, 2);
  assert.deepEqual(atk.map((d) => !!d.cancelled), [true, false, true, false]);
  assert.deepEqual(def.map((d) => d.face), ['def', 'miss', 'def-crit']);
  assert.deepEqual(def.map((d) => !!d.used), [true, false, true]);
});

test('Aura protectrice : un 6 compte comme une simple touche ; parades en trop inutiles', () => {
  const ev = { type: 'attack', atkDice: [6, 3], defDice: [4, 5], hits: 1, crits: 0, blocks: 2 };
  const { atk, def } = readAttackRoll(ev);
  assert.deepEqual(atk.map((d) => d.face), ['hit', 'miss']);
  assert.deepEqual(def.map((d) => [!!d.used, !!d.wasted]), [[true, false], [false, true]]);
});

test('Exécution : un 5 est aussi un critique', () => {
  const ev = { type: 'attack', atkDice: [5, 6, 4], defDice: [], hits: 1, crits: 2, blocks: 0, critMin: 5 };
  assert.deepEqual(readAttackRoll(ev).atk.map((d) => d.face), ['crit', 'crit', 'hit']);
});

test('chronologie : défense après l\'attaque, résultat en dernier', () => {
  const ev = { type: 'attack', atkDice: [1, 2, 3], defDice: [4, 5] };
  const tl = diceTimeline(ev);
  assert.ok(tl.atkLand(2) < tl.defLand(0));
  assert.ok(tl.defLand(1) < tl.resolve && tl.resolve < tl.result && tl.result < tl.end);
  assert.equal(diceRevealMs(ev), tl.result);
  assert.equal(diceRevealMs({ type: 'heal' }), 0);
});

test('jets de chance : ceux de héros différents roulent ensemble, ceux d\'un même héros se suivent', () => {
  // Une zone qui entrave trois héros : un jet de résistance chacun, tous lancés en même temps.
  const zone = { type: 'chance', chances: [{ heroId: 'B:1' }, { heroId: 'B:2' }, { heroId: 'B:3' }] };
  const tl = chanceTimeline(zone);
  assert.deepEqual([0, 1, 2].map(tl.start), [0, 0, 0]);
  assert.equal(tl.end, DODGE_TIMING.verdict + DODGE_TIMING.hold, 'le temps d\'un seul jet');
  assert.equal(chanceVerdictMs(zone, 2), DODGE_TIMING.verdict);
  // Venin puis résistance de la même cible : le second attend le verdict du premier ; un autre héros roule d'emblée.
  const chain = { type: 'chance', chances: [{ heroId: 'A:1', targetId: 'B:1' }, { heroId: 'B:1' }, { heroId: 'B:2' }] };
  const tc = chanceTimeline(chain);
  assert.equal(tc.start(0), 0);
  assert.ok(tc.start(1) > tc.verdict(0));
  assert.equal(tc.start(2), 0);
  // Les jets d'avant l'attaque restent un par un.
  const pre = { type: 'attack', chances: [{ heroId: 'B:1', before: true }, { heroId: 'B:2', before: true }] };
  assert.ok(chanceTimeline(pre).start(1) > chanceTimeline(pre).verdict(0));
});
