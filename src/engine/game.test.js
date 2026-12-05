import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createGame, applyAction, getHero, moveOptions, meleeTargets, rangedTargets,
  heroOptions, addCondition, RuleError, TEAM_PE, roundSummary,
} from './game.js';
import { resolveAttack, resolveHeal } from './dice.js';
import { hasLineOfSight, key } from './grid.js';

/** rng qui renvoie les faces de dés données (1-6), dans l'ordre. */
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };

const hero = (nom, stats, role = 'Guerrier') => ({
  nom, faction: 'test', role,
  stats: { PV: 10, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 0, SORT: 0, PE: 3, ...stats },
});

const teamA = [hero('Cap', { PE: 5 }), hero('Mage', { DIST: 6, ATT: 3 }, 'Mage'), hero('Soin', { SORT: '3/5+', DIST: 6 }, 'Soutien')];
const teamB = [hero('Chef', { PE: 5, ARMURE: 3 }), hero('Brute', { CAC: 2 }), hero('Archer', { DIST: 5 })];

const map = {
  width: 12, height: 12, obstacles: [{ x: 5, y: 5 }],
  startZones: {
    A: [0, 1, 2, 3, 4, 5].map((y) => ({ x: 0, y })),
    B: [0, 1, 2, 3, 4, 5].map((y) => ({ x: 11, y })),
  },
};

/** Partie prête au combat : A commence, héros placés sur les colonnes 0 et 11. */
function battle(positions = {}) {
  let s = createGame({ teamA, teamB, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  const order = ['A:Cap', 'B:Chef', 'A:Mage', 'B:Brute', 'A:Soin', 'B:Archer'];
  order.forEach((id, i) => {
    const x = id.startsWith('A') ? 0 : 11;
    s = applyAction(s, { type: 'PLACE', heroId: id, x, y: Math.floor(i / 2) });
  });
  // Repositionne librement pour les tests.
  for (const [id, [x, y]] of Object.entries(positions)) Object.assign(getHero(s, id), { x, y });
  return s;
}

test('initiative puis placement alterné, puis TDJ 1 avec 10 PE', () => {
  let s = createGame({ teamA, teamB, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(3, 3, 3, 3, 6, 5, 1, 2));
  assert.equal(s.initiative.winner, 'A');
  assert.equal(s.initiative.rerolls, 1);
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: false });
  assert.equal(s.currentPlayer, 'B');
  assert.throws(() => applyAction(s, { type: 'PLACE', heroId: 'A:Cap', x: 0, y: 0 }), RuleError);
  assert.throws(() => applyAction(s, { type: 'PLACE', heroId: 'B:Chef', x: 5, y: 0 }), RuleError);
  s = applyAction(s, { type: 'PLACE', heroId: 'B:Chef', x: 11, y: 0 });
  assert.equal(s.currentPlayer, 'A');
  s = battle();
  assert.equal(s.phase, 'BATTLE');
  assert.equal(s.tdj, 1);
  assert.deepEqual(s.pe, { A: TEAM_PE, B: TEAM_PE });
  assert.equal(s.currentPlayer, 'A');
});

test('marche limitée au MOUV, contourne les obstacles, une seule fois', () => {
  let s = battle({ 'A:Cap': [4, 5] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  const opts = moveOptions(s);
  assert.ok(!opts.has(key(5, 5)), 'obstacle infranchissable');
  assert.ok(opts.has(key(6, 5)), 'contourne (3 pas)');
  assert.ok(!opts.has(key(8, 6)), 'hors MOUV');
  s = applyAction(s, { type: 'MOVE', x: 6, y: 5 });
  assert.throws(() => applyAction(s, { type: 'MOVE', x: 6, y: 6 }), /déjà déplacé/);
});

test('course : 1 PE, MOUV + 1D6, plus de PE ensuite', () => {
  let s = battle();
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  s = applyAction(s, { type: 'START_RUN' }, dice(3));
  const h = getHero(s, 'A:Cap');
  assert.equal(h.runRange, 7);
  assert.equal(s.pe.A, TEAM_PE - 1);
  s = applyAction(s, { type: 'MOVE', x: 7, y: 0 });
  assert.equal(heroOptions(s).run, false);
});

test('attaque : touches - défenses + critiques, armure absorbée en premier', () => {
  // ATT 4 : 4,5 touches, 6 critique, 1 raté. DEF 1 : 4 défendu.
  const r = resolveAttack({ att: 4, def: 1, armor: 1, rng: dice(4, 5, 6, 1, 4) });
  assert.equal(r.hits, 2); assert.equal(r.crits, 1); assert.equal(r.blocks, 1);
  assert.equal(r.damage, 2); assert.equal(r.absorbed, 1); assert.equal(r.pvLoss, 1);
  const m = resolveAttack({ att: 1, def: 0, armor: 5, ignoreArmor: true, rng: dice(6) });
  assert.equal(m.pvLoss, 1);
});

test('CàC : allonge, engagement, désengagement payant, XP et orbe', () => {
  let s = battle({ 'A:Cap': [6, 0], 'B:Chef': [7, 0] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  assert.deepEqual(meleeTargets(s).map((t) => t.id), ['B:Chef']);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Chef' }, dice(6, 6, 4));
  const chef = getHero(s, 'B:Chef');
  assert.equal(chef.arm, 1, 'armure 3 - 2 critiques');
  assert.equal(chef.pv, 10);
  assert.equal(getHero(s, 'A:Cap').xp, 2);
  assert.equal(s.orbs.A, 1, 'une seule orbe par activation');
  assert.deepEqual(chef.engagedWith, ['A:Cap']);
  assert.throws(() => applyAction(s, { type: 'MELEE', targetId: 'B:Chef' }), /déjà attaqué/);
  assert.throws(() => applyAction(s, { type: 'MOVE', x: 6, y: 1 }), /engagé/);
  s = applyAction(s, { type: 'DISENGAGE' });
  assert.equal(s.pe.A, TEAM_PE - 1);
  assert.deepEqual(getHero(s, 'B:Chef').engagedWith, []);
  s = applyAction(s, { type: 'MOVE', x: 6, y: 1 });
});

test('distance : portée, ligne de vue, magicien ignore l\'armure, mise à mort = 3 XP', () => {
  let s = battle({ 'A:Mage': [5, 3], 'B:Chef': [5, 7], 'B:Brute': [3, 7] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Mage' });
  assert.ok(!rangedTargets(s).some((t) => t.id === 'B:Chef'), 'obstacle en (5,5) bloque la vue');
  assert.ok(rangedTargets(s).some((t) => t.id === 'B:Brute'));
  getHero(s, 'B:Brute').pv = 1;
  getHero(s, 'B:Brute').arm = 5;
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Brute' }, dice(6, 1, 1));
  const brute = getHero(s, 'B:Brute');
  assert.equal(brute.alive, false);
  assert.equal(getHero(s, 'A:Mage').xp, 1 + 3);
  assert.equal(s.orbs.A, 1);
});

test('soin : une fois par équipe et par tour, plafonné aux PV max', () => {
  let s = battle({ 'A:Soin': [0, 2], 'A:Cap': [0, 4] });
  getHero(s, 'A:Cap').pv = 5;
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Soin' });
  // Lanceur 3D (5+) : 6 critique, 5 soin, 2 raté. Receveur : 4 valide.
  s = applyAction(s, { type: 'HEAL', targetId: 'A:Cap' }, dice(6, 5, 2, 4));
  assert.equal(getHero(s, 'A:Cap').pv, 7);
  assert.equal(s.healUsed.A, true);
  assert.equal(heroOptions(s).heal, false);
  const r = resolveHeal({ dice: 2, threshold: 5, rng: dice(6, 6) });
  assert.equal(r.amount, 2);
});

test('activations alternées, PE max par héros, fin de TDJ et conditions', () => {
  let s = battle();
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Mage' });
  s = applyAction(s, { type: 'START_RUN' }, dice(1));
  assert.throws(() => applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' }), /Terminez/);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  assert.equal(s.currentPlayer, 'B');
  assert.throws(() => applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' }), RuleError);

  // Conditions posées à la main (les compétences arriveront en phase 3).
  addCondition(s, getHero(s, 'B:Chef'), 'Poison');
  addCondition(s, getHero(s, 'A:Cap'), 'Immobilisation');
  for (const id of ['B:Chef', 'A:Cap', 'B:Brute', 'A:Soin', 'B:Archer']) {
    s = applyAction(s, { type: 'ACTIVATE', heroId: id });
    s = applyAction(s, { type: 'END_ACTIVATION' });
  }
  assert.equal(s.phase, 'CLEANUP', 'B a des PE et un malus supprimable');
  s = applyAction(s, { type: 'END_TDJ' });
  assert.equal(s.tdj, 2);
  assert.equal(getHero(s, 'B:Chef').pv, 9, 'poison -1 PV');
  assert.deepEqual(getHero(s, 'A:Cap').conditions, [], 'immobilisation 1 TDJ');
  assert.deepEqual(s.pe, { A: TEAM_PE, B: TEAM_PE });
});

test('suppression d\'un malus pour 1 PE en fin de tour', () => {
  let s = battle();
  addCondition(s, getHero(s, 'A:Cap'), 'Saignement');
  for (const id of ['A:Cap', 'B:Chef', 'A:Mage', 'B:Brute', 'A:Soin', 'B:Archer']) {
    s = applyAction(s, { type: 'ACTIVATE', heroId: id });
    s = applyAction(s, { type: 'END_ACTIVATION' });
  }
  s = applyAction(s, { type: 'CLEANSE', heroId: 'A:Cap', condition: 'Saignement' });
  assert.equal(s.pe.A, TEAM_PE - 1);
  s = applyAction(s, { type: 'END_TDJ' });
  assert.equal(getHero(s, 'A:Cap').pv, 10);
});

test('victoire quand une équipe n\'a plus de héros', () => {
  let s = battle({ 'A:Cap': [6, 0], 'B:Chef': [7, 0] });
  for (const id of ['B:Brute', 'B:Archer']) getHero(s, id).alive = false;
  getHero(s, 'B:Chef').pv = 1; getHero(s, 'B:Chef').arm = 0;
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Chef' }, dice(6, 1));
  assert.equal(s.phase, 'END');
  assert.equal(s.winner, 'A');
  assert.throws(() => applyAction(s, { type: 'END_ACTIVATION' }), /terminée/);
});

test('ligne de vue', () => {
  const blockers = new Set([key(2, 2)]);
  assert.equal(hasLineOfSight({ x: 0, y: 0 }, { x: 4, y: 4 }, blockers), false);
  assert.equal(hasLineOfSight({ x: 0, y: 0 }, { x: 4, y: 0 }, blockers), true);
  // Diagonale qui passe exactement entre deux obstacles : la vue passe (permissive).
  assert.equal(hasLineOfSight({ x: 0, y: 0 }, { x: 2, y: 2 }, new Set([key(1, 0), key(0, 1)])), true);
  assert.equal(hasLineOfSight({ x: 0, y: 0 }, { x: 2, y: 2 }, new Set([key(1, 1)])), false);
});

test('l\'état d\'origine n\'est jamais modifié', () => {
  const s = battle();
  const snapshot = JSON.stringify(s);
  applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  assert.equal(JSON.stringify(s), snapshot);
});

test('aperçu : probabilités exactes', async () => {
  const { attackOdds } = await import('./dice.js');
  // 1 dé ATT, 0 DEF : 1/3 touche + 1/6 critique → 0,5 dégât moyen.
  const a = attackOdds({ att: 1, def: 0, armor: 0, pv: 1 });
  assert.ok(Math.abs(a.expected - 0.5) < 1e-9);
  assert.ok(Math.abs(a.killChance - 0.5) < 1e-9);
  // 1 ATT contre 1 DEF : touche bloquée 1 fois sur 2 → 1/6 + 1/6 = 1/3.
  const b = attackOdds({ att: 1, def: 1, armor: 0, pv: 5 });
  assert.ok(Math.abs(b.expected - 1 / 3) < 1e-9);
  assert.equal(b.killChance, 0);
  // Armure absorbante, sauf magicien.
  assert.equal(attackOdds({ att: 3, def: 0, armor: 9, pv: 5 }).expected, 0);
  assert.ok(attackOdds({ att: 3, def: 0, armor: 9, pv: 5, ignoreArmor: true }).expected > 0);
});

test('portées affichées : CàC sans ligne de vue, distance avec', async () => {
  const { actionRangeCells } = await import('./game.js');
  let s = battle({ 'A:Mage': [5, 3] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Mage' });
  const ranged = actionRangeCells(s, 'ranged');
  assert.ok(!ranged.some((c) => c.x === 5 && c.y === 5), 'obstacle exclu');
  assert.equal(ranged.find((c) => c.x === 5 && c.y === 7).los, false, 'derrière l\'obstacle');
  assert.equal(ranged.find((c) => c.x === 5 && c.y === 4).los, true);
  assert.equal(actionRangeCells(s, 'melee').length, 4);
});

test('statistiques par tour : dégâts, K.O., soins, PE, cumul de la partie', () => {
  let s = battle({ 'A:Mage': [5, 3], 'B:Brute': [3, 7], 'A:Soin': [0, 2], 'A:Cap': [0, 4] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Mage' });
  getHero(s, 'B:Brute').pv = 1;
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Brute' }, dice(6, 1, 1));
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Chef' });
  s = applyAction(s, { type: 'START_RUN' }, dice(1));
  s = applyAction(s, { type: 'END_ACTIVATION' });
  getHero(s, 'A:Cap').pv = 5;
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Soin' });
  s = applyAction(s, { type: 'HEAL', targetId: 'A:Cap' }, dice(6, 5, 2, 4));

  const r1 = roundSummary(s, 1);
  const of = (id) => r1.heroes.find((x) => x.hero.id === id).stats;
  assert.equal(of('A:Mage').dealt, 1, 'les PV réellement retirés (1 restant)');
  assert.equal(of('A:Mage').kills, 1);
  assert.equal(of('A:Mage').xp, 4);
  assert.equal(of('B:Brute').taken, 1);
  assert.equal(of('B:Brute').ko, 1);
  assert.equal(of('B:Chef').pe, 1, 'course');
  assert.equal(of('A:Soin').healed, 2);
  assert.equal(r1.teams.A.dealt, 1);
  assert.equal(r1.teams.B.pe, 1);
  assert.equal(r1.heroes.length, 6, 'tous les héros, même inactifs');
  assert.deepEqual(roundSummary(s, 2).teams.A.dealt, 0, 'tour pas encore joué');
  assert.equal(roundSummary(s).teams.A.healed, 2, 'cumul de la partie');

  // Journal détaillé : l'attaque garde son jet, le soin et la course leurs dés.
  const shot = s.log.find((e) => e.data?.action === 'ranged');
  assert.equal(shot.data.heroId, 'A:Mage');
  assert.deepEqual(shot.data.roll.atkDice.length, 3);
  assert.equal(s.log.find((e) => e.data?.action === 'run').data.die, 1);
  assert.equal(s.log.find((e) => e.data?.action === 'heal').data.heal.healed, 2);
});
