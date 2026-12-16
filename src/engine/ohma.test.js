// Ohma (Gnomes) : mage à condensateur, besace de 6 et de 1 rejoués sur les alliés et les ennemis.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, skillBlocker } from './game.js';
import { effStat } from './core.js';
import { strike } from './combat.js';
import { skillRank } from './ranks.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const ohma = HEROS.find((h) => h.nom === 'Ohma');
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom, faction = 'test') => ({ nom, faction, role: 'Assassin', competences: [], stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 0, SORT: 0, PE: 3 } });
const map = { width: 12, height: 12, obstacles: [], startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) } };
function battle(pos = {}) {
  const a = [ohma, plain('X'), plain('Y')], b = [plain('E'), plain('F'), plain('G')];
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i].nom}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i].nom}`, x: 11, y: i });
  }
  for (const [id, [x, y]] of Object.entries(pos)) Object.assign(getHero(s, id), { x, y });
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  s.pe.A = 30;
  return applyAction(s, { type: 'ACTIVATE', heroId: 'A:Ohma' });
}
const idx = (comp) => ohma.competences.findIndex((c) => c.nom === comp);
const use = (s, comp, extra = {}, rng = dice(3)) => applyAction(s, { type: 'USE_SKILL', index: idx(comp), ...extra }, rng);

test('Ohma : fiche, rangs, petite taille', () => {
  assert.deepEqual({ ...ohma.stats, PE: undefined }, { PV: 13, ARMURE: 2, DEF: 3, MOUV: 4, ATT: 2, CAC: 1, DIST: 4, SORT: 4, PE: undefined });
  assert.equal(ohma.taille, 'petit');
  assert.equal(skillRank(ohma.competences[idx('Arc électrique')]), 1);
  assert.equal(skillRank(ohma.competences[idx('Décharge')]), 2);
  assert.equal(skillRank(ohma.competences[idx('Court-circuit')]), 2);
  assert.equal(skillRank(ohma.competences[idx('Surtension')]), 3);
});

test('Ohma, Arc électrique : l\'éclair saute sur 2 autres ennemis, et Batterie garde le 6', () => {
  let s = battle({ 'A:Ohma': [3, 5], 'B:E': [6, 5], 'B:F': [8, 5], 'B:G': [10, 5] });
  s = use(s, 'Arc électrique', { targetId: 'B:E' }, dice(6));
  for (const id of ['B:E', 'B:F', 'B:G']) assert.ok(getHero(s, id).pv < 20, `${id} est touché`);
  // 4 dés, puis 3, puis 2 : les dégâts décroissent.
  assert.ok(getHero(s, 'B:E').pv < getHero(s, 'B:G').pv);
  assert.deepEqual(getHero(s, 'A:Ohma').battery, [6, 6, 6, 6], 'le 6 de départ, puis un 6 par jet');
});

test('Ohma, Arc électrique : sans blessure, pas de saut ; un 1 obtenu entre dans la besace', () => {
  let s = battle({ 'A:Ohma': [3, 5], 'B:E': [6, 5], 'B:F': [8, 5] });
  s = use(s, 'Arc électrique', { targetId: 'B:E' }, dice(1));
  assert.equal(getHero(s, 'B:E').pv, 20);
  assert.equal(getHero(s, 'B:F').pv, 20);
  // La besace commence avec un 6.
  assert.deepEqual(getHero(s, 'A:Ohma').battery, [6, 1]);
});

test('Ohma, Décharge : il faut un 6 ; le plus mauvais dé du prochain jet de l\'allié devient un 6', () => {
  let s = battle({ 'A:Ohma': [3, 5], 'A:X': [5, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Ohma').battery = [];
  assert.match(skillBlocker(s, getHero(s, 'A:Ohma'), idx('Décharge')), /Aucun 6/);
  getHero(s, 'A:Ohma').battery = [6, 1];
  s = use(s, 'Décharge', { targetId: 'A:X' });
  assert.deepEqual(getHero(s, 'A:Ohma').battery, [1]);
  assert.ok(getHero(s, 'A:X').charge6);
  const r = strike(s, getHero(s, 'A:X'), getHero(s, 'B:E'), { kind: 'melee', consumeNext: false }, dice(2));
  assert.equal(r.crits, 1);
  assert.equal(getHero(s, 'A:X').charge6, undefined);
});

test('Ohma, Court-circuit : il faut un 1 ; le prochain critique de l\'ennemi devient un 1', () => {
  let s = battle({ 'A:Ohma': [3, 5], 'A:X': [5, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Ohma').battery = [1];
  s = use(s, 'Court-circuit', { targetId: 'B:E' });
  assert.deepEqual(getHero(s, 'A:Ohma').battery, []);
  // Un jet sans critique laisse le court-circuit en attente.
  let r = strike(s, getHero(s, 'B:E'), getHero(s, 'A:X'), { kind: 'melee', consumeNext: false }, dice(3));
  assert.ok(getHero(s, 'B:E').short1);
  r = strike(s, getHero(s, 'B:E'), getHero(s, 'A:X'), { kind: 'melee', consumeNext: false }, dice(6));
  assert.equal(r.crits, 1); // deux 6 lancés, un seul reste critique
  assert.equal(getHero(s, 'B:E').short1, undefined);
});

test('Ohma, Surtension : 2 PV par 6, -1D DEF par 1, et la besace se vide', () => {
  let s = battle({ 'A:Ohma': [3, 5], 'B:E': [6, 5] });
  getHero(s, 'B:E').stats.DEF = 2; getHero(s, 'B:E').arm = 0;
  getHero(s, 'A:Ohma').battery = [6, 6, 1];
  const def = effStat(getHero(s, 'B:E'), 'DEF');
  s = use(s, 'Surtension', { targetId: 'B:E' });
  assert.equal(getHero(s, 'B:E').pv, 16);
  assert.equal(effStat(getHero(s, 'B:E'), 'DEF'), def - 1);
  assert.deepEqual(getHero(s, 'A:Ohma').battery, []);
  assert.match(skillBlocker(s, getHero(s, 'A:Ohma'), idx('Surtension')), /vide/);
});

test('Ohma, Marchandage : un 6 contre +1 PE, un 1 contre +1 orbe ; la besace garde 5 dés', async () => {
  const { BATTERY_MAX } = await import('./combat.js');
  assert.equal(BATTERY_MAX, 5);
  assert.equal(skillRank(ohma.competences[idx('Marchandage')]), 1, 'gratuite : rang I');
  let s = battle({ 'A:Ohma': [3, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Ohma').battery = [6, 1];
  const pe = s.pe.A, orbs = s.orbs.A ?? 0;
  const a = use(s, 'Marchandage', { variant: 0 });
  assert.equal(a.pe.A, pe + 1);
  assert.deepEqual(getHero(a, 'A:Ohma').battery, [1]);
  const b = use(s, 'Marchandage', { variant: 1 });
  assert.equal(b.orbs.A, orbs + 1);
  assert.deepEqual(getHero(b, 'A:Ohma').battery, [6]);
  getHero(s, 'A:Ohma').battery = [6];
  assert.throws(() => use(s, 'Marchandage', { variant: 1 }), /Aucun 1/);
});
