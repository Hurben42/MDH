// Lirièn (Elfes) : mage blanche, lumière qui soigne, purifie, aveugle et draine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero } from './game.js';
import { hasCondition, addCondition, addMod, stateCount } from './core.js';
import { skillRank } from './ranks.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const lirien = HEROS.find((h) => h.nom === 'Lirièn');
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom) => ({ nom, faction: 'test', role: 'Assassin', competences: [], stats: { PV: 20, ARMURE: 2, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 0, PE: 3 } });
const map = { width: 12, height: 12, obstacles: [], startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) } };
function battle(pos = {}) {
  const a = [lirien, plain('X'), plain('Y')], b = [plain('E'), plain('F'), plain('G')];
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i].nom}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i].nom}`, x: 11, y: i });
  }
  for (const [id, [x, y]] of Object.entries(pos)) Object.assign(getHero(s, id), { x, y });
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  // Le Cycle des saisons des Elfes a ses propres tests (faction-mechanics.test.js) : pas de saison ici.
  s.heroes.forEach((h) => { delete h.elfSeason; });
  s.pe.A = 30;
  return applyAction(s, { type: 'ACTIVATE', heroId: 'A:Lirièn' });
}
const idx = (comp) => lirien.competences.findIndex((c) => c.nom === comp);
const use = (s, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: idx(comp), ...extra }, rng);

test('Lirièn : fiche et rangs', () => {
  assert.deepEqual({ ...lirien.stats, PE: undefined }, { PV: 13, ARMURE: 0, DEF: 3, MOUV: 5, ATT: 3, CAC: 1, DIST: 4, SORT: 4, PE: undefined });
  assert.equal(skillRank(lirien.competences[idx('Prisme')]), 2);
  assert.equal(skillRank(lirien.competences[idx('Aube blanche')]), 3);
});

test('Lirièn, Drain de lumière : 3 dés, 1 PV par 4+, de l\'ennemi vers l\'allié choisi, sans toucher l\'armure', () => {
  let s = battle({ 'A:Lirièn': [5, 5], 'A:X': [5, 8], 'B:E': [8, 5] });
  getHero(s, 'A:X').pv = 10;
  s = use(s, 'Drain de lumière', { targetId: 'B:E', allyId: 'A:X' }, dice(4, 6, 2));
  assert.equal(getHero(s, 'B:E').pv, 18);
  assert.equal(getHero(s, 'B:E').arm, 2);
  assert.equal(getHero(s, 'A:X').pv, 12);
  assert.deepEqual(s.lastEvent.casterDice, [4, 6, 2]);
  // Aucun dé réussi : rien ne bouge.
  s = battle({ 'A:Lirièn': [5, 5], 'A:X': [5, 8], 'B:E': [8, 5] });
  getHero(s, 'A:X').pv = 10;
  s = use(s, 'Drain de lumière', { targetId: 'B:E', allyId: 'A:X' }, dice(1, 2, 3));
  assert.equal(getHero(s, 'B:E').pv, 20);
  assert.equal(getHero(s, 'A:X').pv, 10);
  // Allié à plus de 4 cases : refusé.
  s = battle({ 'A:Lirièn': [5, 5], 'A:X': [5, 11], 'B:E': [8, 5] });
  assert.throws(() => use(s, 'Drain de lumière', { targetId: 'B:E', allyId: 'A:X' }));
});

test('Lirièn, Prisme : autant de dés que la cible porte d\'états, -1 PV par 5+', () => {
  let s = battle({ 'A:Lirièn': [5, 5], 'B:E': [8, 5] });
  // Sans état : la compétence ne se lance pas.
  assert.throws(() => use(s, 'Prisme', { targetId: 'B:E' }));
  const e = getHero(s, 'B:E');
  addCondition(s, e, 'Poison', undefined, dice(1));
  addCondition(s, e, 'Brûlure', undefined, dice(1));
  addMod(s, e, { stat: 'ATT', v: 1 });
  addMod(s, e, { stat: 'DEF', v: -1 });
  assert.equal(stateCount(e), 4);
  s = use(s, 'Prisme', { targetId: 'B:E' }, dice(5, 6, 4, 1));
  assert.equal(s.lastEvent.casterDice.length, 4);
  assert.equal(getHero(s, 'B:E').pv, 18);
});

test('Lirièn, Aura étincelante : jamais aveuglée, et ses voisins ignorent l\'aveuglement', () => {
  let s = battle({ 'A:Lirièn': [5, 5], 'A:X': [6, 6], 'A:Y': [9, 9], 'B:E': [7, 5] });
  const a = getHero(s, 'A:Lirièn');
  addCondition(s, a, 'Aveuglement', undefined, dice(1));
  assert.ok(!a.conditions.some((c) => c.nom === 'Aveuglement'));
  addCondition(s, getHero(s, 'A:X'), 'Aveuglement', undefined, dice(1));
  addCondition(s, getHero(s, 'A:Y'), 'Aveuglement', undefined, dice(1));
  s = use(s, 'Éclat d\'aube', { targetId: 'B:E' });
  assert.ok(hasCondition(getHero(s, 'B:E'), 'Aveuglement'));
  assert.ok(!hasCondition(getHero(s, 'A:X'), 'Aveuglement'), 'voisin : ignoré');
  assert.ok(getHero(s, 'A:X').conditions.some((c) => c.nom === 'Aveuglement'), 'la condition demeure');
  assert.ok(hasCondition(getHero(s, 'A:Y'), 'Aveuglement'), 'loin : aveuglé');
});

test('Lirièn, Aube blanche : +2 PV et purification des alliés à 2 cases, aveuglement des ennemis', () => {
  let s = battle({ 'A:Lirièn': [5, 5], 'A:X': [6, 6], 'A:Y': [10, 10], 'B:E': [7, 5], 'B:F': [1, 10] });
  const a = getHero(s, 'A:Lirièn'), x = getHero(s, 'A:X'), y = getHero(s, 'A:Y');
  a.pv = 8; x.pv = 10; y.pv = 10;
  addCondition(s, x, 'Poison', undefined, dice(1));
  s = use(s, 'Aube blanche');
  assert.equal(getHero(s, 'A:Lirièn').pv, 10);
  assert.equal(getHero(s, 'A:X').pv, 12);
  assert.equal(getHero(s, 'A:X').conditions.length, 0);
  assert.equal(getHero(s, 'A:Y').pv, 10);
  assert.ok(hasCondition(getHero(s, 'B:E'), 'Aveuglement'));
  assert.ok(!hasCondition(getHero(s, 'B:F'), 'Aveuglement'));
});
