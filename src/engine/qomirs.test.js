// Qomirs (13e faction) : le quipu (nœuds et offrandes) et les compétences qui s'en servent.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, skillBlocker } from './game.js';
import { TEAM_PE, relocate } from './core.js';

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
const E = (s) => getHero(s, 'B:E');

const knots = (s, id) => getHero(s, id).knots ?? [];

test('les huit Qomirs existent, avec leurs PE de faction', () => {
  const q = HEROS.filter((h) => h.faction === 'qomirs');
  assert.deepEqual(q.map((h) => h.nom), ['Rumi', 'Yupanki', 'Wayra', 'Tuta', 'Willka', 'Killari', 'Sinchi', 'Samay']);
  assert.equal(q.reduce((n, h) => n + h.stats.PE, 0), 28);
});

test('quipu : déplacement vert, attaque rouge, compétence bleue ; trois nœuds au plus', () => {
  let s = battle(['Tuta'], { 'A:Tuta': [5, 5], 'B:E': [8, 5] });
  s = act(s, 'A:Tuta');
  s = applyAction(s, { type: 'MOVE', x: 7, y: 5 });
  assert.deepEqual(knots(s, 'A:Tuta'), ['V']);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  assert.deepEqual(knots(s, 'A:Tuta'), ['V', 'R'], 'une attaque ratée noue aussi');
  s = use(s, 'Tuta', 'Coup au cœur', { targetId: 'B:E' }, dice(1));
  assert.deepEqual(knots(s, 'A:Tuta'), ['V', 'R', 'B']);
  s = end(s);
  s = act(s, 'B:E'); s = end(s);
  s = act(s, 'A:X'); s = end(s);
  assert.deepEqual(knots(s, 'A:Tuta'), ['V', 'R', 'B'], 'les nœuds restent d\'une activation à l\'autre');
});

test('offrande commune : Le Sang d\'Inti (rouge, rouge, bleu) rend la compétence gratuite et dénoue le quipu', () => {
  let s = battle(['Rumi'], { 'A:Rumi': [5, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Rumi').knots = ['R', 'R'];
  s = act(s, 'A:Rumi');
  s = use(s, 'Rumi', 'Coup de masse', { targetId: 'B:E' });
  assert.equal(s.pe.A, TEAM_PE, 'aucun PE dépensé');
  assert.deepEqual(knots(s, 'A:Rumi'), [], 'les trois nœuds sont dénoués');
  assert.equal(E(s).pv, 18);
});

test('offrande commune : La Griffe de Pachamama (vert, vert, rouge) blesse les ennemis au contact de la cible', () => {
  let s = battle(['Tuta'], { 'A:Tuta': [3, 5], 'B:E': [6, 5], 'B:F': [6, 6], 'B:G': [10, 10] });
  getHero(s, 'A:Tuta').knots = ['V'];
  s = act(s, 'A:Tuta');
  s = applyAction(s, { type: 'MOVE', x: 5, y: 5 });
  assert.deepEqual(knots(s, 'A:Tuta'), ['V', 'V']);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  assert.equal(getHero(s, 'B:F').pv, 19, 'F, au contact de la cible, perd 1 PV');
  assert.equal(getHero(s, 'B:G').pv, 20, 'G est trop loin');
  assert.deepEqual(knots(s, 'A:Tuta'), []);
});

test('un Qomir repoussé par l\'ennemi perd son dernier nœud ; Rumi en armure le garde', () => {
  for (const [who, expected] of [['Tuta', ['R']], ['Rumi', ['R', 'V']]]) {
    const s = battle([who], { [`A:${who}`]: [5, 5], 'B:E': [6, 5] });
    const h = getHero(s, `A:${who}`);
    h.knots = ['R', 'V'];
    s.activeHeroId = 'B:E';
    relocate(s, h, 4, 5, 'push');
    assert.deepEqual(h.knots, expected, who);
  }
});

test('Yupanki : six nœuds ; une offrande ne dénoue que les trois derniers', () => {
  let s = battle(['Yupanki'], { 'A:Yupanki': [5, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Yupanki').knots = ['V', 'V', 'B', 'R', 'R'];
  s = act(s, 'A:Yupanki');
  s = use(s, 'Yupanki', 'Demi-lune');
  // Rouge, rouge, bleu : Le Sang d'Inti part ; le rouge en plus de la Demi-lune se noue ensuite et reste.
  assert.equal(s.pe.A, TEAM_PE, 'Sang d\'Inti : gratuit');
  assert.deepEqual(knots(s, 'A:Yupanki'), ['V', 'V', 'B', 'R'], 'il garde les trois plus anciens, puis le rouge de la Demi-lune');
});

test('Yupanki, Le Compte est bon : seulement avec six nœuds ; 1 PV par couleur différente', () => {
  let s = battle(['Yupanki'], { 'A:Yupanki': [5, 5], 'B:E': [7, 5], 'B:F': [9, 9] });
  s = act(s, 'A:Yupanki');
  assert.match(skillBlocker(s, getHero(s, 'A:Yupanki'), 4), /6 nœuds/);
  getHero(s, 'A:Yupanki').knots = ['R', 'V', 'B', 'R', 'R', 'V'];
  s = use(s, 'Yupanki', 'Le Compte est bon');
  assert.equal(E(s).pv, 17, 'trois couleurs : -3 PV');
  assert.equal(getHero(s, 'B:F').pv, 20, 'trop loin');
  assert.deepEqual(knots(s, 'A:Yupanki'), [], 'le quipu est vidé');
});

test('Killari : la compétence coûte aussi des PV ; Sang versé fait nouer un rouge à l\'allié ; Faveur de Mama Killa épargne le sang', () => {
  let s = battle(['Killari', 'Tuta'], { 'A:Killari': [5, 5], 'A:Tuta': [6, 6] });
  s = act(s, 'A:Killari');
  s = use(s, 'Killari', 'Libation', { targetId: 'A:Tuta' });
  assert.equal(getHero(s, 'A:Killari').pv, 15, '-1 PV');
  assert.deepEqual(knots(s, 'A:Tuta'), ['R'], 'Sang versé');
  let t = battle(['Killari', 'Tuta'], { 'A:Killari': [5, 5], 'A:Tuta': [6, 6] });
  getHero(t, 'A:Killari').knots = ['B', 'R'];
  t = act(t, 'A:Killari');
  t = use(t, 'Killari', 'Capacocha', { targetId: 'A:Tuta' });
  assert.equal(getHero(t, 'A:Killari').pv, 16, 'Faveur de Mama Killa : aucun PV');
  assert.equal(getHero(t, 'A:Tuta').capacocha, t.tdj);
});

test('Capacocha : une attaque ne fait pas passer l\'allié protégé sous 1 PV', () => {
  let s = battle(['Killari', 'Tuta'], { 'A:Killari': [3, 3], 'A:Tuta': [5, 5], 'B:E': [6, 5] }, { ATT: 8 });
  s = act(s, 'A:Killari');
  s = use(s, 'Killari', 'Capacocha', { targetId: 'A:Tuta' });
  s = end(s);
  getHero(s, 'A:Tuta').pv = 2;
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:Tuta' }, dice(6));
  assert.equal(getHero(s, 'A:Tuta').pv, 1);
  assert.ok(getHero(s, 'A:Tuta').alive);
});

test('Citadelle du Soleil : l\'offrande au Soleil en fin de tour (le sang d\'un héros et +1D, ou l\'énergie sans cible)', () => {
  const a = [byName('Rumi'), plain('X'), plain('Y')], b = [plain('E'), plain('F'), plain('G')];
  let s = createGame({ teamA: a, teamB: b, map: { ...map, offrande: true } });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i].nom}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i].nom}`, x: 11, y: i });
  }
  for (const [x, y] of [['Rumi', 'E'], ['X', 'F'], ['Y', 'G']]) s = end(act(end(act(s, `A:${x}`)), `B:${y}`));
  assert.equal(s.phase, 'CLEANUP');
  const pv = getHero(s, 'A:Rumi').pv;
  getHero(s, 'A:X').pv = 2;
  assert.throws(() => applyAction(s, { type: 'OFFER', team: 'A', heroId: 'A:X', kind: 'sang' }), /pas assez de PV/);
  assert.throws(() => applyAction(s, { type: 'OFFER', team: 'A', heroId: 'B:E', kind: 'sang' }), /votre équipe/);
  s = applyAction(s, { type: 'OFFER', team: 'A', heroId: 'A:Rumi', kind: 'sang' });
  assert.equal(getHero(s, 'A:Rumi').pv, pv - 2);
  assert.equal(getHero(s, 'A:Rumi').nextAttack.att, 1);
  assert.throws(() => applyAction(s, { type: 'OFFER', team: 'A', kind: 'pe' }), /Pas d'offrande/);
  // L'offrande est obligatoire : le joueur 2 ne valide pas sans elle. Il donne l'énergie : pas de cible, pas de +1D.
  assert.throws(() => applyAction(s, { type: 'READY_TDJ', team: 'B' }), /obligatoire/);
  s = applyAction(s, { type: 'OFFER', team: 'B', kind: 'pe' });
  assert.ok(s.heroes.filter((h) => h.team === 'B').every((h) => !h.nextAttack));
  s = applyAction(s, { type: 'READY_TDJ', team: 'B' });
  s = applyAction(s, { type: 'READY_TDJ', team: 'A' });
  assert.equal(s.phase, 'BATTLE');
  assert.equal(s.tdj, 2);
  assert.equal(s.pe.A, TEAM_PE);
  assert.equal(s.pe.B, TEAM_PE - 1);
});
