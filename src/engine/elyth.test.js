// Elyth (Elfe) : Esprit du renard (jour / nuit selon le tour de jeu), compétences par face, Crépuscule.
import { tiersOf, nextTier } from './ranks.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, effStat, skillBlocker, rangedTargets } from './game.js';
import { SKILL_DEFS, skillKey } from './skillDefs.js';
import { hasCondition, TEAM_PE } from './core.js';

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
function battle(pos = {}, enemy = {}) {
  const a = [byName('Elyth'), plain('X'), plain('Y')], b = [plain('E', enemy), plain('F'), plain('G')];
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
const skill = (comp) => byName('Elyth').competences.findIndex((c) => c.nom === comp);
const use = (s, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: skill(comp), ...extra }, rng);
const elyth = (s) => getHero(s, 'A:Elyth');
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

test('Elyth : la face de chaque compétence est la même dans les données et dans le moteur', () => {
  for (const c of byName('Elyth').competences) assert.equal(SKILL_DEFS[skillKey('Elyth', c.nom)].face, c.face, c.nom);
});

test('Esprit du renard : jour aux tours impairs (+2 MOUV), nuit aux tours pairs (+2D DEF)', () => {
  let s = battle();
  assert.equal(elyth(s).face, 'jour');
  assert.deepEqual([effStat(elyth(s), 'MOUV'), effStat(elyth(s), 'DEF')], [8, 3]);
  s = nextTdj(s);
  assert.equal(elyth(s).face, 'nuit');
  assert.deepEqual([effStat(elyth(s), 'MOUV'), effStat(elyth(s), 'DEF')], [6, 5]);
  s = nextTdj(s);
  assert.equal(elyth(s).face, 'jour');
  assert.deepEqual([effStat(elyth(s), 'MOUV'), effStat(elyth(s), 'DEF')], [8, 3]);
});

test('Compétences par face : celles de nuit sont bloquées de jour, et l\'inverse', () => {
  let s = act(battle({ 'A:Elyth': [5, 5], 'B:E': [6, 5] }), 'A:Elyth');
  assert.equal(skillBlocker(s, elyth(s), skill('Pas de velours')), 'Seulement de nuit.');
  assert.equal(skillBlocker(s, elyth(s), skill('Lianes étrangleuses')), 'Seulement de nuit.');
  assert.equal(skillBlocker(s, elyth(s), skill('Frappe éclair')), null);
  s = nextTdj(s);
  if (s.activeHeroId !== 'A:Elyth') s = act(s.activeHeroId ? end(s) : s, 'A:Elyth');
  assert.equal(skillBlocker(s, elyth(s), skill('Frappe éclair')), 'Seulement de jour.');
  assert.equal(skillBlocker(s, elyth(s), skill('Pas de velours')), null);
});

test('Frappe éclair : 3 dés, critique sur 3+ ; Lames de belladone empoisonne sur critique', () => {
  let s = act(battle({ 'A:Elyth': [5, 5], 'B:E': [6, 5] }), 'A:Elyth');
  s.pe.A = 9;
  s = use(s, 'Frappe éclair', { targetId: 'B:E' }, dice(3, 3, 3));
  assert.equal(s.lastEvent.atkDice.length, 3, 'toujours 3 dés');
  assert.equal(s.lastEvent.crits, 3, 'trois 3 : trois critiques');
  assert.ok(hasCondition(getHero(s, 'B:E'), 'Poison'));
});

test('Lames de belladone : pas de poison sans critique', () => {
  let s = act(battle({ 'A:Elyth': [5, 5], 'B:E': [6, 5] }), 'A:Elyth');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(5));
  assert.ok(getHero(s, 'B:E').pv < 20);
  assert.ok(!hasCondition(getHero(s, 'B:E'), 'Poison'));
});

test('Bond du renard : il bondit au contact et frappe', () => {
  let s = act(battle({ 'A:Elyth': [3, 5], 'B:E': [7, 5] }), 'A:Elyth');
  s = use(s, 'Bond du renard', { targetId: 'B:E' }, dice(5));
  assert.equal(Math.abs(elyth(s).x - 7) + Math.abs(elyth(s).y - 5), 1);
  assert.ok(getHero(s, 'B:E').pv < 20);
});

test('De nuit : Pas de velours le rend invisible, Lianes étrangleuses blesse, empoisonne et immobilise', () => {
  let s = nextTdj(battle({ 'A:Elyth': [5, 5], 'B:E': [7, 5] }, { TIR: 3 }));
  if (s.activeHeroId) s = end(s);
  s = act(s, 'A:Elyth');
  s = use(s, 'Lianes étrangleuses', { targetId: 'B:E' });
  const e = getHero(s, 'B:E');
  assert.equal(e.pv, 18);
  assert.ok(hasCondition(e, 'Poison') && hasCondition(e, 'Immobilisation'));
  s = use(s, 'Pas de velours');
  assert.ok(elyth(s).invisible);
  assert.equal(elyth(s).bonusMove, 4, '4 cases de déplacement gratuit');
  s = end(s);
  if (s.activeHeroId !== 'B:E') s = act(s, 'B:E');
  assert.ok(!rangedTargets(s).some((t) => t.id === 'A:Elyth'), 'invisible : hors des cibles de tir');
});

test('Crépuscule : l\'autre face jusqu\'à la fin du tour, et une attaque de base gratuite', () => {
  let s = act(battle({ 'A:Elyth': [5, 5], 'B:E': [6, 5] }), 'A:Elyth');
  s = use(s, 'Crépuscule');
  assert.equal(elyth(s).face, 'nuit');
  assert.deepEqual([effStat(elyth(s), 'MOUV'), effStat(elyth(s), 'DEF')], [6, 5]);
  assert.equal(skillBlocker(s, elyth(s), skill('Lianes étrangleuses')), null);
  assert.equal(s.pe.A, TEAM_PE - 4);
  // Bascule vers la nuit : l'attaque armée critique sur 5+.
  assert.equal(elyth(s).nextAttack.critMin, 5);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(5));
  assert.equal(s.pe.A, TEAM_PE - 4, 'attaque gratuite');
  assert.equal(elyth(s).nextAttack, null);
  // Bascule vers le jour (tour pair, il part de la nuit) : +2D ATT sur l'attaque armée.
  let d = nextTdj(battle({ 'A:Elyth': [5, 5], 'B:E': [6, 5] }));
  while (d.currentPlayer !== 'A' || d.activeHeroId) d = d.activeHeroId ? end(d) : end(act(d, d.heroes.find((h) => h.alive && !h.activated && h.team === d.currentPlayer).id));
  d = use(act(d, 'A:Elyth'), 'Crépuscule');
  assert.deepEqual([elyth(d).face, elyth(d).nextAttack.att], ['jour', 2]);
  // Le tour suivant est pair : il est de nuit, comme prévu par le tour.
  s = nextTdj(s);
  assert.equal(elyth(s).face, 'nuit');
  assert.equal(elyth(s).mods.filter((m) => m.src === 'Esprit du renard').length, 1);
});

test('Elyth : éveil jumelé, un seul point éveille Bond du renard et Lianes étrangleuses', () => {
  // Un point de rang II ne les éveille pas tout seul : le joueur clique le bouton commun.
  let w = structuredClone(battle());
  elyth(w).unlocked = ['Esprit du renard', 'Lames de belladone', 'Frappe éclair', 'Pas de velours'].map(skill);
  elyth(w).awaken = [2];
  w = act(w, 'A:Elyth');
  assert.deepEqual([elyth(w).awaken, elyth(w).unlocked.includes(skill('Bond du renard'))], [[2], false]);
  // Choisie à la main : la jumelle suit, et le point est dépensé une seule fois.
  let s = structuredClone(battle());
  elyth(s).unlocked = ['Esprit du renard', 'Lames de belladone', 'Frappe éclair', 'Pas de velours'].map(skill);
  elyth(s).awaken = [2, 3];
  s = applyAction(s, { type: 'AWAKEN', heroId: 'A:Elyth', index: skill('Lianes étrangleuses') });
  assert.ok([skill('Bond du renard'), skill('Lianes étrangleuses')].every((i) => elyth(s).unlocked.includes(i)));
  // Le point restant (rang III) n'a plus que Crépuscule : il l'éveille seul.
  assert.ok(elyth(s).unlocked.includes(skill('Crépuscule')));
  assert.deepEqual(elyth(s).awaken, []);
});

test('Elyth : paliers d\'éveil à 4 et 7 XP (éveil jumelé), les autres héros à 3 et 6', () => {
  const s = battle();
  assert.deepEqual([tiersOf(elyth(s)), tiersOf(getHero(s, 'A:X'))], [[4, 7, 10], [3, 6, 10]]);
  assert.deepEqual([nextTier(3, elyth(s)), nextTier(3, getHero(s, 'A:X'))], [4, 6]);
});

test('Crépuscule : bloqué une fois qu\'Elyth a attaqué (pas de seconde attaque gratuite)', () => {
  let s = act(battle({ 'A:Elyth': [5, 5], 'B:E': [6, 5] }), 'A:Elyth');
  assert.equal(skillBlocker(s, elyth(s), skill('Crépuscule')), null);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  assert.match(skillBlocker(s, elyth(s), skill('Crépuscule')), /déjà attaqué/);
  assert.throws(() => use(s, 'Crépuscule'));
});
