// Compétences de faction (docs/mecaniques-factions.md) : Courant marin (Nalga), Plaque de givre (Dévian),
// Sprit gardien (Nécro). Rang I, 1 PE, une fois par tour de jeu pour toute l'armée.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, effStat, makeHero } from './game.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const byName = (n) => HEROS.find((h) => h.nom === n);
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom, faction = 'test', stats = {}) => ({
  nom, faction, role: 'Guerrier', competences: [],
  stats: { PV: 20, ARMURE: 2, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 0, PE: 3, ...stats },
});
const map = {
  width: 14, height: 14, obstacles: [],
  startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 13, y })) },
};
function battle(a, b, pos = {}) {
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i].nom}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i].nom}`, x: 13, y: i });
  }
  for (const [id, [x, y]] of Object.entries(pos)) Object.assign(getHero(s, id), { x, y });
  return s;
}
const act = (s, id) => applyAction(s, { type: 'ACTIVATE', heroId: id });
const end = (s) => applyAction(s, { type: 'END_ACTIVATION' });
const idx = (s, id, nom) => getHero(s, id).competences.findIndex((c) => c.nom === nom);
const use = (s, id, nom, extra = {}) => applyAction(s, { type: 'USE_SKILL', index: idx(s, id, nom), ...extra }, dice(6));

test('Chaque héros de la faction reçoit sa compétence, éveillée dès le départ, sans changer les deux du départ', () => {
  for (const [nom, skill] of [['Aata', 'Courant marin'], ['Hönur', 'Plaque de givre'], ['Alfred', 'Sprit gardien']]) {
    const raw = byName(nom);
    const h = makeHero(raw, 'A');
    const i = h.competences.findIndex((c) => c.nom === skill);
    assert.equal(i, raw.competences.length, `${skill} à la suite de la carte de ${nom}`);
    assert.ok(h.unlocked.includes(i), `${skill} éveillée`);
    const without = makeHero({ ...raw, faction: 'test' }, 'A');
    assert.deepEqual(h.unlocked.filter((j) => j !== i), without.unlocked, 'les compétences du départ ne changent pas');
  }
  assert.ok(!makeHero(byName('Vega'), 'A').competences.some((c) => c.faction), 'pas de compétence de faction chez les Kosmo');
});

test('Courant marin : le lanceur et les Nalga à 4 cases ou moins avancent de 3 cases, une fois par tour pour l\'armée', () => {
  const a = [byName('Aata'), byName('Hunapo'), byName('Marama')], b = [plain('E'), plain('F'), plain('G')];
  let s = battle(a, b, { 'A:Hunapo': [3, 6], 'A:Marama': [2, 9], 'A:Aata': [3, 12] });
  const pe = s.pe.A;
  s = use(act(s, 'A:Hunapo'), 'A:Hunapo', 'Courant marin', { variant: 0 });
  assert.equal(s.pe.A, pe - 1, '1 PE');
  assert.deepEqual([getHero(s, 'A:Marama').x, getHero(s, 'A:Marama').y], [5, 9], 'Marama, à 3 cases derrière lui, avance de 3');
  assert.deepEqual([getHero(s, 'A:Hunapo').x, getHero(s, 'A:Hunapo').y], [6, 6], 'Hunapo avance de 3');
  assert.deepEqual([getHero(s, 'A:Aata').x, getHero(s, 'A:Aata').y], [3, 12], 'Aata, à plus de 4 cases, ne bouge pas');
  s = end(s);
  s = act(end(act(s, 'B:E')), 'A:Marama');
  assert.throws(() => use(s, 'A:Marama', 'Courant marin', { variant: 0 }), /Déjà lancée ce tour/);
});

test('Courant marin : un allié laissé sur place (stay) ne bouge pas', () => {
  const a = [byName('Aata'), byName('Hunapo'), byName('Marama')], b = [plain('E'), plain('F'), plain('G')];
  let s = battle(a, b, { 'A:Hunapo': [3, 6], 'A:Marama': [2, 9], 'A:Aata': [3, 8] });
  s = use(act(s, 'A:Hunapo'), 'A:Hunapo', 'Courant marin', { variant: 0, stay: ['A:Marama', 'A:Hunapo'] });
  assert.deepEqual([getHero(s, 'A:Marama').x, getHero(s, 'A:Marama').y], [2, 9], 'Marama reste');
  assert.deepEqual([getHero(s, 'A:Aata').x, getHero(s, 'A:Aata').y], [6, 8], 'Aata est emmené');
  assert.deepEqual([getHero(s, 'A:Hunapo').x, getHero(s, 'A:Hunapo').y], [6, 6], 'le lanceur part toujours');
});

test('Courant marin : un héros sur la route arrête le Nalga devant lui', () => {
  const a = [byName('Aata'), byName('Hunapo'), byName('Marama')], b = [plain('E'), plain('F'), plain('G')];
  let s = battle(a, b, { 'A:Hunapo': [3, 6], 'B:E': [5, 6] });
  s = use(act(s, 'A:Hunapo'), 'A:Hunapo', 'Courant marin', { variant: 0 });
  assert.deepEqual([getHero(s, 'A:Hunapo').x, getHero(s, 'A:Hunapo').y], [4, 6]);
  assert.deepEqual([getHero(s, 'B:E').x, getHero(s, 'B:E').y], [5, 6], 'l\'ennemi n\'est pas emporté');
});

test('Plaque de givre : −2 MOUV à l\'ennemi qui y est ou y entre, rien pour les Dévian', () => {
  const a = [byName('Hönur'), byName('Virgil'), byName('Stig')], b = [plain('E'), plain('F'), plain('G')];
  let s = battle(a, b, { 'A:Hönur': [5, 5], 'B:E': [7, 5], 'A:Virgil': [7, 6] });
  s = use(act(s, 'A:Hönur'), 'A:Hönur', 'Plaque de givre', { cell: { x: 7, y: 5 } });
  const plate = s.glyphs.find((g) => g.frost);
  assert.equal(plate.cells.length, 4);
  assert.equal(plate.until, s.tdj + 1, 'jusqu\'à la fin du tour de jeu suivant');
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), 2, 'l\'ennemi déjà dessus est englué');
  assert.equal(effStat(getHero(s, 'A:Virgil'), 'MOUV'), byName('Virgil').stats.MOUV, 'Virgil marche sans malus');
});

test('Sprit gardien : pierre et boue, effet pour les alliés et l\'inverse pour les ennemis', () => {
  const a = [byName('Alfred'), byName('Herni'), byName('Slam')], b = [plain('E'), plain('F'), plain('G')];
  let s = battle(a, b, { 'A:Alfred': [5, 5], 'A:Herni': [7, 5], 'B:E': [7, 6] });
  const herni = getHero(s, 'A:Herni').arm;
  s = use(act(s, 'A:Alfred'), 'A:Alfred', 'Sprit gardien', { sprits: [{ x: 6, y: 5, kind: 'pierre' }] });
  assert.equal(getHero(s, 'A:Herni').arm, herni + 1, '+1 armure à Herni');
  assert.equal(getHero(s, 'B:E').arm, 1, '−1 armure à l\'ennemi');
  assert.throws(() => use(s, 'A:Alfred', 'Sprit gardien', { sprits: [{ x: 6, y: 5, kind: 'feu' }] }), /Déjà|pierre ou de boue/);
});

test('Sprit gardien de boue : +1 MOUV aux alliés, −1 MOUV aux ennemis', () => {
  const a = [byName('Alfred'), byName('Herni'), byName('Slam')], b = [plain('E'), plain('F'), plain('G')];
  let s = battle(a, b, { 'A:Alfred': [5, 5], 'A:Herni': [7, 5], 'B:E': [7, 6] });
  s = use(act(s, 'A:Alfred'), 'A:Alfred', 'Sprit gardien', { sprits: [{ x: 6, y: 5, kind: 'boue' }] });
  assert.equal(effStat(getHero(s, 'A:Herni'), 'MOUV'), byName('Herni').stats.MOUV + 1);
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), 3);
});
