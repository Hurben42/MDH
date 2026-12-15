import { test } from 'node:test';
import assert from 'node:assert/strict';
import herosData from '../data/HerosData.json' with { type: 'json' };
import { applyAction, createGame } from '../engine/game.js';
import { ARENAS } from '../engine/maps.js';
import { rngFrom } from './brain.js';
import { aiStep } from './duel.js';

const raw = (nom) => herosData.HerosData.find((h) => h.nom === nom);

/**
 * Partie entière jouée par l'IA des deux côtés, geste par geste, comme l'écran la jouerait : `aiStep` pour chaque
 * camp ; les annonces d'arène (bison…) et la fin de tour sont validées comme le ferait le joueur.
 */
function duel(level, seed, mapId, teams = [['Bawal', 'Kaliana', 'Gramdah'], ['Virgil', 'Frigg', 'Hönur']], spy = null) {
  const rng = rngFrom(seed);
  let s = createGame({ teamA: teams[0].map(raw), teamB: teams[1].map(raw), map: ARENAS.find((a) => a.id === mapId), seed });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, rng);
  let n = 0;
  while (s.phase !== 'END' && s.tdj <= 14 && n++ < 3000) {
    if (s.bisonPending) { s = applyAction(s, { type: 'BISON_CHARGE' }, rng); continue; }
    if (s.handsPending) { s = applyAction(s, { type: 'HANDS_RISE' }, rng); continue; }
    if (s.hivePending) { s = applyAction(s, { type: 'HIVE_WAKE' }, rng); continue; }
    if (s.stormPending) { s = applyAction(s, { type: 'ICE_STORM' }, rng); continue; }
    if (s.tidePending) { s = applyAction(s, { type: 'TIDE' }, rng); continue; }
    if (s.augurePending) { s = applyAction(s, { type: 'AUGURE_OMEN' }, rng); continue; }
    const acts = aiStep(s, s.phase === 'CLEANUP' ? 'A' : s.currentPlayer, level, rng)
      ?? (s.phase === 'CLEANUP' ? aiStep(s, 'B', level, rng) : null);
    if (!acts) {
      assert.equal(s.phase, 'CLEANUP', `l'IA reste sans geste en ${s.phase} (tour ${s.tdj}, ${s.currentPlayer})`);
      s = applyAction(s, { type: 'END_TDJ' }, rng);
      continue;
    }
    for (const a of acts) { spy?.(a); s = applyAction(s, a, rng); }
  }
  return s;
}

for (const [level, mapId] of [['facile', 'kawap'], ['normal', 'necro'], ['difficile', 'devian'], ['normal', 'scribs']]) {
  test(`IA ${level} : une partie entière sans geste refusé (${mapId})`, () => {
    const s = duel(level, 7, mapId);
    assert.ok(s.phase === 'END' || s.tdj > 14, `partie inachevée : ${s.phase}, tour ${s.tdj}`);
  });
}

test('IA : sur le Sanctuaire des augures, elle active des pierres levées', () => {
  const s = duel('normal', 7, 'scribs');
  assert.ok(s.log.some((l) => /active (une pierre levée|l'œuf du Grand nid)/.test(l.text ?? l)), 'aucune pierre activée de toute la partie');
});

test('IA Kosmo : elle pose des étoiles et la partie se joue sans blocage', () => {
  const rng = rngFrom(11);
  let s = createGame({ teamA: ['Vega', 'Rigel', 'Sirius'].map(raw), teamB: ['Mira', 'Deneb', 'Algol'].map(raw), map: ARENAS[0], seed: 11 });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, rng);
  let n = 0, placed = 0;
  while (s.phase !== 'END' && s.tdj <= 6 && n++ < 2000) {
    if (s.bisonPending) { s = applyAction(s, { type: 'BISON_CHARGE' }, rng); continue; }
    if (s.handsPending) { s = applyAction(s, { type: 'HANDS_RISE' }, rng); continue; }
    if (s.hivePending) { s = applyAction(s, { type: 'HIVE_WAKE' }, rng); continue; }
    if (s.stormPending) { s = applyAction(s, { type: 'ICE_STORM' }, rng); continue; }
    if (s.tidePending) { s = applyAction(s, { type: 'TIDE' }, rng); continue; }
    if (s.augurePending) { s = applyAction(s, { type: 'AUGURE_OMEN' }, rng); continue; }
    const acts = aiStep(s, s.phase === 'CLEANUP' ? 'A' : s.currentPlayer, 'difficile', rng) ?? (s.phase === 'CLEANUP' ? aiStep(s, 'B', 'difficile', rng) : null);
    if (!acts) { assert.equal(s.phase, 'CLEANUP'); s = applyAction(s, { type: 'END_TDJ' }, rng); continue; }
    for (const a of acts) s = applyAction(s, a, rng);
    placed = Math.max(placed, s.stars?.length ?? 0);
  }
  assert.ok(placed >= 2, `étoiles posées au plus : ${placed}`);
});

test('IA : avec Félix, elle lève ses morts et les fait agir (frapper ou se replacer)', () => {
  const seen = { summon: 0, attack: 0 };
  duel('difficile', 12, 'necro', [['Bawal', 'Kaliana', 'Gramdah'], ['Félix', 'Oktav', 'Herni']], (a) => {
    if (a.type === 'MINION_ATTACK' || a.type === 'MINION_MOVE') seen.attack++;
  }).log.forEach((l) => { if (/revenant|goule|Charnier/i.test(l.text ?? l)) seen.summon++; });
  assert.ok(seen.summon > 0, 'aucune invocation de toute la partie');
  assert.ok(seen.attack > 0, 'ses invocations n\'ont jamais agi');
});
