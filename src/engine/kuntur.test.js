// Kuntur (Scribs) : Rempart de plumes, Grande envergure, Curée, Sifflement du condor, et le cycle de l'oiseau.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, effStat, startTdj, birdOf, featherCells } from './game.js';
import { wingCells, wingZoneCells } from './combat.js';
import { sightBlockers } from './core.js';
import { hasLineOfSight } from './grid.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const byName = (n) => HEROS.find((h) => h.nom === n);
/** rng qui renvoie les faces de dés données (1-6), dans l'ordre (en boucle). */
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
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
const skill = (comp) => byName('Kuntur').competences.findIndex((c) => c.nom === comp);
const cast = (s, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: skill(comp), ...extra }, rng);
const team = (x = plain('X'), y = plain('Y')) => [byName('Kuntur'), x, y];
const foes = (e = plain('E')) => [e, plain('F'), plain('G')];
const pass = (s) => applyAction(s, { type: 'END_ACTIVATION' });

test('Kuntur : tank des Scribs, sans tir ni portée', () => {
  const raw = byName('Kuntur');
  assert.deepEqual(raw.stats, { PV: 20, ARMURE: 0, DEF: 4, MOUV: 7, ATT: 3, CAC: 2, DIST: 0, SORT: 0, PE: 4 });
  assert.equal(raw.role, 'Tank');
  assert.equal(raw.faction, 'scribs');
});

test('Curée : 3 dés, 4 ou 5 rend 1 PV, 6 en rend 2, sans blesser l\'ennemi', () => {
  let s = act(battle(team(), foes(), { 'A:Kuntur': [5, 5], 'B:E': [6, 5] }), 'A:Kuntur');
  getHero(s, 'A:Kuntur').pv = 10;
  s = cast(s, 'Curée', { targetId: 'B:E' }, dice(6, 4, 2));
  assert.equal(getHero(s, 'A:Kuntur').pv, 13);
  assert.equal(getHero(s, 'B:E').pv, 20);
  assert.equal(s.pe.A, 8);
});

test('Curée : trois 6 rendent 6 PV, jamais plus que ses PV de départ ; au contact seulement', () => {
  let s = act(battle(team(), foes(), { 'A:Kuntur': [5, 5], 'B:E': [6, 5] }), 'A:Kuntur');
  getHero(s, 'A:Kuntur').pv = 12;
  s = cast(s, 'Curée', { targetId: 'B:E' }, dice(6, 6, 6));
  assert.equal(getHero(s, 'A:Kuntur').pv, 18);
  let far = act(battle(team(), foes(), { 'A:Kuntur': [5, 5], 'B:E': [7, 5] }), 'A:Kuntur');
  assert.throws(() => cast(far, 'Curée', { targetId: 'B:E' }));
  far = null;
});

test('Sifflement du condor : -3 ARMURE à 4 cases, diagonales comprises, rendue à la fin du tour de jeu', () => {
  const armored = (n) => plain(n, 'Guerrier', { ARMURE: 4 });
  let s = battle(team(), [armored('E'), armored('F'), plain('G', 'Guerrier', { ARMURE: 2 })],
    { 'A:Kuntur': [5, 5], 'B:E': [9, 9], 'B:F': [10, 5], 'B:G': [5, 2] });
  s = act(s, 'A:Kuntur');
  s = cast(s, 'Sifflement du condor');
  assert.equal(getHero(s, 'B:E').arm, 1, 'en diagonale à 4 cases');
  assert.equal(getHero(s, 'B:F').arm, 4, 'à 5 cases : hors de portée');
  assert.equal(getHero(s, 'B:G').arm, 0, 'jamais sous zéro');
  assert.equal(s.pe.A, 7);
  startTdj(Object.assign(s, { phase: 'BATTLE' }));
});

test('Grande envergure : quatre zones de 3 × 2 qui couvrent le carré de 2 cases autour de lui ; elle tombe s\'il bouge', () => {
  const base = act(battle(team(), foes(), { 'A:Kuntur': [5, 5] }), 'A:Kuntur');
  const all = new Set();
  for (let z = 0; z < 4; z++) {
    const cells = wingZoneCells(base, 5, 5, z);
    assert.equal(cells.length, 6);
    cells.forEach((c) => all.add(`${c.x},${c.y}`));
  }
  assert.equal(all.size, 24, 'aucune case en double, tout le carré sauf la sienne');
  assert.ok(!all.has('5,5'));
  const s = cast(base, 'Grande envergure', { variant: 3 });
  const k = getHero(s, 'A:Kuntur');
  assert.deepEqual(wingCells(s, k).map((c) => `${c.x},${c.y}`).sort(), ['3,5', '3,6', '3,7', '4,5', '4,6', '4,7']);
  assert.equal(s.pe.A, 8);
  k.x = 6;
  assert.equal(wingCells(s, k).length, 0);
});

test('Grande envergure : sur 3+, Kuntur prend le tir avec la moitié des dés ; sur 1 ou 2, l\'allié le subit', () => {
  const archer = plain('E', 'Archer', { ATT: 0, TIR: 5, DIST: 8 });
  const setup = () => {
    let s = act(battle(team(), foes(archer), { 'A:Kuntur': [5, 5], 'A:X': [4, 5], 'B:E': [4, 10] }), 'A:Kuntur');
    s = cast(s, 'Grande envergure', { variant: 3 });
    s = pass(s);
    return act(s, 'B:E');
  };
  // 1D6 = 3 : Kuntur prend le tir. 5 dés → 3 dés (4, 4, 4 : 3 touches) ; sa défense (4 dés) rate tout.
  let s = applyAction(setup(), { type: 'RANGED', targetId: 'A:X' }, dice(3, 4, 4, 4, 1, 1, 1, 1, 1, 1));
  assert.equal(getHero(s, 'A:X').pv, 20);
  assert.equal(s.lastEvent.atkDice.length, 3, 'la moitié des dés, arrondie au supérieur');
  assert.ok(getHero(s, 'A:Kuntur').pv < 20);
  // 1D6 = 2 : raté, l'allié garde le tir entier.
  s = applyAction(setup(), { type: 'RANGED', targetId: 'A:X' }, dice(2, 4, 4, 4, 4, 4));
  assert.equal(getHero(s, 'A:Kuntur').pv, 20);
  assert.equal(s.lastEvent.atkDice.length, 5);
  assert.ok(getHero(s, 'A:X').pv < 20);
});

test('Rempart de plumes : la question avant l\'attaque, puis Kuntur prend la place de l\'allié et le coup', () => {
  let s = battle(team(), foes(), { 'A:Kuntur': [5, 5], 'A:X': [7, 5], 'B:E': [8, 5] });
  s = pass(act(s, 'A:Kuntur'));
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:X' }, dice(6));
  assert.deepEqual(s.feather, { heroId: 'A:Kuntur', allyId: 'A:X', attackerId: 'B:E' });
  assert.equal(getHero(s, 'A:X').pv, 20, 'l\'attaque attend la réponse');
  assert.throws(() => applyAction(s, { type: 'END_ACTIVATION' }), /intercepte/);
  s = applyAction(s, { type: 'FEATHER_ANSWER', intercept: true });
  assert.ok(s.feather.pick);
  assert.ok(featherCells(s, getHero(s, 'A:X')).some((c) => c.x === 7 && c.y === 2));
  assert.throws(() => applyAction(s, { type: 'FEATHER_TO', x: 7, y: 9 }));
  s = applyAction(s, { type: 'FEATHER_TO', x: 7, y: 2 }, dice(6, 6, 1, 1, 1, 1));
  const k = getHero(s, 'A:Kuntur'), x = getHero(s, 'A:X');
  assert.deepEqual([k.x, k.y], [7, 5]);
  assert.deepEqual([x.x, x.y], [7, 2]);
  assert.equal(x.pv, 20);
  assert.ok(k.pv < 20, 'Kuntur subit l\'attaque');
  assert.equal(s.feather, null);
  assert.ok(getHero(s, 'B:E').attacked);
});

test('Rempart de plumes : refuser ne le dépense pas ; une fois servi, plus de question ce tour', () => {
  let s = battle(team(), foes(), { 'A:Kuntur': [5, 5], 'A:X': [7, 5], 'B:E': [8, 5], 'B:F': [7, 6] });
  s = pass(act(s, 'A:Kuntur'));
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:X' });
  s = applyAction(s, { type: 'FEATHER_ANSWER', intercept: false }, dice(6, 6));
  assert.ok(getHero(s, 'A:X').pv < 20, 'l\'allié subit l\'attaque');
  assert.deepEqual([getHero(s, 'A:Kuntur').x, getHero(s, 'A:Kuntur').y], [5, 5]);
  s = pass(s);
  s = pass(act(s, 'A:X'));
  s = act(s, 'B:F');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:X' });
  assert.ok(s.feather, 'la question revient à l\'attaque suivante');
  s = applyAction(s, { type: 'FEATHER_ANSWER', intercept: true });
  s = applyAction(s, { type: 'FEATHER_TO', x: 7, y: 2 }, dice(1, 1));
  assert.ok(getHero(s, 'A:Kuntur').passiveUsed.includes('rempartDePlumes'));
});

test('Rempart de plumes : pas de question au-delà de 3 cases', () => {
  let s = battle(team(), foes(), { 'A:Kuntur': [2, 5], 'A:X': [7, 5], 'B:E': [8, 5] });
  s = pass(act(s, 'A:Kuntur'));
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:X' }, dice(6, 6));
  assert.ok(!s.feather);
  assert.ok(getHero(s, 'A:X').pv < 20);
});

test('Cycle de l\'oiseau : envolée, ponte, garde du nid, naissance, puis il reprend', () => {
  const s = battle(team(), foes(), { 'A:Kuntur': [5, 5] });
  const k = getHero(s, 'A:Kuntur');
  assert.equal(birdOf(s).id, 'envolee');
  assert.equal(effStat(k, 'MOUV'), 8);
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), 4, 'les autres factions n\'ont rien');
  assert.deepEqual([2, 3, 4, 5].map((t) => birdOf(s, t).id), ['ponte', 'nid', 'naissance', 'envolee']);
  assert.equal(birdOf(battle([plain('X'), plain('Y'), plain('Z')], foes())), null, 'aucun Scribs : pas de cycle');
});

test('Taille imposante : Kuntur bloque la vue d\'un mage, comme un pilier ; un héros normal ne la bloque pas', () => {
  const s = battle(team(), foes(), { 'A:Kuntur': [5, 5], 'A:X': [5, 3], 'B:E': [5, 8] });
  assert.equal(getHero(s, 'A:Kuntur').taille, 'imposant');
  assert.ok(sightBlockers(s, { heroes: false }).has('5,5'));
  assert.ok(!sightBlockers(s, { heroes: false }).has('5,3'));
  assert.ok(!hasLineOfSight({ x: 5, y: 3 }, { x: 5, y: 8 }, sightBlockers(s, { heroes: false })));
});
