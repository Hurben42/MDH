// Skara (Scribs) : Scarification, Pacte de sang, Cicatrisation, Poupée d'encre, Parade de l'ara.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, skillTargets, effStat } from './game.js';
import { castsMagic } from './core.js';
import { strike } from './combat.js';
import { scarStats } from './skills.js';
import { initialUnlocked } from './ranks.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const byName = (n) => HEROS.find((h) => h.nom === n);
/** rng qui renvoie les faces de dés données (1-6), dans l'ordre (en boucle). */
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
/** rng pour un seul D3 : la face voulue (1 à 3). */
const d3 = (face) => () => (face - 1) / 3 + 0.0001;
const plain = (nom, role = 'Guerrier', stats = {}) => ({
  nom, faction: 'test', role, competences: [],
  stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 0, PE: 3, ...stats },
});
const map = {
  width: 12, height: 12, obstacles: [],
  startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) },
};
function battle(a, b, pos = {}) {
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
const skill = (comp) => byName('Skara').competences.findIndex((c) => c.nom === comp);
const use = (s, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: skill(comp), ...extra }, rng);
const foes = () => [plain('E'), plain('F'), plain('G')];
const bleeds = (h) => h.conditions.some((c) => c.nom === 'Saignement');
const start = (x, y, pos = {}) => act(battle([byName('Skara'), x, y], foes(), { 'A:Skara': [1, 1], ...pos }), 'A:Skara');

test('Skara : mage sans corps à corps, Scarification de rang I et Cicatrisation de rang II', () => {
  const raw = byName('Skara');
  assert.deepEqual(raw.stats, { PV: 13, ARMURE: 0, DEF: 3, MOUV: 5, ATT: 0, CAC: 1, DIST: 5, SORT: 4, PE: 3 });
  assert.equal(raw.role, 'Mage');
  assert.ok(castsMagic(getHero(start(plain('X'), plain('Y')), 'A:Skara')));
  assert.ok(initialUnlocked(raw.competences).includes(skill('Scarification')));
  assert.ok(!initialUnlocked(raw.competences).includes(skill('Cicatrisation')));
  assert.equal(raw.competences[skill('Scarification')].pe, '3 PE');
});

test('Scarification : 1 PV → +1D, saignement, sur tout le plateau et sans ligne de vue', () => {
  let s = start(plain('X'), plain('Y'), { 'A:X': [11, 11] });
  s.map.obstacles.push({ x: 5, y: 5 }, { x: 6, y: 6 });
  const pe = s.pe.A;
  s = use(s, 'Scarification', { variant: 0, targetId: 'A:X' });
  const x = getHero(s, 'A:X');
  assert.equal(x.pv, 19);
  assert.ok(bleeds(x));
  assert.equal(effStat(x, 'ATT'), 3);
  assert.equal(s.pe.A, pe - 3);
});

test('Scarification : 2 PV → +1D3, 3 PV → +1D3+1 (4 au mieux)', () => {
  for (const [variant, face, bonus] of [[1, 1, 1], [1, 3, 3], [2, 1, 2], [2, 3, 4]]) {
    let s = start(plain('X'), plain('Y'));
    s = use(s, 'Scarification', { variant, targetId: 'A:X' }, d3(face));
    const x = getHero(s, 'A:X');
    assert.equal(x.pv, 20 - (variant + 1));
    assert.equal(effStat(x, 'ATT'), 2 + bonus, `variante ${variant}, D3 = ${face}`);
  }
});

test('Scarification : la caractéristique suit le rôle de la cible', () => {
  const st = (role, stats) => scarStats({ role, stats });
  assert.deepEqual(st('Tank', { ATT: 4, SORT: 3 }), ['ATT']);
  assert.deepEqual(st('Assassin', { ATT: 4 }), ['ATT']);
  assert.deepEqual(st('Archer', { ATT: 2, TIR: 5 }), ['TIR']);
  assert.deepEqual(st('Mage', { ATT: 3, SORT: 4 }), ['SORT']);
  assert.deepEqual(st('Chasseur', { ATT: 3, TIR: 4, SORT: 0 }), ['ATT', 'TIR']);
  assert.deepEqual(st('Soutien', { ATT: 2, SORT: 4 }), ['ATT', 'SORT']);
  assert.deepEqual(st('Soutien', { ATT: 4, SORT: '3/5+' }), ['ATT']);

  let s = start(plain('X', 'Archer', { TIR: 3 }), plain('Y', 'Mage', { SORT: 5 }));
  s = use(s, 'Scarification', { variant: 0, targetId: 'A:X' });
  const x = getHero(s, 'A:X');
  assert.equal(effStat(x, 'TIR'), 4);
  assert.equal(effStat(x, 'ATT'), 2);
});

test('Scarification : pas sur elle-même, une seule par allié et par tour, jamais de KO', () => {
  let s = start(plain('X'), plain('Y'));
  getHero(s, 'A:Y').pv = 3;
  const targets = (variant) => skillTargets(s, getHero(s, 'A:Skara'), skill('Scarification'), variant);
  assert.deepEqual(targets(0), ['A:X', 'A:Y']);
  assert.deepEqual(targets(2), ['A:X'], 'Y à 3 PV ne peut pas en perdre 3');
  assert.deepEqual(targets(1), ['A:X', 'A:Y']);
  s = use(s, 'Scarification', { variant: 0, targetId: 'A:X' });
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Skara'), skill('Scarification'), 0), ['A:Y'], 'X est déjà scarifié');
});

test('Pacte de sang : 1 PV par critique, dans la limite de la scarification', () => {
  let s = start(plain('X', 'Guerrier', { ATT: 3 }), plain('Y'), { 'A:X': [5, 5], 'B:E': [6, 5] });
  s = use(s, 'Scarification', { variant: 1, targetId: 'A:X' }, d3(3));
  const x = getHero(s, 'A:X'), e = getHero(s, 'B:E');
  // Le 1D3 s'affiche : c'est le dernier évènement, avec le dé et le total.
  assert.deepEqual([s.lastEvent.type, s.lastEvent.die, s.lastEvent.bonus, s.lastEvent.pv], ['scar', 3, 3, 2]);
  assert.equal(s.lastEvent.name, 'Scarification');
  assert.equal(x.pv, 18);
  x.pv = 10;
  // 6 dés, tous critiques : il ne récupère que les 2 PV de sa scarification.
  assert.equal(strike(s, x, e, { kind: 'melee', consumeNext: false }, dice(6)).crits, 6);
  assert.equal(x.pv, 12);
  assert.equal(x.scar.left, 0);

  // Un seul critique : 1 PV.
  let one = start(plain('X', 'Guerrier', { ATT: 1 }), plain('Y'), { 'A:X': [5, 5], 'B:E': [6, 5] });
  one = use(one, 'Scarification', { variant: 2, targetId: 'A:X' }, d3(1));
  const x1 = getHero(one, 'A:X');
  strike(one, x1, getHero(one, 'B:E'), { kind: 'melee', consumeNext: false }, dice(6, 1, 1));
  assert.equal(x1.pv, 18);
  assert.equal(x1.scar.left, 2);
});

test('Cicatrisation : +1 PV et fin du saignement ; Poupée d\'encre : -1 PV et saignement', () => {
  let s = start(plain('X'), plain('Y'), { 'A:X': [3, 1], 'B:E': [1, 5] });
  s = use(s, 'Scarification', { variant: 1, targetId: 'A:X' }, d3(2));
  s = use(s, 'Cicatrisation', { targetId: 'A:X' });
  const x = getHero(s, 'A:X');
  assert.equal(x.pv, 19);
  assert.ok(!bleeds(x));
  assert.equal(effStat(x, 'ATT'), 4, 'le bonus reste');
  s = use(s, 'Poupée d\'encre', { targetId: 'B:E' });
  const e = getHero(s, 'B:E');
  assert.equal(e.pv, 19);
  assert.ok(bleeds(e));
});

test('Parade de l\'ara : aveugle les ennemis à 2 cases, pas les alliés', () => {
  let s = start(plain('X'), plain('Y'), { 'A:X': [2, 1], 'B:E': [1, 3], 'B:F': [5, 5] });
  s = use(s, 'Parade de l\'ara');
  const blind = (id) => getHero(s, id).conditions.some((c) => c.nom === 'Aveuglement');
  assert.ok(blind('B:E'));
  assert.ok(!blind('B:F'));
  assert.ok(!blind('A:X'));
});
