// Shado (14e faction) : nappes d'ombre, passage d'ombre en ombre, relance du chat gris, coup de la nuit, compétences.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, skillBlocker, skillTargets, attackPreview } from './game.js';
import { addShadow, shadowsOf, SHADOW_MAX } from './shado.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const byName = (n) => HEROS.find((h) => h.nom === n);
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom, stats = {}) => ({
  nom, faction: 'test', role: 'Assassin', competences: [],
  stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 0, PE: 3, ...stats },
});
const map = {
  width: 12, height: 12, obstacles: [],
  startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) },
};
function battle(names, pos = {}, enemy = {}) {
  const a = [...names.map(byName), plain('X'), plain('Y')].slice(0, 3), b = [plain('E', enemy), plain('F'), plain('G')];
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
const index = (s, id, comp) => getHero(s, id).competences.findIndex((c) => c.nom === comp);
const use = (s, id, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: index(s, id, comp), ...extra }, rng);
const STEP = 'D\'ombre en ombre';

test('les huit Shado existent, avec les PE de la faction et leur passage d\'ombre en ombre', () => {
  const q = HEROS.filter((h) => h.faction === 'shado');
  assert.deepEqual(q.map((h) => h.nom), ['Fanous', 'Pashmak', 'Nakhoun', 'Shabnam', 'Arash', 'Shararé', 'Palang', 'Sayeh']);
  assert.equal(q.reduce((n, h) => n + h.stats.PE, 0), 28);
  const s = battle(['Nakhoun']);
  assert.ok(getHero(s, 'A:Nakhoun').competences.some((c) => c.nom === STEP));
});

test('ombre laissée : la case quittée devient une nappe, une seule par activation', () => {
  let s = battle(['Nakhoun'], { 'A:Nakhoun': [3, 5] });
  s = act(s, 'A:Nakhoun');
  s = applyAction(s, { type: 'MOVE', x: 5, y: 5 });
  assert.deepEqual(shadowsOf(s, 'A').map((o) => [o.x, o.y]), [[3, 5]]);
});

test('six nappes au plus : la septième efface la plus ancienne', () => {
  const s = battle(['Nakhoun']);
  for (let i = 0; i < SHADOW_MAX + 1; i++) addShadow(s, 'A', i, 8, null);
  const mine = shadowsOf(s, 'A');
  assert.equal(mine.length, SHADOW_MAX);
  assert.ok(!mine.some((o) => o.x === 0), 'la plus ancienne est partie');
});

test('d\'ombre en ombre : depuis une nappe vers une nappe libre ; une nappe occupée est fermée', () => {
  let s = battle(['Nakhoun'], { 'A:Nakhoun': [3, 5], 'B:E': [7, 5] });
  addShadow(s, 'A', 3, 5); addShadow(s, 'A', 7, 5); addShadow(s, 'A', 6, 7);
  s = act(s, 'A:Nakhoun');
  const i = index(s, 'A:Nakhoun', STEP);
  const exits = skillTargets(s, getHero(s, 'A:Nakhoun'), i);
  assert.deepEqual(exits, [{ x: 6, y: 7 }], 'la nappe sous l\'ennemi est fermée');
  s = use(s, 'A:Nakhoun', STEP, { cell: { x: 6, y: 7 } });
  const h = getHero(s, 'A:Nakhoun');
  assert.deepEqual([h.x, h.y], [6, 7]);
  assert.match(skillBlocker(s, h, i), /Déjà passé/);
});

test('hors d\'une nappe, pas de passage', () => {
  let s = battle(['Nakhoun'], { 'A:Nakhoun': [3, 5] });
  addShadow(s, 'A', 6, 6);
  s = act(s, 'A:Nakhoun');
  assert.match(skillBlocker(s, getHero(s, 'A:Nakhoun'), index(s, 'A:Nakhoun', STEP)), /nappe d'ombre/);
});

test('coup de la nuit : +1D à l\'attaque de base depuis une nappe', () => {
  let s = battle(['Nakhoun'], { 'A:Nakhoun': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Nakhoun');
  const bare = attackPreview(s, 'B:E', 'melee').att;
  addShadow(s, 'A', 5, 5);
  assert.equal(attackPreview(s, 'B:E', 'melee').att, bare + 1);
});

test('un ennemi dans une nappe d\'ombre lance 1D de moins', () => {
  let s = battle(['Pashmak'], { 'A:Pashmak': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:X'); s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E');
  const before = attackPreview(s, 'A:Pashmak', 'melee').att;
  addShadow(s, 'A', 6, 5);
  assert.equal(attackPreview(s, 'A:Pashmak', 'melee').att, before - 1);
});

test('la nuit, tous les chats sont gris : attaqué, un Shado relance un dé de défense raté', () => {
  let s = battle(['Arash'], { 'A:Arash': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:X'); s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E');
  // Attaque 5, 5 ; défense d'Arash (3 dés) 1, 2, 4 ; le 1 est relancé en 5 : les deux touches sont parées.
  s = applyAction(s, { type: 'MELEE', targetId: 'A:Arash' }, dice(5, 5, 1, 2, 4, 5));
  assert.ok(s.log.some((e) => /Arash : la nuit, tous les chats sont gris, il relance un dé de défense \(1 → 5\)/.test(e.text)));
  assert.equal(getHero(s, 'A:Arash').pv, getHero(s, 'A:Arash').stats.PV);
});

test('un héros qui n\'est pas Shado ne relance pas sa défense', () => {
  let s = battle(['Arash'], { 'A:Arash': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Arash');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(5));
  assert.ok(!s.log.some((e) => /tous les chats sont gris/.test(e.text)));
});

test('Mille griffes : -2 PV autour de lui, puis un passage de plus', () => {
  let s = battle(['Nakhoun'], { 'A:Nakhoun': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Nakhoun');
  s = use(s, 'A:Nakhoun', 'Mille griffes');
  assert.equal(getHero(s, 'B:E').pv, 18);
  assert.equal(getHero(s, 'A:Nakhoun').shadowSteps, 2);
});

test('Mirage : trois nappes posées, et Sayeh lance depuis une nappe', () => {
  let s = battle(['Shabnam', 'Sayeh'], { 'A:Shabnam': [3, 3], 'A:Sayeh': [0, 11], 'B:E': [9, 3] });
  s = act(s, 'A:Shabnam');
  s = use(s, 'A:Shabnam', 'Mirage', { cells: [{ x: 5, y: 3 }, { x: 6, y: 3 }, { x: 4, y: 5 }] });
  assert.equal(shadowsOf(s, 'A').length, 3);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E'); s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'A:Sayeh');
  const fil = index(s, 'A:Sayeh', 'Fil d\'ombre');
  assert.ok(skillTargets(s, getHero(s, 'A:Sayeh'), fil).includes('B:E'), 'L\'ombre d\'abord : la portée se compte depuis une nappe');
  s = use(s, 'A:Sayeh', 'Fil d\'ombre', { targetId: 'B:E' });
  assert.equal(getHero(s, 'B:E').pv, 18);
  assert.ok(shadowsOf(s, 'A').some((o) => o.x === 9 && o.y === 3), 'Ombre longue : une nappe sous sa cible');
});

test('Regard du léopard : la cible ne sort pas de son allonge', () => {
  let s = battle(['Palang'], { 'A:Palang': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Palang');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E');
  assert.throws(() => applyAction(s, { type: 'MOVE', x: 9, y: 5 }));
});

test('Nazar : Arash ni aveuglé ni provoqué', () => {
  let s = battle(['Arash', 'Pashmak'], { 'A:Arash': [5, 5], 'A:Pashmak': [5, 7], 'B:E': [6, 5] });
  s = act(s, 'A:Pashmak');
  s = use(s, 'A:Pashmak', 'Regard apaisant', { targetId: 'B:E' });
  assert.ok(getHero(s, 'B:E').defi);
  getHero(s, 'A:Arash').conditions = [];
  assert.ok(!getHero(s, 'A:Arash').defi);
});

test('Rosettes : une nappe sous Palang au début de son activation', () => {
  let s = battle(['Palang'], { 'A:Palang': [5, 5] });
  s = act(s, 'A:Palang');
  assert.ok(shadowsOf(s, 'A').some((o) => o.x === 5 && o.y === 5));
});

test('Mèche baissée : une nappe sous l\'allié visé', () => {
  let s = battle(['Fanous'], { 'A:Fanous': [5, 5], 'A:X': [7, 6] });
  s = act(s, 'A:Fanous');
  s = use(s, 'A:Fanous', 'Mèche baissée', { targetId: 'A:X' });
  assert.ok(shadowsOf(s, 'A').some((o) => o.x === 7 && o.y === 6));
});

test('Tir de l\'ombre : un tir depuis une nappe donne à Arash un passage de plus', () => {
  let s = battle(['Arash'], { 'A:Arash': [3, 5], 'B:E': [7, 5] });
  addShadow(s, 'A', 3, 5);
  s = act(s, 'A:Arash');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(5));
  assert.equal(getHero(s, 'A:Arash').shadowSteps, 2);
});

test('Danse des voiles : 4D au contact, un critique fait saigner et empoisonne', () => {
  const conds = (s) => getHero(s, 'B:E').conditions.map((c) => c.nom).sort();
  // Un critique (6) : saignement et poison, même si la cible n'est pas blessée.
  let s = battle(['Shabnam'], { 'A:Shabnam': [5, 5], 'B:E': [6, 5] }, { DEF: 9, ARMURE: 9 });
  s = act(s, 'A:Shabnam');
  s = use(s, 'A:Shabnam', 'Danse des voiles', { targetId: 'B:E' }, dice(6, 1, 1, 1));
  assert.deepEqual(conds(s), ['Poison', 'Saignement']);
  // Aucun critique : aucun état.
  s = battle(['Shabnam'], { 'A:Shabnam': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Shabnam');
  s = use(s, 'A:Shabnam', 'Danse des voiles', { targetId: 'B:E' }, dice(5, 5, 5, 5));
  assert.deepEqual(conds(s), []);
  assert.ok(getHero(s, 'B:E').pv < 20);
  // Compétence active de rang I, acquise dès le départ.
  const comp = byName('Shabnam').competences.find((c) => c.nom === 'Danse des voiles');
  assert.deepEqual([comp.pe, comp.rang], ['2 PE', 1]);
});

test('Fanous lance des sorts : son attaque à distance est magique, avec ses dés de SORT', async () => {
  const { castsMagic, rangedStat } = await import('./core.js');
  const s = battle(['Fanous']);
  const f = getHero(s, 'A:Fanous');
  assert.equal(castsMagic(f), true);
  assert.equal(rangedStat(f), 'SORT');
});
