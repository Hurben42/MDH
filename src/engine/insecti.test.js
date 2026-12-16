import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addCondition } from './core.js';
import { createGame, applyAction, getHero, effStat, hasCondition, heroOptions, LAST_TDJ, RuleError } from './game.js';
import { INSECTI, insectiOf, insectiNext, insectiShiftOptions } from './hexapoda.js';
import { swarms } from './combat.js';
import { insectiAction } from '../ai/duel.js';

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
const HEXA = ['Akito', 'Jindo', 'Wagu'];
/** Partie en combat : trois Hexapoda (A) contre trois héros simples (B) ; `rng` tire le cran de départ. */
function battle(rng = dice(1)) {
  const a = HEXA.map(byName), b = [plain('E'), plain('F'), plain('G')];
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true }, rng);
  // La roue est tirée avant la pose : les deux joueurs connaissent le cran du tour 1 en plaçant.
  assert.equal(s.phase, 'PLACEMENT');
  assert.ok(s.insecti.A);
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i].nom}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i].nom}`, x: 11, y: i });
  }
  assert.equal(getHero(s, `A:${a[0].nom}`).cycle, insectiOf(s, 'A').id);
  return s;
}
/** Joue toutes les activations jusqu'à la fenêtre de fin de tour (ou le tour suivant). */
function toCleanup(s) {
  const tdj = s.tdj;
  for (let i = 0; i < 20 && s.phase === 'BATTLE' && s.tdj === tdj; i++) {
    if (s.activeHeroId) { s = applyAction(s, { type: 'END_ACTIVATION' }); continue; }
    const h = s.heroes.find((x) => x.alive && !x.activated && x.team === s.currentPlayer);
    s = applyAction(s, { type: 'ACTIVATE', heroId: h.id });
  }
  return s;
}
/** Place la roue de A sur le cran `id` (dans l'ordre de la partie). */
const at = (s, id) => { const w = s.insecti.A, i = INSECTI.findIndex((c) => c.id === id); w.pos = w.order.indexOf(i); w.at = i; };

test('Insecti-cycle : les huit Hexapoda ont le passif, le départ n\'est jamais l\'Essaimage', () => {
  for (const h of HEROS.filter((x) => x.faction === 'hexapoda')) {
    const s = createGame({ teamA: [h, plain('X'), plain('Y')], teamB: [plain('E'), plain('F'), plain('G')], map });
    assert.ok(getHero(s, `A:${h.nom}`).passives.includes('insectiCycle'), h.nom);
    assert.ok(getHero(s, `A:${h.nom}`).passives.includes('essaim'), h.nom);
  }
  const seen = new Set();
  for (const f of [1, 2, 3, 4, 5, 6]) {
    const s = battle(dice(f));
    assert.equal(s.insecti.B, undefined);
    seen.add(insectiOf(s, 'A').id);
  }
  assert.ok(!seen.has('essaimage'));
  assert.ok(seen.size >= 3);
});

test('Insecti-cycle : la roue avance d\'un cran par tour, et revient à la Couvée après l\'Essaimage', () => {
  let s = battle();
  at(s, 'envol');
  s = toCleanup(s);
  assert.equal(s.phase, 'CLEANUP');
  assert.equal(insectiNext(s, 'A').id, 'essaimage');
  s = applyAction(s, { type: 'END_TDJ' });
  assert.equal(insectiOf(s, 'A').id, 'essaimage');
  assert.equal(getHero(s, 'A:Akito').cycle, 'essaimage');
  s = applyAction(toCleanup(s), { type: 'END_TDJ' });
  assert.equal(insectiOf(s, 'A').id, 'couvee');
});

test('Insecti-cycle : une fois par partie, reculer garde le cran, avancer en saute un ; jamais l\'Essaimage deux fois', () => {
  let s = toCleanup(battle());
  at(s, 'mue');
  const o = insectiShiftOptions(s, 'A', LAST_TDJ);
  assert.equal(o.normal.id, 'envol');
  assert.equal(o.back.id, 'mue');
  assert.equal(o.forward.id, 'essaimage');
  s = applyAction(s, { type: 'INSECTI_SHIFT', team: 'A', dir: -1 });
  assert.equal(insectiNext(s, 'A').id, 'mue');
  assert.throws(() => applyAction(s, { type: 'INSECTI_SHIFT', team: 'A', dir: 1 }), RuleError);
  s = applyAction(s, { type: 'END_TDJ' });
  assert.equal(insectiOf(s, 'A').id, 'mue');
  // Le changement a servi : la fenêtre de fin de tour ne s'ouvre plus pour lui (personne n'a d'état à retirer).
  s = toCleanup(s);
  assert.equal(s.phase, 'BATTLE');
  assert.equal(insectiOf(s, 'A').id, 'envol');

  // Sortir de l'Essaimage : pas de retour en arrière.
  let t = toCleanup(battle());
  at(t, 'essaimage');
  const o2 = insectiShiftOptions(t, 'A', LAST_TDJ);
  assert.equal(o2.back, null);
  assert.equal(o2.forward.id, 'voracite');
  assert.throws(() => applyAction(t, { type: 'INSECTI_SHIFT', team: 'A', dir: -1 }), RuleError);
  // L'autre camp n'a pas de roue.
  assert.throws(() => applyAction(t, { type: 'INSECTI_SHIFT', team: 'B', dir: 1 }), RuleError);
});

test('Mue : les états tombent au début du tour, et aucun ne prend ce tour', () => {
  let s = toCleanup(battle());
  at(s, 'voracite');
  const k = getHero(s, 'A:Akito');
  k.conditions = [{ nom: 'Saignement' }, { nom: 'Immobilisation', turns: 2 }];
  s = applyAction(s, { type: 'END_TDJ' });
  const a = getHero(s, 'A:Akito');
  assert.equal(a.cycle, 'mue');
  assert.equal(a.conditions.length, 0);
  addCondition(s, a, 'Poison', undefined, dice(1));
  assert.ok(!hasCondition(a, 'Poison'));
  // L'ennemi, lui, n'est pas protégé.
  const e = getHero(s, 'B:E');
  addCondition(s, e, 'Poison', undefined, dice(1));
  assert.ok(hasCondition(e, 'Poison'));
});

test('Envol : +2 MOUV et désengagement gratuit', () => {
  const s = battle();
  const a = getHero(s, 'A:Akito');
  const base = effStat(a, 'MOUV');
  let u = toCleanup(battle());
  at(u, 'mue');
  u = applyAction(u, { type: 'END_TDJ' });
  const b = getHero(u, 'A:Akito');
  assert.equal(b.cycle, 'envol');
  assert.equal(effStat(b, 'MOUV'), base + 2);
  Object.assign(getHero(u, 'B:E'), { x: b.x + 1, y: b.y });
  u.currentPlayer = 'A';
  u = applyAction(u, { type: 'ACTIVATE', heroId: 'A:Akito' });
  assert.equal(heroOptions(u).disengageCost, 0);
});

test('Voracité : l\'Essaim compte avec un allié à 2 cases ; Essaimage : critique sur 5+ et +1 dégât', () => {
  const s = battle();
  const [k, j] = ['A:Akito', 'A:Jindo'].map((id) => getHero(s, id));
  const e = getHero(s, 'B:E');
  Object.assign(e, { x: 5, y: 5 }); Object.assign(k, { x: 4, y: 5 }); Object.assign(j, { x: 7, y: 5 });
  k.cycle = 'couvee';
  assert.ok(!swarms(s, k, e));
  k.cycle = 'voracite';
  assert.ok(swarms(s, k, e));

  // Essaimage : Jindo au contact aussi ; Akito frappe avec des 5 (critiques) contre une défense nulle.
  let t = battle();
  Object.assign(getHero(t, 'B:E'), { x: 5, y: 5, stats: { ...getHero(t, 'B:E').stats, DEF: 0 } });
  Object.assign(getHero(t, 'A:Akito'), { x: 4, y: 5 });
  Object.assign(getHero(t, 'A:Jindo'), { x: 6, y: 5 });
  t.heroes.filter((h) => h.team === 'A').forEach((h) => { h.cycle = 'essaimage'; });
  t.currentPlayer = 'A';
  t = applyAction(t, { type: 'ACTIVATE', heroId: 'A:Akito' });
  const before = getHero(t, 'B:E').pv;
  t = applyAction(t, { type: 'MELEE', targetId: 'B:E' }, dice(5));
  const ev = t.lastEvent;
  assert.equal(ev.critMin, 5);
  assert.ok(ev.crits >= 1);
  assert.equal(before - getHero(t, 'B:E').pv, ev.damage);
  assert.ok(ev.damage >= ev.crits + 1); // +1 DMG de l'Essaimage
});

test('Couvée : +1D DEF au contact d\'un autre Hexapoda', () => {
  let t = battle();
  const k = getHero(t, 'A:Akito'), j = getHero(t, 'A:Jindo'), e = getHero(t, 'B:E');
  Object.assign(k, { x: 5, y: 5 }); Object.assign(j, { x: 5, y: 6 }); Object.assign(e, { x: 6, y: 5 });
  t.heroes.filter((h) => h.team === 'A').forEach((h) => { h.cycle = 'couvee'; });
  t.currentPlayer = 'B';
  t = applyAction(t, { type: 'ACTIVATE', heroId: 'B:E' });
  t = applyAction(t, { type: 'MELEE', targetId: 'A:Akito' }, dice(3));
  assert.equal(t.lastEvent.defDice.length, effStat(getHero(t, 'A:Akito'), 'DEF') + 1);
});

test('IA : elle avance vers l\'Essaimage quand ses insectes tiennent l\'ennemi', () => {
  let s = toCleanup(battle());
  at(s, 'mue');
  s.heroes.filter((h) => h.team === 'A').forEach((h, i) => Object.assign(h, { x: 6, y: 4 + i }));
  s.heroes.filter((h) => h.team === 'B').forEach((h, i) => Object.assign(h, { x: 7, y: 4 + i }));
  assert.deepEqual(insectiAction(s, 'A'), { type: 'INSECTI_SHIFT', team: 'A', dir: 1 });
  assert.equal(insectiAction(s, 'B'), null);
});

test('Insecti-cycle : les quatre crans tournent depuis le tirage, l\'Essaimage vient toujours en cinquième (tours 5 et 10)', () => {
  // dice(5) : (5-1)/6 → troisième des quatre crans, la Mue.
  let s = battle(dice(5));
  assert.deepEqual(s.insecti.A.order.map((i) => INSECTI[i].id), ['mue', 'envol', 'couvee', 'voracite', 'essaimage']);
  const seen = [insectiOf(s, 'A').id];
  for (let t = 2; t <= 11; t++) { s = applyAction(toCleanup(s), { type: 'END_TDJ' }); seen.push(insectiOf(s, 'A').id); }
  assert.deepEqual(seen, ['mue', 'envol', 'couvee', 'voracite', 'essaimage', 'mue', 'envol', 'couvee', 'voracite', 'essaimage', 'mue']);
});

test('Insecti-cycle : avancer juste avant l\'Essaimage le saute ; avancer deux tours avant l\'avance d\'un tour', () => {
  let s = toCleanup(battle(dice(5))); // ordre : mue, envol, couvée, voracité, essaimage
  at(s, 'voracite');
  let o = insectiShiftOptions(s, 'A', LAST_TDJ);
  assert.equal(o.normal.id, 'essaimage');
  assert.equal(o.forward.id, 'mue');
  assert.equal(o.back.id, 'voracite');
  at(s, 'couvee');
  o = insectiShiftOptions(s, 'A', LAST_TDJ);
  assert.equal(o.forward.id, 'essaimage');
  s = applyAction(s, { type: 'INSECTI_SHIFT', team: 'A', dir: 1 });
  s = applyAction(s, { type: 'END_TDJ' });
  assert.equal(insectiOf(s, 'A').id, 'essaimage');
  s = toCleanup(s); // changement utilisé : plus de fenêtre, le tour suivant part tout seul
  assert.equal(insectiOf(s, 'A').id, 'mue');
});
