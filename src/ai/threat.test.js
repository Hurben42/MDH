import { test } from 'node:test';
import assert from 'node:assert/strict';
import herosData from '../data/HerosData.json' with { type: 'json' };
import { createGame } from '../engine/game.js';
import { ARENAS } from '../engine/maps.js';
import { killChance, expectedHit } from './threat.js';
import { draftTeam, factionPick, trioScore } from './draft.js';

const raw = (nom) => herosData.HerosData.find((h) => h.nom === nom);

/** Deux héros face à face, posés à la main, en pleine bataille. */
function duo(attacker, target, gap, { pv = null, unlockAll = true } = {}) {
  const s = createGame({ teamA: [raw(attacker)], teamB: [raw(target)], map: ARENAS.find((a) => a.id === 'devian'), seed: 1 });
  const [a, t] = s.heroes;
  Object.assign(a, { placed: true, x: 2, y: 9 });
  Object.assign(t, { placed: true, x: 2 + gap, y: 9 });
  if (pv != null) t.pv = pv;
  if (unlockAll) a.unlocked = a.competences.map((_, i) => i);
  s.phase = 'BATTLE';
  s.pe = { A: 10, B: 10 };
  return { s, a, t };
}

test('menace : Plein cœur exécute à coup sûr une cible à 4 PV au contact', () => {
  const { s, a, t } = duo('Jindo', 'Kaliana', 1, { pv: 4 });
  assert.equal(killChance(s, a, t, 10), 1);
});

test('menace : hors de portée, aucune menace', () => {
  const { s, a, t } = duo('Jindo', 'Kaliana', 14, { pv: 4 });
  assert.equal(killChance(s, a, t, 10), 0);
});

test('menace : sans PE, pas d\'exécution', () => {
  const { s, a, t } = duo('Jindo', 'Kaliana', 1, { pv: 4 });
  assert.ok(killChance(s, a, t, 0) === 0);
});

test('menace : une cible pleine de vie est moins menacée qu\'une cible entamée', () => {
  const full = duo('Brakkar', 'Sukel', 1);
  const low = duo('Brakkar', 'Sukel', 1, { pv: 3 });
  assert.ok(killChance(full.s, full.a, full.t, 10) < killChance(low.s, low.a, low.t, 10));
});

test('menace : les critiques ne passent pas contre un Drakko', () => {
  const { t } = duo('Kaliana', 'Brakkar', 1);
  assert.ok(expectedHit(t, 6, { critMin: 4 }) <= expectedHit({ ...t, passives: [] }, 6, { critMin: 4 }));
});

test('sélection : le niveau difficile prend un trio mieux noté que le hasard', () => {
  const pool = herosData.HerosData.filter((h) => h.faction === 'nain');
  const best = draftTeam(pool, { level: 'difficile', rng: () => 0.5 }).map((h) => h.nom);
  assert.equal(best.length, 3);
  const random = ['Bromm', 'Korso', 'Brenna'];
  assert.ok(trioScore(best) > trioScore(random));
});

test('sélection : la faction choisie fait partie des options', () => {
  const f = factionPick(['nain', 'drakko', 'kawap'], 'zamba', { level: 'difficile' });
  assert.ok(['nain', 'drakko', 'kawap'].includes(f));
});

test('fin de partie : avec de l\'avance, un héros à 4 PV fuit l\'assassin qui peut l\'exécuter', async () => {
  const { applyAction } = await import('../engine/game.js');
  const { setLevel, playActivation, rngFrom } = await import('./brain.js');
  const { diagDistance } = await import('../engine/grid.js');
  const s0 = createGame({ teamA: ['Sukel', 'Kujom', 'Koav'].map(raw), teamB: ['Jindo', 'Akito', 'Sono'].map(raw), map: ARENAS.find((a) => a.id === 'devian'), seed: 3 });
  const pos = { Sukel: [8, 9], Kujom: [2, 16], Koav: [3, 16], Jindo: [9, 9], Akito: [16, 2], Sono: [15, 2] };
  for (const h of s0.heroes) { Object.assign(h, { placed: true, x: pos[h.nom][0], y: pos[h.nom][1] }); if (h.team === 'B') h.unlocked = h.competences.map((_, i) => i); }
  const sukel = s0.heroes.find((h) => h.nom === 'Sukel');
  sukel.pv = 4;
  Object.assign(s0, { phase: 'BATTLE', tdj: 12, pe: { A: 10, B: 10 }, currentPlayer: 'A', score: { A: { ko: 2 }, B: { ko: 0 } } });
  setLevel('difficile');
  const s = playActivation(applyAction(s0, { type: 'ACTIVATE', heroId: sukel.id }, () => 0.5), 'A', rngFrom(5));
  const su = s.heroes.find((h) => h.nom === 'Sukel'), jindo = s.heroes.find((h) => h.nom === 'Jindo');
  assert.ok(diagDistance(su, jindo) >= 7, `Sukel reste à ${diagDistance(su, jindo)} cases de Jindo`);
});
