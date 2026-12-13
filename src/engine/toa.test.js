// Toa (Nalga) : Barrière de corail, Marée de corail, Peau neuve, Remous, Chant de la conque.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, moveOptions, effStat } from './game.js';
import { addCondition } from './core.js';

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
function battle(pos = {}) {
  const a = [byName('Toa'), plain('X'), plain('Y')], b = [plain('E'), plain('F'), plain('G')];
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
const end = (s) => applyAction(s, { type: 'END_ACTIVATION' });
const skill = (comp) => byName('Toa').competences.findIndex((c) => c.nom === comp);
const use = (s, comp, extra = {}) => applyAction(s, { type: 'USE_SKILL', index: skill(comp), ...extra }, dice(6));
const corals = (s) => s.map.obstacles.filter((o) => o.coral);
/** Termine le tour de jeu en cours : chaque héros encore à jouer passe, puis le tour suivant commence. */
function nextTdj(s) {
  const tdj = s.tdj;
  for (let guard = 0; s.tdj === tdj && guard < 20; guard++) {
    if (s.phase === 'CLEANUP') { s = applyAction(s, { type: 'END_TDJ' }); break; }
    if (s.activeHeroId) { s = end(s); continue; }
    const next = s.heroes.find((h) => h.alive && !h.activated && h.team === s.currentPlayer) ?? s.heroes.find((h) => h.alive && !h.activated);
    s = end(act(s, next.id));
  }
  return s;
}

test('Barrière de corail : 3 coraux par lancer, 5 en jeu au plus, les plus anciens tombent', () => {
  let s = act(battle({ 'A:Toa': [5, 5] }), 'A:Toa');
  s = use(s, 'Barrière de corail', { cells: [{ x: 6, y: 5 }, { x: 6, y: 4 }, { x: 6, y: 6 }] });
  assert.equal(corals(s).length, 3);
  assert.ok(corals(s).every((o) => o.pit && o.low && o.born === 1 && o.team === 'A'));
  // Un second lancer (compétence rendue pour le test) : 3 de plus, le plus ancien tombe.
  getHero(s, 'A:Toa').skillsUsed = [];
  s = use(s, 'Barrière de corail', { cells: [{ x: 4, y: 5 }, { x: 4, y: 4 }, { x: 4, y: 6 }] });
  assert.equal(corals(s).length, 5);
  assert.ok(!corals(s).some((o) => o.x === 6 && o.y === 5), 'le premier posé est tombé');
});

test('Barrière de corail : ses alliés la traversent sans s\'y arrêter', () => {
  let s = battle({ 'A:Toa': [5, 5], 'A:X': [5, 7], 'B:E': [8, 5] });
  s.map = { ...s.map, obstacles: [{ x: 6, y: 5, low: true, kind: 'corail', pit: true, coral: true, born: 1, owner: 'A:Toa', team: 'A' }, { x: 5, y: 8, low: true, kind: 'corail', pit: true, coral: true, born: 1, owner: 'A:Toa', team: 'A' }] };
  const ally = act(s, 'A:X');
  assert.ok(!moveOptions(ally).has('5,8'), 'un allié ne s\'arrête pas sur le corail');
  assert.ok(moveOptions(ally).has('5,9'), 'mais il le traverse');
});

test('Barrière de corail : inerte au tour de la pose, elle éclate au second dès qu\'un ennemi est voisin', () => {
  let s = act(battle({ 'A:Toa': [5, 5], 'A:X': [7, 6], 'B:E': [8, 4] }), 'A:Toa');
  s = use(s, 'Barrière de corail', { cells: [{ x: 7, y: 5 }] });
  assert.equal(corals(s).length, 1, 'E est voisin, mais le corail n\'est pas armé au tour de la pose');
  assert.equal(getHero(s, 'B:E').pv, 20);
  getHero(s, 'A:X').pv = 15;
  s = nextTdj(s);
  assert.equal(s.tdj, 2);
  assert.equal(corals(s).length, 0, 'armé au second tour, E toujours voisin : il éclate');
  assert.equal(getHero(s, 'B:E').pv, 19);
  assert.equal(getHero(s, 'A:X').pv, 16, 'l\'allié voisin récupère 1 PV');
});

test('Barrière de corail : un ennemi qui vient au contact au second tour la fait éclater ; sinon elle tombe sans effet', () => {
  let s = act(battle({ 'A:Toa': [5, 5], 'B:E': [9, 5] }), 'A:Toa');
  s = use(s, 'Barrière de corail', { cells: [{ x: 6, y: 5 }, { x: 5, y: 3 }] });
  s = nextTdj(s);
  assert.equal(corals(s).length, 2);
  if (s.activeHeroId) s = end(s);
  // On joue jusqu'à pouvoir activer E, puis il marche à côté du corail.
  for (let guard = 0; guard < 6 && s.currentPlayer !== 'B'; guard++) {
    const mine = s.heroes.find((h) => h.alive && !h.activated && h.team === s.currentPlayer);
    s = end(act(s, mine.id));
  }
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'MOVE', x: 7, y: 5 });
  assert.equal(getHero(s, 'B:E').pv, 19);
  assert.deepEqual(corals(s).map((o) => [o.x, o.y]), [[5, 3]]);
  s = nextTdj(s);
  assert.equal(s.tdj, 3);
  assert.equal(corals(s).length, 0, 'fin du second tour : le corail restant tombe');
});

test('Marée de corail : tous ses coraux éclatent, armés ou non, -2 PV et +2 PV', () => {
  let s = act(battle({ 'A:Toa': [5, 5], 'A:X': [7, 6], 'B:E': [8, 4], 'B:F': [2, 9] }), 'A:Toa');
  assert.throws(() => use(s, 'Marée de corail'), /Aucun corail/);
  s = use(s, 'Barrière de corail', { cells: [{ x: 7, y: 5 }, { x: 4, y: 5 }] });
  getHero(s, 'A:X').pv = 10; getHero(s, 'A:Toa').pv = 5;
  s = use(s, 'Marée de corail');
  assert.equal(corals(s).length, 0);
  assert.equal(getHero(s, 'B:E').pv, 18);
  assert.equal(getHero(s, 'B:F').pv, 20);
  assert.equal(getHero(s, 'A:X').pv, 12);
  assert.equal(getHero(s, 'A:Toa').pv, 7, 'Toa, voisin de son corail, en profite aussi');
});

test('Peau neuve : +1 PV au début de chaque tour de jeu', () => {
  let s = battle({ 'A:Toa': [5, 5] });
  getHero(s, 'A:Toa').pv = 8;
  s = nextTdj(s);
  assert.equal(getHero(s, 'A:Toa').pv, 9);
});

test('Remous repousse de 2 cases ; Chant de la conque : +1D DEF et un état en moins aux alliés à 3 cases', () => {
  let s = battle({ 'A:Toa': [5, 5], 'A:X': [5, 7], 'A:Y': [5, 10], 'B:E': [7, 5] });
  addCondition(s, getHero(s, 'A:X'), 'Poison');
  s = act(s, 'A:Toa');
  s = use(s, 'Remous', { targetId: 'B:E' });
  assert.equal(getHero(s, 'B:E').x, 9);
  s = use(s, 'Chant de la conque');
  assert.equal(effStat(getHero(s, 'A:X'), 'DEF'), 1);
  assert.equal(getHero(s, 'A:X').conditions.length, 0);
  assert.equal(effStat(getHero(s, 'A:Y'), 'DEF'), 0, 'à 5 cases : hors de portée');
});
