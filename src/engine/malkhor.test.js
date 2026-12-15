// Malkhor (Drakko) : démoniste du feu, états empilés sur une cible maudite et frappe hors tour d'un allié.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, flies } from './game.js';
import { addCondition } from './core.js';
import { skillRank } from './ranks.js';
import { drainAllyTargets } from './skills.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const malkhor = HEROS.find((h) => h.nom === 'Malkhor');
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom, faction = 'test') => ({ nom, faction, role: 'Assassin', competences: [], stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 0, SORT: 0, PE: 3 } });
const map = { width: 12, height: 12, obstacles: [], startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) } };
function battle(pos = {}) {
  const a = [malkhor, plain('X', 'drakko'), plain('Y')], b = [plain('E'), plain('F'), plain('G')];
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
  return applyAction(s, { type: 'ACTIVATE', heroId: 'A:Malkhor' });
}
const idx = (comp) => malkhor.competences.findIndex((c) => c.nom === comp);
const use = (s, comp, extra = {}, rng = dice(3)) => applyAction(s, { type: 'USE_SKILL', index: idx(comp), ...extra }, rng);
const stacks = (h, nom) => { const c = h.conditions.find((k) => k.nom === nom); return c ? c.stacks ?? 1 : 0; };

test('Malkhor : fiche, rangs, vol et attaque magique', () => {
  assert.deepEqual({ ...malkhor.stats, PE: undefined }, { PV: 14, ARMURE: 0, DEF: 2, MOUV: 6, ATT: 3, CAC: 1, DIST: 4, SORT: 3, PE: undefined });
  assert.equal(skillRank(malkhor.competences[idx('Malédiction')]), 1);
  assert.equal(skillRank(malkhor.competences[idx('À la curée')]), 2);
  assert.equal(skillRank(malkhor.competences[idx('Triple malédiction')]), 3);
  const s = battle();
  assert.ok(flies(getHero(s, 'A:Malkhor')));
  assert.ok(getHero(s, 'A:Malkhor').isMage);
});

test('Malkhor, Malédiction : l\'état choisi s\'empile jusqu\'à 3 charges, puis plafonne', () => {
  let s = battle({ 'A:Malkhor': [5, 5], 'B:E': [8, 5] });
  s = use(s, 'Malédiction', { variant: 0, targetId: 'B:E' });
  const e = getHero(s, 'B:E');
  assert.equal(stacks(e, 'Poison'), 1);
  assert.deepEqual(e.curse.conds, ['Poison']);
  addCondition(s, e, 'Poison'); addCondition(s, e, 'Poison'); addCondition(s, e, 'Poison');
  assert.equal(stacks(e, 'Poison'), 3);
  // Les brûlures des alliés s'empilent aussi ; l'état que la malédiction ne vise pas, non.
  addCondition(s, e, 'Brûlure'); addCondition(s, e, 'Brûlure');
  assert.equal(stacks(e, 'Brûlure'), 2);
  addCondition(s, e, 'Saignement'); addCondition(s, e, 'Saignement');
  assert.equal(stacks(e, 'Saignement'), 1);
});

test('Malkhor, Malédiction sur un héros qui saigne déjà : une charge de plus tout de suite', () => {
  let s = battle({ 'A:Malkhor': [5, 5], 'B:E': [8, 5] });
  addCondition(s, getHero(s, 'B:E'), 'Saignement');
  s = use(s, 'Malédiction', { variant: 1, targetId: 'B:E' });
  assert.equal(stacks(getHero(s, 'B:E'), 'Saignement'), 2);
});

test('Malkhor, À la curée : l\'allié choisi frappe aussitôt, et ses critiques de Drakko empilent l\'état maudit', () => {
  let s = battle({ 'A:Malkhor': [5, 5], 'A:X': [8, 6], 'A:Y': [2, 9], 'B:E': [8, 5] });
  const e = getHero(s, 'B:E');
  e.curse = { by: 'A:Malkhor', conds: ['Saignement'], cap: 3, tdj: s.tdj };
  addCondition(s, e, 'Saignement');
  // Y est trop loin pour frapper : seul X peut être désigné.
  assert.deepEqual(drainAllyTargets(s, getHero(s, 'A:Malkhor'), idx('À la curée'), 'B:E'), ['A:X']);
  assert.throws(() => use(s, 'À la curée', { targetId: 'B:E', allyId: 'A:Y' }), /allié/);
  s = use(s, 'À la curée', { targetId: 'B:E', allyId: 'A:X' }, dice(6));
  const after = getHero(s, 'B:E');
  assert.ok(after.pv < 20, 'la cible est blessée par l\'attaque de l\'allié');
  assert.equal(stacks(after, 'Saignement'), 3);
});

test('Malkhor, Triple malédiction : les trois états, 2 charges au plus chacun', () => {
  let s = battle({ 'A:Malkhor': [5, 5], 'B:E': [8, 5] });
  s = use(s, 'Triple malédiction', { targetId: 'B:E' });
  const e = getHero(s, 'B:E');
  for (const nom of ['Brûlure', 'Poison', 'Saignement']) { assert.equal(stacks(e, nom), 1); addCondition(s, e, nom); addCondition(s, e, nom); }
  for (const nom of ['Brûlure', 'Poison', 'Saignement']) assert.equal(stacks(e, nom), 2);
});
