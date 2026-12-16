// Zamba (11e faction) : passifs d'armée (Tambour de guerre, Chant de la terre) et compétences des sept héros.
import { test } from 'node:test';
import { SKILL_DEFS } from './skillDefs.js';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, skillBlocker, skillTargets, meleeTargets, moveBudget, moveTargetCells, SONG_CRITS, startTdj } from './game.js';
import { TEAM_PE } from './core.js';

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
/** Équipe A : les héros nommés (complétés par des figurants X, Y) ; équipe B : E, F, G. */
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
const end = (s) => applyAction(s, { type: 'END_ACTIVATION' });
const use = (s, hero, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: byName(hero).competences.findIndex((c) => c.nom === comp), ...extra }, rng);
const idx = (hero, comp) => byName(hero).competences.findIndex((c) => c.nom === comp);
const E = (s) => getHero(s, 'B:E');

test('les huit Zamba existent, avec les deux passifs d\'armée', () => {
  const zamba = HEROS.filter((h) => h.faction === 'zamba');
  assert.deepEqual(zamba.map((h) => h.nom), ['Bogo', 'Kifaru', 'Takouba', 'Dzata', 'Kito', 'Bok', 'Drill', 'Sobek']);
  const s = battle(['Bogo', 'Kifaru', 'Takouba']);
  for (const h of s.heroes.filter((x) => x.team === 'A')) {
    assert.ok(h.passives.includes('tambourDeGuerre') && h.passives.includes('chantDeLaTerre'), h.nom);
  }
  assert.equal(getHero(s, 'A:Takouba').arm, 0, 'la guerrière n\'a plus d\'armure');
  assert.equal(getHero(s, 'A:Bogo').arm, 3, 'le tank porte l\'armure');
});

test('Tambour de guerre : +1D contre un ennemi déjà visé par une attaque de base, pas par une compétence', () => {
  let s = battle(['Kifaru', 'Bogo'], { 'A:Kifaru': [5, 5], 'A:Bogo': [6, 6], 'B:E': [6, 5] });
  s = act(s, 'A:Bogo');
  s = use(s, 'Bogo', 'Coup de tête', { targetId: 'B:E' });
  assert.equal(E(s).drummed, undefined, 'une compétence ne compte pas');
  Object.assign(E(s), { x: 6, y: 5 });
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  assert.equal(E(s).drummed.A, s.tdj, 'l\'attaque de base compte, même ratée');
  assert.equal(E(s).drumBy, true, 'la cible porte l\'état Tambour de guerre');
  assert.equal(s.lastEvent.atkDice.length, 4, 'pas de bonus pour la première attaque');
  s = end(s); s = act(s, 'B:F'); s = end(s);
  s = act(s, 'A:Kifaru');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 6, '5 dés d\'ATT + 1 du tambour');
});

test('Chant de la terre : 4 critiques ou plus dans le tour, +1 dégât sur la première touche du tour suivant', () => {
  let s = battle(['Takouba', 'Bogo', 'Kito'], { 'A:Takouba': [5, 5], 'B:E': [6, 5] }, { PV: 40 });
  s = act(s, 'A:Takouba');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(6));
  assert.equal(s.songCrits.A.made, 5);
  assert.ok(s.songCrits.A.made >= SONG_CRITS);
  for (const id of ['B:E', 'A:Bogo', 'B:F', 'A:Kito', 'B:G']) { s = end(s); s = act(s, id); }
  s = end(s);
  assert.equal(s.tdj, 2);
  for (const n of ['Takouba', 'Bogo', 'Kito']) assert.equal(getHero(s, `A:${n}`).warSong, 'bonus', n);
  const first = s.currentPlayer;
  if (first === 'B') { s = act(s, 'B:E'); s = end(s); }
  s = act(s, 'A:Takouba');
  const before = E(s).pv;
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(4));
  assert.equal(before - E(s).pv, 5 + 1, '5 touches, +1 du chant');
  assert.equal(getHero(s, 'A:Takouba').warSong, null, 'l\'effet part avec la touche');
});

test('Chant brisé : la première touche ne fait aucun dégât', () => {
  let s = battle(['Kifaru'], { 'A:Kifaru': [5, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Kifaru').warSong = 'malus';
  s = act(s, 'A:Kifaru');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(6));
  assert.equal(E(s).pv, 20);
  assert.equal(getHero(s, 'A:Kifaru').warSong, null);
});

test('Bogo : Pique-bœufs, Peau de bête, Défi, Troupeau', () => {
  let s = battle(['Bogo'], { 'A:Bogo': [2, 5], 'A:X': [3, 5], 'B:E': [5, 5] }, { DEF: 2 });
  getHero(s, 'A:Bogo').conditions.push({ nom: 'Poison' });
  s = act(s, 'A:Bogo');
  assert.equal(getHero(s, 'A:Bogo').conditions.length, 0, 'Pique-bœufs retire un état');
  s = use(s, 'Bogo', 'Défi', { targetId: 'B:E' });
  assert.equal(E(s).defi.by, 'A:Bogo');
  s = use(s, 'Bogo', 'Troupeau', { cell: { x: 6, y: 5 } });
  assert.equal(getHero(s, 'A:X').pv, 18, 'les alliés sur le passage sont blessés aussi');
  assert.equal(E(s).pv, 18);
  assert.deepEqual([getHero(s, 'A:Bogo').x, getHero(s, 'A:Bogo').y], [6, 5], 'il finit au bout de la ligne');
  // Défié, E ne peut frapper que Bogo au corps à corps, même avec X à portée ; un allié au contact de Bogo défend mieux.
  Object.assign(getHero(s, 'A:X'), { x: 4, y: 6 });
  s = end(s); s = act(s, 'B:E');
  assert.deepEqual(meleeTargets(s).map((t) => t.id), ['A:Bogo']);
  delete E(s).defi;
  s = applyAction(s, { type: 'MELEE', targetId: 'A:X' }, dice(4));
  assert.equal(s.lastEvent.defDice.length, 0, 'X n\'est pas au contact de Bogo : pas de dé de plus');
});

test('Peau de bête : +1D DEF pour un allié au contact de Bogo', () => {
  let s = battle(['Bogo'], { 'A:Bogo': [5, 5], 'A:X': [5, 6], 'B:E': [6, 6] });
  s = act(s, 'A:Bogo'); s = end(s); s = act(s, 'B:E');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:X' }, dice(4));
  assert.equal(s.lastEvent.defDice.length, 1);
});

test('Kifaru : Cuir tanné gratuit et cumulable, Charge en ligne droite', () => {
  let s = battle(['Kifaru'], { 'A:Kifaru': [1, 5], 'B:E': [6, 5], 'B:F': [6, 7] });
  s = act(s, 'A:Kifaru');
  s = use(s, 'Kifaru', 'Cuir tanné', {}, dice(5));
  const k = () => getHero(s, 'A:Kifaru');
  assert.equal(k().arm, 1); assert.equal(k().stats.ARM, 1);
  assert.equal(s.pe.A, TEAM_PE, 'gratuit');
  assert.match(skillBlocker(s, k(), idx('Kifaru', 'Cuir tanné')), /Déjà utilisée/);
  assert.deepEqual(skillTargets(s, k(), idx('Kifaru', 'Charge')), ['B:E'], 'F n\'est pas en ligne droite');
  s = use(s, 'Kifaru', 'Charge', { targetId: 'B:E' }, dice(6));
  assert.deepEqual([k().x, k().y], [5, 5]);
  assert.equal(E(s).pv, 20 - 5 - 2, '5 critiques, +1 dégât par 2 cases sur 4 cases');
  // Le cuir ne durcit plus au-delà de 6.
  k().stats.ARM = 6; k().arm = 6; k().skillsUsed = [];
  assert.match(skillBlocker(s, k(), idx('Kifaru', 'Cuir tanné')), /Cuir au maximum/);
  assert.throws(() => use(s, 'Kifaru', 'Cuir tanné', {}, dice(6)), /Cuir au maximum/);
});

test('Takouba : Duel, Ricanement, Estocade', () => {
  let s = battle(['Takouba'], { 'A:Takouba': [5, 5], 'B:E': [6, 5], 'B:F': [5, 6] }, { PV: 40 });
  s = act(s, 'A:Takouba');
  s = use(s, 'Takouba', 'Duel', { targetId: 'B:E' });
  const orbs = s.orbs.A;
  s = use(s, 'Takouba', 'Estocade', { targetId: 'B:E' }, dice(6));
  assert.equal(s.lastEvent.atkDice.length, 5 + 2 + 1, 'ATT 5, +2D de l\'Estocade, +1D du duel');
  assert.ok(s.orbs.A >= orbs + 1, 'Ricanement : 2 critiques sur le même ennemi, +1 orbe');
  assert.equal(moveBudget(s), 3, 'critique : elle rejoue un déplacement, même engagée');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:F' }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 5, 'aucun malus contre un autre que son adversaire de duel');
});

test('Dzata : Proie, Mise à mort, Sagaie à 8 cases qui souffle un tour', () => {
  let s = battle(['Dzata'], { 'A:Dzata': [5, 5], 'B:E': [8, 5] }, { PV: 40 });
  s = act(s, 'A:Dzata');
  const d = () => getHero(s, 'A:Dzata');
  assert.match(skillBlocker(s, d(), idx('Dzata', 'Mise à mort')), /Aucune proie/);
  s = use(s, 'Dzata', 'Sagaie', { targetId: 'B:E' }, dice(4));
  assert.equal(d().preyId, 'B:E', 'le premier ennemi blessé devient sa proie');
  assert.equal(d().spearAt ?? null, null, 'plus de lance à ramasser');
  assert.equal(SKILL_DEFS['Dzata|Sagaie'].range, 8);
  // Au tour de jeu suivant, la Sagaie souffle ; elle revient au tour d'après.
  const later = (n) => { const c = structuredClone(s); c.tdj += n; getHero(c, 'A:Dzata').skillsUsed = []; return skillBlocker(c, getHero(c, 'A:Dzata'), idx('Dzata', 'Sagaie')); };
  assert.match(later(1), /tour précédent/);
  assert.doesNotMatch(later(2) ?? '', /tour précédent/);
  s = applyAction(s, { type: 'MOVE', x: 7, y: 5 });
  assert.equal(s.glyphs.length, 0);
  s = use(s, 'Dzata', 'Mise à mort', { targetId: 'B:E' }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 6, 'ATT 5, +1D contre sa proie');
  assert.equal(s.lastEvent.crits, 6, 'chaque dé réussi est un critique');
});

test('Kito : Voltige retombe derrière la cible, Oreilles dressées voit l\'invisible à 2 cases', () => {
  let s = battle(['Kito'], { 'A:Kito': [5, 5], 'B:E': [6, 5], 'B:F': [3, 5] });
  E(s).invisible = true; getHero(s, 'B:F').invisible = true;
  s = act(s, 'A:Kito');
  const k = () => getHero(s, 'A:Kito');
  assert.deepEqual(skillTargets(s, k(), idx('Kito', 'Voltige')), ['B:E'], 'E est vu ; F aussi, mais trop loin pour la Voltige');
  s = use(s, 'Kito', 'Voltige', { targetId: 'B:E' }, dice(4));
  assert.deepEqual([k().x, k().y], [7, 5]);
  assert.equal(s.lastEvent.atkDice.length, 5, 'ATT 4, +1D dans le dos');
  s = use(s, 'Kito', 'Lance tournoyante', { cell: { x: 6, y: 5 } });
  assert.ok(E(s).conditions.some((c) => c.nom === 'Saignement'));
});

test('Bok : Cornes, Tir en course, Volée', () => {
  let s = battle(['Bok'], { 'A:Bok': [2, 5], 'B:E': [8, 5], 'B:F': [8, 7], 'B:G': [3, 4] });
  s = act(s, 'A:Bok');
  s = applyAction(s, { type: 'MOVE', x: 4, y: 5 });
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(4));
  assert.equal(moveBudget(s), 3, 'MOUV 5, 2 cases faites : il lui en reste 3 après son tir');
  s = use(s, 'Bok', 'Volée', { targetIds: ['B:E', 'B:F'] });
  assert.equal(getHero(s, 'B:F').pv, 19);
  s = end(s);
  Object.assign(getHero(s, 'B:G'), { x: 5, y: 5 });
  s = act(s, 'B:G');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:Bok' }, dice(1));
  assert.equal(getHero(s, 'B:G').pv, 19, 'son attaque ne fait aucun dégât : il se blesse sur les cornes');
});

test('Drill : Osselets, Rassemblement, Mauvais œil', () => {
  let s = battle(['Drill'], { 'A:Drill': [5, 5], 'A:X': [5, 10], 'B:E': [8, 5] });
  s = act(s, 'A:Drill');
  const cells = moveTargetCells(s, getHero(s, 'A:Drill'), idx('Drill', 'Rassemblement'), 'A:X');
  assert.equal(cells.length, 8, 'les 8 cases autour de Drill');
  s = use(s, 'Drill', 'Rassemblement', { targetId: 'A:X', cell2: cells[0] }, dice(6));
  assert.equal(s.pe.A, TEAM_PE, 'osselets à 6 : le sort est gratuit');
  assert.deepEqual([getHero(s, 'A:X').x, getHero(s, 'A:X').y], [cells[0].x, cells[0].y]);
  s = use(s, 'Drill', 'Mauvais œil', { targetId: 'B:E' }, dice(1));
  assert.equal(s.pe.A, TEAM_PE - 4, 'osselets à 1 : 1 PE de plus');
  assert.equal(E(s).pv, 18);
  assert.equal(E(s).drummed.A, s.tdj, 'la cible compte comme déjà attaquée');
});

test('Bond : 1 PV à chaque ennemi adjacent à l\'arrivée, saignement sur 4+ seulement', () => {
  const bleeds = (s) => E(s).conditions.some((c) => c.nom === 'Saignement');
  let s = battle(['Dzata'], { 'A:Dzata': [3, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Dzata');
  const pv = E(s).pv + E(s).armure;
  const low = use(s, 'Dzata', 'Bond', { cell: { x: 5, y: 5 } }, dice(3));
  assert.deepEqual([getHero(low, 'A:Dzata').x, E(low).pv + E(low).armure, bleeds(low)], [5, pv - 1, false]);
  const high = use(s, 'Dzata', 'Bond', { cell: { x: 5, y: 5 } }, dice(4));
  assert.deepEqual([E(high).pv + E(high).armure, bleeds(high)], [pv - 1, true]);
  // Sans ennemi à côté de l'arrivée : un simple bond.
  const far = use(s, 'Dzata', 'Bond', { cell: { x: 3, y: 7 } }, dice(6));
  assert.deepEqual([E(far).pv + E(far).armure, bleeds(far)], [pv, false]);
});

test('porteur de bannière : pas d\'invisibilité, pas de bond, et un allié ne l\'attire pas à lui', () => {
  let s = battle(['Dzata', 'Drill'], { 'A:Dzata': [4, 4], 'A:Drill': [4, 8], 'A:X': [6, 8] });
  s = act(s, 'A:Dzata');
  const dzata = getHero(s, 'A:Dzata');
  assert.equal(skillBlocker(s, dzata, idx('Dzata', 'Hautes herbes')), null);
  dzata.banner = 'B';
  assert.match(skillBlocker(s, dzata, idx('Dzata', 'Hautes herbes')), /invisible/);
  assert.match(skillBlocker(s, dzata, idx('Dzata', 'Bond')), /que marcher/);
  // Rassemblement (Drill) : le porteur n'est plus une cible, l'autre allié le reste.
  const targets = skillTargets(s, getHero(s, 'A:Drill'), idx('Drill', 'Rassemblement')).map((t) => t.id ?? t);
  assert.ok(!targets.includes('A:Dzata') && targets.includes('A:X'));
});

test('Kifaru : allonge 2, Séisme à 2 cases, Coup de corne seulement contre une armure', () => {
  let s = battle(['Kifaru', 'Bogo'], { 'A:Kifaru': [5, 5], 'A:Bogo': [5, 7], 'B:E': [7, 5], 'B:F': [8, 5] });
  s = act(s, 'A:Kifaru');
  const kifaru = getHero(s, 'A:Kifaru');
  assert.equal(kifaru.stats.CAC, 2);
  // Coup de corne : E n'a pas d'armure, il n'est pas une cible ; avec de l'armure, il le devient.
  const corne = () => skillTargets(s, kifaru, idx('Kifaru', 'Coup de corne')).map((t) => t.id ?? t);
  assert.deepEqual(corne(), []);
  getHero(s, 'B:E').arm = 1;
  assert.deepEqual(corne(), ['B:E']);
  // Séisme : E (2 cases) et Bogo (2 cases, allié) sont touchés, F (3 cases) non.
  const pv = (id) => getHero(s, id).pv, before = { e: pv('B:E'), f: pv('B:F'), bogo: pv('A:Bogo') };
  s.pe.A = 10;
  s = use(s, 'Kifaru', 'Séisme');
  assert.deepEqual([pv('B:E'), pv('B:F'), pv('A:Bogo')], [before.e - 2, before.f, before.bogo - 2]);
});

test('Tambour de guerre : l\'état n\'apparaît que face à des Zamba, et tombe au tour de jeu suivant', () => {
  // Un Zamba (équipe A) attaqué par un figurant adverse : pas d'état, l'équipe B n'a pas de Zamba.
  let s = battle(['Kifaru', 'Bogo'], { 'A:Kifaru': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Kifaru');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  assert.equal(E(s).drumBy, true);
  s = end(s); s = act(s, 'B:E');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:Kifaru' }, dice(1));
  assert.equal(getHero(s, 'A:Kifaru').drumBy, undefined, 'visé par un camp sans Zamba : pas d\'état');
  const n = structuredClone(s); startTdj(n, () => 0.5);
  assert.equal(E(n).drumBy, undefined, 'l\'état tombe au tour de jeu suivant');
});
