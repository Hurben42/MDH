import { test } from 'node:test';
import assert from 'node:assert/strict';
import { attackDist, critXp, seasonOf } from './core.js';
import { createGame, applyAction, getHero, effStat, rangedTargets } from './game.js';
import { arenaById } from './maps.js';

const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom, stats = {}, role = 'Guerrier') => ({
  nom, faction: 'test', role, competences: [],
  stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 2, PE: 3, ...stats },
});
// Plateau nu, mais qui suit les saisons comme la Clairière.
const map = {
  width: 12, height: 12, obstacles: [], seasons: true,
  startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) },
};

function battle(a, b) {
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i].nom}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i].nom}`, x: 11, y: i });
  }
  return s;
}
/** Passe au tour de jeu suivant : chaque héros est activé puis rend la main. */
function nextRound(s) {
  const tdj = s.tdj;
  for (let i = 0; i < 20 && s.tdj === tdj; i++) {
    if (s.activeHeroId) { s = applyAction(s, { type: 'END_ACTIVATION' }); continue; }
    const h = s.heroes.find((x) => x.alive && !x.activated && x.team === s.currentPlayer);
    s = applyAction(s, { type: 'ACTIVATE', heroId: h.id });
  }
  assert.equal(s.tdj, tdj + 1);
  return s;
}
const teams = () => [[plain('X'), plain('Y'), plain('Mage', {}, 'Mage')], [plain('E'), plain('F'), plain('G')]];

test('Clairière : une saison par tour de jeu, du printemps à l\'hiver, puis de nouveau le printemps', () => {
  const elfe = arenaById('elfe');
  assert.equal(elfe.width, 18);
  assert.equal(elfe.seasons, true);
  const ids = [1, 2, 3, 4, 5].map((tdj) => seasonOf({ map: elfe }, tdj)?.id);
  assert.deepEqual(ids, ['printemps', 'ete', 'automne', 'hiver', 'printemps']);
  // Les autres arènes n'ont pas de saison.
  assert.equal(seasonOf({ map: arenaById('drakko'), tdj: 1 }), null);
});

test('Printemps : +2 MOUV pour tous, jusqu\'à la fin du tour de jeu ; été : 5 PE par faction', () => {
  let s = battle(...teams());
  assert.equal(seasonOf(s).id, 'printemps');
  assert.equal(effStat(getHero(s, 'A:X'), 'MOUV'), 6);
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), 6);
  assert.deepEqual(s.pe, { A: 10, B: 10 });
  s = nextRound(s);
  assert.equal(seasonOf(s).id, 'ete');
  assert.equal(effStat(getHero(s, 'A:X'), 'MOUV'), 4);
  assert.deepEqual(s.pe, { A: 5, B: 5 });
  s = nextRound(s);
  assert.equal(seasonOf(s).id, 'automne');
  assert.deepEqual(s.pe, { A: 10, B: 10 });
});

test('Automne : le premier critique de chaque héros rapporte 2 XP, les suivants 1', () => {
  let s = battle(...teams());
  s = nextRound(nextRound(s));
  const x = getHero(s, 'A:X'), y = getHero(s, 'A:Y');
  assert.equal(critXp(s, x, 1), 2);
  assert.equal(critXp(s, x, 1), 1);
  assert.equal(critXp(s, y, 2), 3);
  // Au tour suivant (hiver), plus de bonus.
  s = nextRound(s);
  assert.equal(critXp(s, getHero(s, 'B:E'), 1), 1);
});

test('Hiver : la portée de l\'attaque magique est divisée par deux, pas celle du tir', () => {
  let s = battle(...teams());
  for (let i = 0; i < 3; i++) s = nextRound(s);
  assert.equal(seasonOf(s).id, 'hiver');
  assert.equal(attackDist(s, getHero(s, 'A:Mage')), 3);
  assert.equal(attackDist(s, getHero(s, 'A:X')), 6);
  // Le mage ne vise plus un ennemi à 5 cases.
  Object.assign(getHero(s, 'A:Mage'), { x: 5, y: 5 });
  Object.assign(getHero(s, 'B:E'), { x: 10, y: 5 });
  if (s.currentPlayer !== 'A') {
    s = applyAction(s, { type: 'ACTIVATE', heroId: s.heroes.find((h) => h.team === s.currentPlayer && !h.activated).id });
    s = applyAction(s, { type: 'END_ACTIVATION' });
  }
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Mage' });
  assert.ok(!rangedTargets(s).some((e) => e.id === 'B:E'));
  getHero(s, 'B:E').x = 8;
  assert.ok(rangedTargets(s).some((e) => e.id === 'B:E'));
});
