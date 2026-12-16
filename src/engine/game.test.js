import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BISON_DAMAGE, HERD_DAMAGE, HERD_MOUV, HERD_WIDTH, STORM_SIZE, OMENS, augureSide, stormZones, scoreBoard, SCORE, LAST_TDJ,
  createGame, applyAction, getHero, moveOptions, meleeTargets, rangedTargets,
  heroOptions, addCondition, RuleError, TEAM_PE, roundSummary, gameAwards, placementCells, effStat, orbOffers,
  movePath, extendMoveTrail, attackPreview, ORB_SPAWN, pickupOptions, pickupNeedsPe, PICKUP_COST, portalExit, portalOptions, moveBudget, teleports, flies, BANNER_MAX_MOVE, BANNER_BONUS, SHAKEN, PLANT_COST, RETURN_COST, returnCost,
} from './game.js';
import { damage as damageHero } from './core.js';
import { ARENAS, DRAFT_ARENAS, DEFAULT_MAP, DEPLOYMENTS, arenaById, pickOtherArena } from './maps.js';
import { resolveAttack, resolveHeal } from './dice.js';
import { hasLineOfSight, key } from './grid.js';
import { sightBlockers } from './core.js';

/** rng qui renvoie les faces de dés données (1-6), dans l'ordre. */
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };

const hero = (nom, stats, role = 'Guerrier') => ({
  nom, faction: 'test', role,
  stats: { PV: 10, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 0, SORT: 0, PE: 3, ...stats },
});

const teamA = [hero('Cap', { PE: 5 }), hero('Tireur', { DIST: 6, ATT: 3, TIR: 3 }, 'Archer'), hero('Soin', { SORT: '3/5+', DIST: 6 }, 'Soutien')];
const teamB = [hero('Chef', { PE: 5, ARMURE: 3 }), hero('Brute', { CAC: 2 }), hero('Archer', { DIST: 5, TIR: 2 })];

const map = {
  width: 12, height: 12, obstacles: [{ x: 5, y: 5 }],
  startZones: {
    A: [0, 1, 2, 3, 4, 5].map((y) => ({ x: 0, y })),
    B: [0, 1, 2, 3, 4, 5].map((y) => ({ x: 11, y })),
  },
};

/** Partie prête au combat : A commence, héros placés sur les colonnes 0 et 11. */
const battleOn = (...args) => battle(...args);
function battle(positions = {}, onMap = map, at = (id, i) => ({ x: id.startsWith('A') ? 0 : 11, y: Math.floor(i / 2) })) {
  let s = createGame({ teamA, teamB, map: onMap });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  const order = ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer'];
  order.forEach((id, i) => { s = applyAction(s, { type: 'PLACE', heroId: id, ...at(id, i) }); });
  // Repositionne librement pour les tests.
  for (const [id, [x, y]] of Object.entries(positions)) Object.assign(getHero(s, id), { x, y });
  return s;
}

test('TIR : dés lancés à distance, ATT au corps à corps ; sans TIR, pas de tir', () => {
  const archer = { nom: 'Arc', faction: 'test', stats: { PV: 10, ATT: 1, TIR: 3, DEF: 2, MOUV: 4, DIST: 6, PE: 3 }, competences: [] };
  const s = createGame({ teamA: [archer, ...teamA.slice(1)], teamB, map });
  const h = s.heroes.find((x) => x.nom === 'Arc'), soin = s.heroes.find((x) => x.nom === 'Soin');
  assert.equal(h.stats.ATT, 1);
  assert.equal(effStat(h, 'TIR'), 3);
  // Un bonus d'ATT vaut pour toute attaque du tireur…
  h.mods.push({ stat: 'ATT', v: 1 });
  assert.deepEqual([effStat(h, 'ATT'), effStat(h, 'TIR')], [2, 4]);
  // … mais ne donne pas de tir à qui n'en a pas : la DIST seule ne permet pas de tirer.
  soin.mods.push({ stat: 'ATT', v: 1 });
  assert.equal(effStat(soin, 'TIR'), 0);
});

test('postes de déploiement : un seul héros par poste', () => {
  const postes = { ...map, startZones: DEPLOYMENTS.postes };
  let s = createGame({ teamA, teamB, map: postes });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  const ids = (t) => s.heroes.filter((h) => h.team === t).map((h) => h.id);
  s = applyAction(s, { type: 'PLACE', heroId: ids('A')[0], x: 0, y: 0 });
  s = applyAction(s, { type: 'PLACE', heroId: ids('B')[0], x: 11, y: 11 });
  // Le poste du coin (10 cases, rangées 0 à 3) est complet : ses neuf autres cases ne sont plus proposées.
  assert.throws(() => applyAction(s, { type: 'PLACE', heroId: ids('A')[1], x: 1, y: 1 }), RuleError);
  assert.ok(!placementCells(s).some((c) => c.y < 4));
  assert.equal(placementCells(s).length, 16);
  s = applyAction(s, { type: 'PLACE', heroId: ids('A')[1], x: 1, y: 6 });
  assert.equal(s.currentPlayer, 'B');
});

test('initiative puis placement alterné, puis TDJ 1 avec 10 PE', () => {
  let s = createGame({ teamA, teamB, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(3, 3, 3, 3, 6, 5, 1, 2));
  assert.equal(s.initiative.winner, 'A');
  assert.equal(s.initiative.rerolls, 1);
  assert.deepEqual(s.initiative.ties, [{ A: [3, 3], B: [3, 3] }]);
  assert.deepEqual([s.initiative.A, s.initiative.B], [[6, 5], [1, 2]]);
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

test('changer d\'arène : jamais la même, et le perdant du jet commence', () => {
  for (const a of ARENAS) for (let i = 0; i < 20; i++) assert.notEqual(pickOtherArena(a.id, () => i / 20).id, a.id);
  let s = createGame({ teamA, teamB, map: DEFAULT_MAP });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1)); // A gagne
  assert.throws(() => applyAction(s, { type: 'CHANGE_ARENA', mapId: DEFAULT_MAP.id }));
  s = applyAction(s, { type: 'CHANGE_ARENA' }, () => 0.99);
  assert.notEqual(s.map.id, DEFAULT_MAP.id);
  assert.equal(s.phase, 'PLACEMENT');
  assert.equal(s.firstPlayer, 'B');
  assert.equal(s.currentPlayer, 'B');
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

test('attaque magique : un mage sans TIR frappe à distance avec ses dés de SORT', () => {
  const mage = { nom: 'Mago', faction: 'test', role: 'Mage', stats: { PV: 10, ATT: 1, DEF: 2, MOUV: 4, DIST: 6, SORT: 4, PE: 3 }, competences: [] };
  let s = createGame({ teamA: [mage, ...teamA.slice(1)], teamB, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  ['A:Mago', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer'].forEach((id, i) => {
    s = applyAction(s, { type: 'PLACE', heroId: id, x: id.startsWith('A') ? 0 : 11, y: Math.floor(i / 2) });
  });
  Object.assign(getHero(s, 'A:Mago'), { x: 2, y: 8 });
  Object.assign(getHero(s, 'B:Brute'), { x: 6, y: 8 });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Mago' });
  assert.ok(rangedTargets(s).some((e) => e.id === 'B:Brute'));
  assert.equal(attackPreview(s, 'B:Brute', 'ranged').att, 4, '4 dés de SORT');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Brute' }, dice(6));
  assert.equal(s.lastEvent.magic, true);
  assert.equal(s.lastEvent.atkDice.length, 4);
});

test('engagé au corps à corps : ni tir ni attaque magique', () => {
  let s = battle({ 'A:Tireur': [4, 8], 'B:Brute': [5, 8], 'B:Archer': [6, 10] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  // Sans engagement, il peut tirer sur les deux.
  assert.equal(rangedTargets(s).length, 2);
  getHero(s, 'A:Tireur').engagedWith.push('B:Brute');
  getHero(s, 'B:Brute').engagedWith.push('A:Tireur');
  assert.deepEqual(rangedTargets(s), []);
  assert.throws(() => applyAction(s, { type: 'RANGED', targetId: 'B:Archer' }), /engagé au corps à corps/);
  assert.ok(meleeTargets(s).some((e) => e.id === 'B:Brute'), 'le CàC reste possible');
});

test('portées : le CàC et le tir comptent les diagonales', () => {
  let s = battle({ 'A:Tireur': [4, 8], 'B:Brute': [5, 9], 'B:Archer': [8, 4] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  assert.deepEqual(meleeTargets(s).map((t) => t.id), ['B:Brute'], 'la case en diagonale est au contact');
  // DIST 6 : l'Archer est à 8 cases sans diagonale, à 4 en diagonale.
  assert.deepEqual(rangedTargets(s).map((t) => t.id).sort(), ['B:Archer', 'B:Brute']);
});

test('chemin : contourne un piège ennemi si le mouvement le permet, suit le tracé du joueur', () => {
  let s = battle({ 'A:Cap': [2, 8] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  // Piège adverse en (3,8), droit devant : le chemin vers (4,8) fait le détour (4 pas, MOUV 4).
  s.traps.push({ id: 't', team: 'B', owner: 'B:Chef', name: 'Piège', cells: [{ x: 3, y: 8 }], effects: [{ dmg: 3 }] });
  const safe = movePath(s, 4, 8);
  assert.equal(safe.length, 4);
  assert.ok(!safe.some((c) => c.x === 3 && c.y === 8), 'évite le piège');
  // Sans mouvement suffisant pour le détour, on passe au plus court.
  getHero(s, 'A:Cap').mods.push({ stat: 'MOUV', v: -2 });
  assert.deepEqual(movePath(s, 4, 8), [{ x: 3, y: 8 }, { x: 4, y: 8 }]);
  getHero(s, 'A:Cap').mods.pop();

  // Tracé à la souris : par le bas de l'obstacle (5,5) plutôt que par le haut.
  s = battle({ 'A:Cap': [4, 5] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  let trail = [];
  for (const c of [{ x: 4, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 }, { x: 6, y: 5 }]) trail = extendMoveTrail(s, trail, c);
  assert.deepEqual(trail.map((c) => `${c.x},${c.y}`), ['4,6', '5,6', '6,6', '6,5']);
  // Revenir sur une case du tracé le raccourcit.
  assert.equal(extendMoveTrail(s, trail, { x: 5, y: 6 }).length, 2);
  s = applyAction(s, { type: 'MOVE', x: 6, y: 5, path: trail });
  assert.deepEqual(s.events.at(-1).path.slice(1).map((c) => `${c.x},${c.y}`), ['4,6', '5,6', '6,6', '6,5']);
  // Un tracé invalide (saut de case) est ignoré au profit du chemin calculé.
  let t = battle({ 'A:Cap': [4, 5] });
  t = applyAction(t, { type: 'ACTIVATE', heroId: 'A:Cap' });
  t = applyAction(t, { type: 'MOVE', x: 6, y: 5, path: [{ x: 6, y: 5 }] });
  assert.equal(getHero(t, 'A:Cap').x, 6);
  assert.equal(t.events.at(-1).path.length, 5, 'départ + 4 pas autour de l\'obstacle');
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

test('orbes : XP, PE, bonus d\'équipe et bonus d\'élite', () => {
  let s = battle();
  s.orbs.A = 30;
  assert.deepEqual(orbOffers(s, 'B'), { xp: false, pe: false, bonus: false, elite: false }, 'pas pendant le tour adverse');
  s = applyAction(s, { type: 'SPEND_ORBS', offer: 'xp', heroId: 'A:Cap' });
  assert.equal(getHero(s, 'A:Cap').xp, 1);
  assert.equal(s.orbs.A, 27, 'pas d\'orbe rendue par l\'XP achetée');
  assert.throws(() => applyAction(s, { type: 'SPEND_ORBS', offer: 'xp', heroId: 'B:Chef' }), RuleError);
  s = applyAction(s, { type: 'SPEND_ORBS', offer: 'pe' });
  assert.equal(s.pe.A, TEAM_PE + 1);
  assert.throws(() => applyAction(s, { type: 'SPEND_ORBS', offer: 'bonus', stat: 'DEF' }), RuleError);
  s = applyAction(s, { type: 'SPEND_ORBS', offer: 'bonus', stat: 'MOUV' });
  assert.equal(effStat(getHero(s, 'A:Soin'), 'MOUV'), 4 + 2);
  s = applyAction(s, { type: 'SPEND_ORBS', offer: 'elite' });
  assert.equal(s.orbs.A, 30 - 3 - 4 - 6 - 10);
  assert.ok(getHero(s, 'A:Tireur').mods.some((m) => m.stat === 'DMG_ONCE' && m.v === 1));
  assert.throws(() => applyAction(s, { type: 'SPEND_ORBS', offer: 'elite' }), /10 orbes/);
});

test('course : plus d\'attaque ni de tir ensuite, même au contact', () => {
  let s = battle({ 'A:Tireur': [5, 3], 'B:Brute': [3, 7] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  assert.ok(rangedTargets(s).length > 0, 'à portée avant de courir');
  s = applyAction(s, { type: 'START_RUN' }, dice(6));
  s = applyAction(s, { type: 'MOVE', x: 3, y: 6 });
  assert.deepEqual([meleeTargets(s), rangedTargets(s)], [[], []]);
  assert.equal(heroOptions(s).melee, false);
  assert.throws(() => applyAction(s, { type: 'MELEE', targetId: 'B:Brute' }), /couru/);
  assert.throws(() => applyAction(s, { type: 'RANGED', targetId: 'B:Brute' }), /couru/);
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
  assert.equal(s.pe.A, TEAM_PE - 2, '1 PE pour l\'attaque, 1 PE pour le désengagement');
  assert.deepEqual(getHero(s, 'B:Chef').engagedWith, []);
  s = applyAction(s, { type: 'MOVE', x: 6, y: 1 });
});

test('distance : portée, ligne de vue, mise à mort = 3 XP', () => {
  let s = battle({ 'A:Tireur': [5, 3], 'B:Chef': [5, 7], 'B:Brute': [3, 7] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  assert.ok(!rangedTargets(s).some((t) => t.id === 'B:Chef'), 'obstacle en (5,5) bloque la vue');
  assert.ok(rangedTargets(s).some((t) => t.id === 'B:Brute'));
  getHero(s, 'B:Brute').pv = 1;
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Brute' }, dice(6, 1, 1));
  const brute = getHero(s, 'B:Brute');
  assert.equal(brute.alive, false);
  assert.equal(getHero(s, 'A:Tireur').xp, 1 + 3);
  assert.equal(s.orbs.A, 1);
});

test('soin : une fois par équipe et par tour, plafonné aux PV max', () => {
  let s = battle({ 'A:Soin': [0, 2], 'A:Cap': [0, 4] });
  getHero(s, 'A:Cap').pv = 5;
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Soin' });
  // Lanceur 3D (5+) : 6 critique (+2 PV), 5 soin (+1 PV, sans jet du soigné), 2 raté.
  s = applyAction(s, { type: 'HEAL', targetId: 'A:Cap' }, dice(6, 5, 2));
  assert.equal(getHero(s, 'A:Cap').pv, 8);
  assert.equal(s.healUsed.A, true);
  assert.equal(heroOptions(s).heal, false);
  const r = resolveHeal({ dice: 2, threshold: 5, rng: dice(6, 6) });
  assert.equal(r.amount, 4, 'chaque 6 rend 2 PV');
  assert.equal(resolveHeal({ dice: 3, threshold: 5, rng: dice(5, 5, 1) }).amount, 2, 'chaque 5 rend 1 PV d\'office');
});

test('activations alternées, PE max par héros, fin de TDJ et conditions', () => {
  let s = battle();
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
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
  // Le tour ne reprend que lorsque les deux camps ont validé ; un camp prêt ne retire plus de malus.
  s = applyAction(s, { type: 'READY_TDJ', team: 'A' });
  assert.equal(s.phase, 'CLEANUP', 'A est prêt, B peut encore retirer ses malus');
  assert.throws(() => applyAction(s, { type: 'READY_TDJ', team: 'A' }), /déjà validé/);
  assert.throws(() => applyAction(s, { type: 'CLEANSE', heroId: 'A:Cap', condition: 'Immobilisation' }), /déjà validé/);
  s = applyAction(s, { type: 'READY_TDJ', team: 'B' });
  assert.equal(s.tdj, 2);
  assert.equal(getHero(s, 'B:Chef').pv, 9, 'poison -1 PV');
  assert.deepEqual(getHero(s, 'A:Cap').conditions, [], 'immobilisation 1 TDJ');
  assert.deepEqual(s.pe, { A: TEAM_PE, B: TEAM_PE });
});

test('suppression d\'un malus pour 1 PE en fin de tour', () => {
  let s = battle();
  addCondition(s, getHero(s, 'A:Cap'), 'Saignement');
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) {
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

test('sanctuaire des augures : un tas d\'os barre le passage, pas la ligne de vue ; un mât à l\'aigle barre les deux', () => {
  // Zones de départ élargies à tout le plateau, pour poser les héros où le test le veut.
  const aire0 = arenaById('scribs'), blocked = new Set(aire0.obstacles.map((o) => key(o.x, o.y)));
  const everywhere = [];
  for (let x = 0; x < 17; x++) for (let y = 0; y < 17; y++) if (!blocked.has(key(x, y))) everywhere.push({ x, y });
  const aire = { ...aire0, startZones: { A: everywhere, B: everywhere } };
  const battle = (pos, m) => battleOn(pos, m, (id, i) => ({ x: id.startsWith('A') ? 6 : 10, y: 1 + i }));
  const bones = aire.obstacles.filter((o) => o.kind === 'ossements').map((o) => `${o.x},${o.y}`).sort();
  assert.deepEqual(bones, ['13,9', '3,7', '7,3', '9,13'], 'les tas d\'os');
  // Tas d'os en (7,3), entre le tireur et sa cible.
  let s = battle({ 'A:Tireur': [6, 3], 'B:Brute': [8, 3] }, aire);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  assert.ok(rangedTargets(s).some((t) => t.id === 'B:Brute'), 'il tire par-dessus le tas d\'os');
  assert.ok(!moveOptions(s).has(key(7, 3)), 'mais ne marche pas dessus');
  // Mât à l'aigle en (8,4), entre le tireur et sa cible.
  s = battle({ 'A:Tireur': [7, 4], 'B:Brute': [9, 4] }, aire);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  assert.ok(!rangedTargets(s).some((t) => t.id === 'B:Brute'), 'le mât coupe la vue');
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
  let s = battle({ 'A:Tireur': [5, 3] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  const ranged = actionRangeCells(s, 'ranged');
  assert.ok(!ranged.some((c) => c.x === 5 && c.y === 5), 'obstacle exclu');
  assert.equal(ranged.find((c) => c.x === 5 && c.y === 7).los, false, 'derrière l\'obstacle');
  assert.equal(ranged.find((c) => c.x === 5 && c.y === 4).los, true);
  assert.equal(actionRangeCells(s, 'melee').length, 8, 'allonge 1 : les 8 cases voisines, diagonales comprises');
});

test('statistiques par tour : dégâts, K.O., soins, PE, cumul de la partie', () => {
  let s = battle({ 'A:Tireur': [5, 3], 'B:Brute': [3, 7], 'A:Soin': [0, 2], 'A:Cap': [0, 4] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  getHero(s, 'B:Brute').pv = 1;
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Brute' }, dice(6, 1, 1));
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Chef' });
  s = applyAction(s, { type: 'START_RUN' }, dice(1));
  s = applyAction(s, { type: 'END_ACTIVATION' });
  getHero(s, 'A:Cap').pv = 5;
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Soin' });
  s = applyAction(s, { type: 'HEAL', targetId: 'A:Cap' }, dice(6, 5, 2));

  const r1 = roundSummary(s, 1);
  const of = (id) => r1.heroes.find((x) => x.hero.id === id).stats;
  assert.equal(of('A:Tireur').dealt, 1, 'les PV réellement retirés (1 restant)');
  assert.equal(of('A:Tireur').kills, 1);
  assert.equal(of('A:Tireur').xp, 4);
  assert.equal(of('B:Brute').taken, 1);
  assert.equal(of('B:Brute').ko, 1);
  assert.equal(of('B:Chef').pe, 1, 'course');
  assert.equal(of('A:Soin').healed, 3);
  assert.equal(r1.teams.A.dealt, 1);
  assert.equal(r1.teams.B.pe, 1);
  assert.equal(r1.heroes.length, 6, 'tous les héros, même inactifs');
  assert.deepEqual(roundSummary(s, 2).teams.A.dealt, 0, 'tour pas encore joué');
  assert.equal(roundSummary(s).teams.A.healed, 3, 'cumul de la partie');

  // Journal détaillé : l'attaque garde son jet, le soin et la course leurs dés.
  const shot = s.log.find((e) => e.data?.action === 'ranged');
  assert.equal(shot.data.heroId, 'A:Tireur');
  assert.deepEqual(shot.data.roll.atkDice.length, 3);
  assert.equal(s.log.find((e) => e.data?.action === 'run').data.die, 1);
  assert.equal(s.log.find((e) => e.data?.action === 'heal').data.heal.healed, 3);
});

test('allonge plafonnée à 2, bonus compris', () => {
  let s = battle({ 'A:Tireur': [4, 8], 'B:Brute': [7, 8] });
  const h = getHero(s, 'A:Tireur');
  h.stats.CAC = 2;
  h.mods.push({ stat: 'CAC', v: 3 });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  assert.deepEqual(meleeTargets(s), [], 'à 3 cases, hors d\'allonge malgré +3');
});

test('aveuglé au CàC : allonge de 1, et 1D6 avant de frapper (4+ pour attaquer)', () => {
  let s = battle({ 'A:Cap': [5, 0], 'B:Chef': [7, 0] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  const cap = getHero(s, 'A:Cap');
  cap.stats.CAC = 2;
  assert.deepEqual(meleeTargets(s).map((t) => t.id), ['B:Chef'], 'allonge 2 : la cible à 2 cases est à portée');
  cap.conditions.push({ nom: 'Aveuglement', turns: 1 });
  assert.equal(effStat(cap, 'CAC'), 1);
  assert.deepEqual(meleeTargets(s), [], 'aveuglé : plus qu\'au contact');
  Object.assign(getHero(s, 'B:Chef'), { x: 6, y: 0 });
  assert.equal(attackPreview(s, 'B:Chef', 'melee').blindNeed, 4);
  const pe = s.pe.A;

  // 3 : raté. L'attaque est perdue pour cette activation, sans PE dépensé ni dé d'attaque lancé.
  const miss = applyAction(s, { type: 'MELEE', targetId: 'B:Chef' }, dice(3, 6, 6));
  assert.deepEqual([miss.lastEvent.type, miss.lastEvent.die], ['blind', 3]);
  assert.equal(miss.pe.A, pe);
  assert.deepEqual([getHero(miss, 'B:Chef').arm, getHero(miss, 'B:Chef').pv], [3, 10]);
  assert.deepEqual(getHero(miss, 'B:Chef').engagedWith, []);
  assert.equal(heroOptions(miss).melee, false);
  assert.throws(() => applyAction(miss, { type: 'MELEE', targetId: 'B:Chef' }, dice(6)), /déjà attaqué/);

  // 4 : il attaque normalement (2 dés d'ATT : deux critiques).
  const hit = applyAction(s, { type: 'MELEE', targetId: 'B:Chef' }, dice(4, 6, 6));
  assert.deepEqual([hit.lastEvent.type, hit.lastEvent.blind.die, hit.lastEvent.atkDice], ['attack', 4, [6, 6]]);
  assert.equal(hit.pe.A, pe - 1);
  assert.equal(getHero(hit, 'B:Chef').arm, 1);

  // Sans PE pour l'attaque, pas de jet du tout.
  s.pe.A = 0;
  assert.throws(() => applyAction(s, { type: 'MELEE', targetId: 'B:Chef' }, dice(6)), /PE/);
});

test('attaque de base : 1 PE au CàC comme au tir, impossible sans PE', () => {
  let s = battle({ 'A:Tireur': [5, 3], 'B:Brute': [3, 7], 'A:Cap': [6, 0], 'B:Chef': [7, 0] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  const pe = s.pe.A;
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Brute' }, dice(1));
  assert.equal(s.pe.A, pe - 1, 'le tir coûte 1 PE');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  const next = s.heroes.find((h) => h.team === s.currentPlayer && !h.activated);
  s = applyAction(s, { type: 'ACTIVATE', heroId: next.id });
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  s.pe.A = 0;
  assert.equal(heroOptions(s).melee, false);
  assert.throws(() => applyAction(s, { type: 'MELEE', targetId: 'B:Chef' }), /PE/);
});

test('fin de partie : MVP du camp vainqueur et distinctions', () => {
  let s = battle({ 'A:Tireur': [5, 3], 'B:Brute': [3, 7], 'A:Soin': [0, 2], 'A:Cap': [0, 4] });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  getHero(s, 'B:Brute').pv = 1;
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Brute' }, dice(6, 1, 1));
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Chef' });
  s = applyAction(s, { type: 'END_ACTIVATION' });
  getHero(s, 'A:Cap').pv = 5;
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Soin' });
  s = applyAction(s, { type: 'HEAL', targetId: 'A:Cap' }, dice(6, 5, 2));

  // Tireur : 1 dégât + 1 K.O. (3 points) = 4 ; Soin : 3 PV soignés = 3.
  const won = gameAwards({ ...s, winner: 'A' });
  assert.equal(won.mvp.hero.id, 'A:Tireur');
  assert.equal(won.mvp.score, 4);
  const award = (k) => won.awards.find((a) => a.key === k);
  assert.equal(award('kills').hero.id, 'A:Tireur');
  assert.equal(award('healed').hero.id, 'A:Soin');
  assert.equal(award('taken').hero.id, 'B:Brute');
  assert.equal(award('skills'), undefined, 'aucune compétence lancée : pas de Stratège');
  // Le MVP vient du camp vainqueur : B n'a rien fait, pas de MVP.
  assert.equal(gameAwards({ ...s, winner: 'B' }).mvp, null);
});

// --- Cases à orbes ---------------------------------------------------------------------------------------------

/** La carte de test, avec quatre cases à orbes aux coins. */
const orbMap = { ...map, orbCells: [{ x: 0, y: 11 }, { x: 11, y: 11 }, { x: 6, y: 0 }, { x: 6, y: 11 }] };

/** Partie prête au combat sur `orbMap`, avec une graine donnée. */
function orbBattle(seed) {
  let s = createGame({ teamA, teamB, map: orbMap, seed });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer'].forEach((id, i) => {
    s = applyAction(s, { type: 'PLACE', heroId: id, x: id.startsWith('A') ? 0 : 11, y: Math.floor(i / 2) });
  });
  return s;
}

test('cases à orbes : au début du tour de jeu, chaque case à orbes a une chance sur trois de recevoir une orbe', () => {
  const hits = { '0,11': 0, '11,11': 0, '6,0': 0, '6,11': 0 };
  const games = 600;
  for (let seed = 1; seed <= games; seed++) {
    const s = orbBattle(seed);
    assert.equal(s.tdj, 1);
    assert.equal(new Set(s.groundOrbs.map((o) => key(o.x, o.y))).size, s.groundOrbs.length, 'deux fois la même case');
    for (const o of s.groundOrbs) {
      assert.ok(key(o.x, o.y) in hits, 'hors des cases à orbes');
      assert.equal(o.n, ORB_SPAWN.amount);
      hits[key(o.x, o.y)] += 1;
    }
    // Un évènement et une ligne de journal seulement quand quelque chose apparaît.
    assert.equal(s.events.some((e) => e.type === 'orbSpawn'), s.groundOrbs.length > 0);
    // Même graine, même tirage : il ne dépend pas des dés.
    if (seed <= 20) assert.deepEqual(orbBattle(seed).groundOrbs, s.groundOrbs);
  }
  // Chaque case sort environ une fois sur trois (600 parties : entre 26 % et 41 %).
  assert.equal(ORB_SPAWN.chance, 1 / 3);
  for (const [cell, n] of Object.entries(hits)) assert.ok(n / games > 0.26 && n / games < 0.41, `${cell} : ${n} sur ${games}`);
  // Sans case à orbes sur la carte, rien n'apparaît.
  assert.deepEqual(battle().groundOrbs, []);
});

test('cases à orbes : le héros actif ramasse les orbes de sa case ou d\'une case voisine, pour 1 PE', () => {
  let s = orbBattle(7);
  s.groundOrbs = [{ x: 2, y: 0, n: 2 }, { x: 1, y: 2, n: 1 }];
  // Personne n'est activé : rien à ramasser.
  assert.deepEqual(pickupOptions(s), []);
  assert.throws(() => applyAction(s, { type: 'PICKUP', x: 2, y: 0 }), /Aucun héros activé/);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  // Cap est en (0,0) : à deux cases de l'orbe (2,0) comme de l'orbe (1,2), trop loin.
  assert.deepEqual(pickupOptions(s), []);
  assert.throws(() => applyAction(s, { type: 'PICKUP', x: 2, y: 0 }), /trop loin/);
  assert.throws(() => applyAction(s, { type: 'PICKUP', x: 5, y: 9 }), /Rien à ramasser/);
  // Il s'avance d'une case : l'orbe est sur la case voisine, il la ramasse sans y aller.
  s = applyAction(s, { type: 'MOVE', x: 1, y: 0 });
  assert.deepEqual([s.orbs.A, s.groundOrbs.length], [0, 2], 'rien ne se ramasse tout seul');
  assert.deepEqual(pickupOptions(s), [{ kind: 'orbs', x: 2, y: 0, n: 2 }]);
  const pe = s.pe.A;
  s = applyAction(s, { type: 'PICKUP', x: 2, y: 0 });
  assert.deepEqual([s.orbs.A, s.orbs.B, s.groundOrbs.length, s.pe.A], [2, 0, 1, pe - PICKUP_COST]);
  assert.equal(PICKUP_COST, 1);
  assert.deepEqual(s.events.find((e) => e.type === 'orbPickup'), { type: 'orbPickup', heroId: 'A:Cap', x: 2, y: 0, amount: 2 });
  assert.equal(getHero(s, 'A:Cap').x, 1, 'le héros ne bouge pas');
  // La diagonale compte comme voisine : (1,2) touche par le coin la case (0,1), où se trouve Tireur.
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Chef' });
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  assert.deepEqual(pickupOptions(s), [{ kind: 'orbs', x: 1, y: 2, n: 1 }]);
  // À deux cases, même en diagonale, c'est trop loin.
  Object.assign(getHero(s, 'A:Tireur'), { x: 3, y: 4 });
  assert.deepEqual(pickupOptions(s), []);
  // Sur la case même, on ramasse aussi.
  Object.assign(getHero(s, 'A:Tireur'), { x: 1, y: 2 });
  // Sans PE, rien à ramasser : l'anneau ne s'affiche pas et l'action est refusée.
  const broke = structuredClone(s);
  broke.pe.A = 0;
  assert.deepEqual(pickupOptions(broke), []);
  assert.throws(() => applyAction(broke, { type: 'PICKUP', x: 1, y: 2 }), /PE/);
  // Une course n'empêche pas de ramasser (1 PE quand même), alors qu'elle interdit les autres actions payantes.
  const runner = structuredClone(s);
  getHero(runner, 'A:Tireur').ran = true;
  assert.deepEqual(pickupOptions(runner), [{ kind: 'orbs', x: 1, y: 2, n: 1 }]);
  const after = applyAction(runner, { type: 'PICKUP', x: 1, y: 2 });
  assert.deepEqual([after.orbs.A, after.pe.A], [3, runner.pe.A - PICKUP_COST]);
  s = applyAction(s, { type: 'PICKUP', x: 1, y: 2 });
  assert.deepEqual([s.orbs.A, s.groundOrbs.length], [3, 0]);
});

test('cases à orbes : les orbes non ramassées disparaissent au tour suivant, et aucune n\'apparaît sous un héros', () => {
  // Une graine dont le tour 2 fait sortir plusieurs cases, dont (6,11) que personne ne garde.
  const turn2 = (seed, guard) => {
    let s = orbBattle(seed);
    // Une orbe posée hors des cases à orbes : si elle est encore là au tour 2, c'est qu'elle n'a pas été retirée.
    s.groundOrbs = [{ x: 5, y: 8, n: 1 }];
    if (guard) {
      Object.assign(getHero(s, 'A:Cap'), { x: 0, y: 11 });
      Object.assign(getHero(s, 'A:Tireur'), { x: 6, y: 0 });
      Object.assign(getHero(s, 'B:Chef'), { x: 11, y: 11 });
    }
    for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) {
      s = applyAction(s, { type: 'ACTIVATE', heroId: id });
      s = applyAction(s, { type: 'END_ACTIVATION' });
    }
    if (s.phase === 'CLEANUP') s = applyAction(s, { type: 'END_TDJ' });
    assert.equal(s.tdj, 2);
    return s;
  };
  let checked = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const open = turn2(seed, false);
    assert.ok(!open.groundOrbs.some((o) => o.x === 5 && o.y === 8), 'l\'orbe du tour 1 est restée');
    if (open.groundOrbs.length < 2) continue;
    // Les mêmes cases sortent, moins celles où un héros se tient ; personne ne ramasse rien tout seul.
    const guarded = turn2(seed, true);
    const kept = open.groundOrbs.filter((o) => o.x === 6 && o.y === 11);
    assert.deepEqual(guarded.groundOrbs, kept);
    assert.deepEqual([guarded.orbs.A, guarded.orbs.B], [0, 0]);
    checked += 1;
  }
  assert.ok(checked > 10, `${checked} graines avec plusieurs cases`);
});

// --- Portails --------------------------------------------------------------------------------------------------

/** La carte de test, avec une paire de portails : A près du joueur 1, B dans le coin d'en face. */
const portalMap = { ...map, portals: [{ id: 'A', x: 3, y: 0, to: 'B' }, { id: 'B', x: 11, y: 11, to: 'A' }] };

test('portails : on ne s\'y arrête pas ; à côté, on le prend (1 PE) et on ressort à côté de l\'autre, immobilisé ; 1D6 sur 1-2, aussi aveuglé', () => {
  let s = battle({}, portalMap);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  // La case du portail ne se traverse pas et ne s'atteint pas.
  assert.equal(moveOptions(s).has('3,0'), false);
  assert.throws(() => applyAction(s, { type: 'MOVE', x: 3, y: 0 }), /hors de portée/);
  // Trop loin pour le prendre.
  assert.deepEqual(portalOptions(s), []);
  assert.throws(() => applyAction(s, { type: 'ENTER_PORTAL', x: 3, y: 0 }), /trop loin/);
  // Juste à côté (ici en diagonale) : il le prend, même après avoir marché.
  s = applyAction(s, { type: 'MOVE', x: 2, y: 1 });
  assert.deepEqual(portalOptions(s), [{ id: 'A', x: 3, y: 0, exit: { x: 10, y: 10 } }]);
  const before = s;
  // Dé 3 : stable, seulement immobilisé jusqu'à la fin du tour.
  s = applyAction(before, { type: 'ENTER_PORTAL', x: 3, y: 0 }, dice(3));
  const cap = getHero(s, 'A:Cap');
  assert.deepEqual([cap.x, cap.y], [10, 10], 'à côté du portail B, vers le centre');
  assert.equal(s.pe.A, TEAM_PE - 1, '-1 PE pour son équipe');
  assert.deepEqual(cap.conditions.map((c) => [c.nom, c.turns]), [['Immobilisation', 1]]);
  assert.deepEqual(cap.mods, [], 'plus de malus de DEF');
  assert.deepEqual(s.lastEvent.chances.map(({ passive, die, need, success }) => ({ passive, die, need, success })), [{ passive: 'portail', die: 3, need: 3, success: true }]);
  const moves = s.events.filter((e) => e.type === 'move');
  assert.deepEqual(moves.at(-1), { type: 'move', heroId: 'A:Cap', path: [{ x: 2, y: 1 }, { x: 10, y: 10 }], kind: 'teleport', portal: 'A' });
  // Dé 2 : désorienté, immobilisé et aveuglé jusqu'à la fin du tour.
  const lost = applyAction(before, { type: 'ENTER_PORTAL', x: 3, y: 0 }, dice(2));
  assert.deepEqual(getHero(lost, 'A:Cap').conditions.map((c) => [c.nom, c.turns]).sort(), [['Aveuglement', 1], ['Immobilisation', 1]]);
  // Résistances de rôle (4+) : un mage peut échapper à l'immobilisation, un tireur à l'aveuglement.
  const mage = before.heroes.map((x) => (x.id === 'A:Cap' ? { ...x, passives: [...(x.passives ?? []), 'roleMage', 'roleTireur'] } : x));
  const resisted = applyAction({ ...before, heroes: mage }, { type: 'ENTER_PORTAL', x: 3, y: 0 }, dice(2, 4, 4));
  assert.deepEqual(getHero(resisted, 'A:Cap').conditions, [], 'dé 2 (désorienté), puis 4 et 4 : il résiste aux deux');
  const failed = applyAction({ ...before, heroes: mage }, { type: 'ENTER_PORTAL', x: 3, y: 0 }, dice(2, 3, 5));
  assert.deepEqual(getHero(failed, 'A:Cap').conditions.map((c) => c.nom), ['Immobilisation'], '3 : immobilisé ; 5 : pas aveuglé');
  // Au tour suivant, tout est parti.
  const endTurn = (g) => {
    for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) {
      if (g.activeHeroId !== id) g = applyAction(g, { type: 'ACTIVATE', heroId: id });
      g = applyAction(g, { type: 'END_ACTIVATION' });
    }
    return g.phase === 'CLEANUP' ? applyAction(g, { type: 'END_TDJ' }) : g;
  };
  const next = endTurn(lost);
  assert.equal(next.tdj, 2);
  assert.deepEqual(getHero(next, 'A:Cap').conditions, []);
});

test('portails : sortie vers la case libre la plus proche du centre ; sans case libre ou engagé, on ne le prend pas', () => {
  let s = battle({ 'A:Cap': [2, 0], 'B:Chef': [10, 10] }, portalMap);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  assert.deepEqual(portalExit(s, getHero(s, 'A:Cap'), portalMap.portals[0]), { x: 10, y: 11 });
  // Les trois voisines du portail B prises : bloqué.
  Object.assign(getHero(s, 'B:Brute'), { x: 10, y: 11 });
  Object.assign(getHero(s, 'B:Archer'), { x: 11, y: 10 });
  assert.equal(portalExit(s, getHero(s, 'A:Cap'), portalMap.portals[0]), null);
  assert.deepEqual(portalOptions(s), []);
  assert.throws(() => applyAction(s, { type: 'ENTER_PORTAL', x: 3, y: 0 }), /bloqué/);
  // Engagé au corps à corps : il faut d'abord se désengager.
  Object.assign(getHero(s, 'B:Archer'), { x: 9, y: 0 });
  getHero(s, 'A:Cap').engagedWith = ['B:Chef'];
  assert.throws(() => applyAction(s, { type: 'ENTER_PORTAL', x: 3, y: 0 }), /engagé/);
});

test('portails : dans les deux sens', () => {
  let s = battle({ 'A:Cap': [10, 11] }, portalMap);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  s = applyAction(s, { type: 'ENTER_PORTAL', x: 11, y: 11 });
  const cap = getHero(s, 'A:Cap');
  assert.equal(Math.max(Math.abs(cap.x - 3), Math.abs(cap.y - 0)), 1, 'à côté du portail A');
});

// --- Capture de bannière ---------------------------------------------------------------------------------------

/** La carte de test, avec une base par équipe (et une paire de portails pour le porteur). */
const bannerMap = {
  ...map,
  bases: [{ x: 2, y: 6, team: 'A' }, { x: 9, y: 6, team: 'B' }],
  portals: [{ id: 'A', x: 6, y: 9, to: 'B' }, { id: 'B', x: 5, y: 2, to: 'A' }],
};
/** Fait passer la main : le héros `id` s'active et termine aussitôt. */
const pass = (s, id) => applyAction(applyAction(s, { type: 'ACTIVATE', heroId: id }), { type: 'END_ACTIVATION' });

test('bannière : une par équipe sur sa base ; on ramasse celle de l\'adversaire à une case, gratuitement sur sa base', () => {
  let s = battle({ 'A:Cap': [8, 7], 'A:Tireur': [3, 6] }, bannerMap);
  assert.deepEqual(s.banners, {
    A: { team: 'A', x: 2, y: 6, state: 'base', carrier: null, heldBy: null },
    B: { team: 'B', x: 9, y: 6, state: 'base', carrier: null, heldBy: null },
  });
  // Sans base sur la carte, pas de bannière.
  assert.deepEqual(battle().banners, {});
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  // Cap touche la base adverse par le coin : il peut prendre la bannière B, pas ailleurs.
  assert.deepEqual(pickupOptions(s), [{ kind: 'banner', x: 9, y: 6, team: 'B' }]);
  assert.throws(() => applyAction(s, { type: 'PICKUP', x: 2, y: 6 }), /Rien à ramasser/);
  s = applyAction(s, { type: 'PICKUP', x: 9, y: 6 });
  const cap = getHero(s, 'A:Cap');
  assert.deepEqual([cap.banner, s.pe.A, cap.x, cap.y], ['B', TEAM_PE, 8, 7], 'sur sa base : 0 PE');
  assert.deepEqual(s.banners.B, { team: 'B', x: 8, y: 7, state: 'carried', carrier: 'A:Cap', heldBy: null });
  assert.ok(s.events.some((e) => e.type === 'bannerPickup' && e.heroId === 'A:Cap' && e.team === 'B'));
  // Il en porte une : plus rien à ramasser de ce côté. Et sa propre bannière, sur sa base, ne se ramasse pas.
  assert.deepEqual(pickupOptions(s), []);
  s = pass(applyAction(s, { type: 'END_ACTIVATION' }), 'B:Chef');
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Tireur' });
  assert.deepEqual(pickupOptions(s), []);
});

test('bannière : le porteur ne fait que marcher (sans courir), 5 cases au plus, ne prend pas les portails et n\'est pas immobilisable', () => {
  let s = battle({ 'A:Cap': [8, 7] }, bannerMap);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  const fast = getHero(s, 'A:Cap');
  fast.mods.push({ stat: 'MOUV', v: 4, until: 'tdj' });
  assert.equal(moveBudget(s), 8);
  s = applyAction(s, { type: 'PICKUP', x: 9, y: 6 });
  assert.equal(moveBudget(s), BANNER_MAX_MOVE);
  assert.equal(BANNER_MAX_MOVE, 5);
  // Un héros plus lent garde sa vitesse.
  getHero(s, 'A:Cap').mods = [];
  assert.equal(moveBudget(s), 4);
  // Ni téléportation ni vol tant qu'il porte la bannière.
  assert.deepEqual([teleports({ passives: ['pasSpectral'] }), teleports({ passives: ['pasSpectral'], banner: 'B' })], [true, false]);
  assert.deepEqual([flies({ passives: ['ailesDuDemon'] }), flies({ passives: ['ailesDuDemon'], banner: 'B' })], [true, false]);
  // À côté d'un portail, il ne peut pas le prendre.
  Object.assign(getHero(s, 'A:Cap'), { x: 6, y: 7 });
  s = applyAction(s, { type: 'MOVE', x: 6, y: 8 });
  assert.deepEqual(portalOptions(s), []);
  assert.throws(() => applyAction(s, { type: 'ENTER_PORTAL', x: 6, y: 9 }), /bannière/);
  const cap = getHero(s, 'A:Cap');
  assert.deepEqual([cap.x, cap.y, cap.conditions.length, cap.banner], [6, 8, 0, 'B']);
  assert.deepEqual([s.banners.B.x, s.banners.B.y], [6, 8], 'la bannière suit son porteur');
  // Insensible à l'immobilisation ; pas de course.
  addCondition(s, cap, 'Immobilisation');
  assert.equal(cap.conditions.length, 0);
  let fresh = battle({ 'A:Cap': [8, 7] }, bannerMap);
  fresh = applyAction(applyAction(fresh, { type: 'ACTIVATE', heroId: 'A:Cap' }), { type: 'PICKUP', x: 9, y: 6 });
  assert.throws(() => applyAction(fresh, { type: 'START_RUN' }, dice(3)), /ne court pas/);
});

test('bannière : plantée (1 PE) depuis sa base ou une case voisine, elle est capturée une fois pour toutes et toute l\'équipe gagne un bonus', () => {
  let s = battle({ 'A:Cap': [8, 7], 'B:Chef': [3, 5] }, bannerMap);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  s = applyAction(s, { type: 'PICKUP', x: 9, y: 6 });
  Object.assign(getHero(s, 'A:Cap'), { x: 5, y: 7 });
  s = applyAction(s, { type: 'MOVE', x: 4, y: 7 });
  assert.equal(s.banners.B.state, 'carried', 'à deux cases de la base : pas encore');
  // Le tour suivant de Cap : un pas de plus, il touche sa base par le coin.
  s = applyAction(s, { type: 'END_ACTIVATION' });
  for (const id of ['B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  if (s.phase === 'CLEANUP') s = applyAction(s, { type: 'END_TDJ' });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  s = applyAction(s, { type: 'MOVE', x: 3, y: 7 });
  assert.equal(s.banners.B.state, 'carried', 'à côté de sa base : rien d\'automatique');
  assert.deepEqual(pickupOptions(s), [{ kind: 'plant', x: 2, y: 6, team: 'B' }]);
  const pe = s.pe.A, before = Object.fromEntries(s.heroes.filter((x) => x.team === 'A').map((x) => [x.id, x.stats.PV]));
  s = applyAction(s, { type: 'PICKUP', x: 2, y: 6 });
  assert.deepEqual(s.banners.B, { team: 'B', x: 2, y: 6, state: 'captured', carrier: null, heldBy: 'A' });
  assert.deepEqual([getHero(s, 'A:Cap').banner, s.pe.A, s.orbs.A], [null, pe - PLANT_COST, 0]);
  assert.deepEqual(s.events.find((e) => e.type === 'bannerCapture'), { type: 'bannerCapture', heroId: 'A:Cap', team: 'A', banner: 'B' });
  // Bonus jusqu'à la fin de la partie, selon ce que chaque héros sait faire ; +2 PV pour tous.
  for (const x of s.heroes.filter((y) => y.team === 'A')) {
    const m = (st) => x.mods.filter((k) => k.stat === st && k.until === 'partie').reduce((n, k) => n + k.v, 0);
    assert.equal(x.stats.PV, before[x.id] + BANNER_BONUS.PV, x.id);
    assert.equal(m('DEF'), 1, x.id);
    // La plus forte de ATT et TIR (l'ATT à égalité), une seule ; le bonus d'ATT ne passe pas au TIR.
    const att = x.stats.ATT ?? 0, tir = x.stats.TIR ?? 0;
    assert.deepEqual([m('ATT'), m('TIR')], tir > att ? [0, 1] : att > 0 ? [1, 0] : [0, 0], x.id);
    if (tir > 0 && att >= tir) assert.equal(effStat(x, 'TIR'), tir + x.mods.filter((k) => k.stat === 'TIR' || (k.stat === 'ATT' && !k.scope)).reduce((n, k) => n + k.v, 0), x.id);
    assert.equal(m('SORT'), typeof x.stats.SORT === 'number' && x.stats.SORT > 0 ? 1 : 0, x.id);
  }
  assert.ok(s.heroes.filter((y) => y.team === 'B').every((x) => !x.mods.some((k) => k.until === 'partie')));
  // Fin de la capture : la bannière de A disparaît, seule celle de B trône chez A. Plus rien à prendre pour Chef.
  assert.deepEqual(Object.keys(s.banners), ['B']);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Chef' });
  assert.deepEqual(pickupOptions(s), []);
  assert.throws(() => applyAction(s, { type: 'PICKUP', x: 2, y: 6 }), RuleError);
});

test('bannière : porteur hors de combat, elle tombe ; son camp la renvoie sur sa base, l\'adversaire peut la reprendre', () => {
  let s = battle({ 'A:Cap': [8, 7], 'B:Chef': [6, 6], 'A:Tireur': [5, 4] }, bannerMap);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  s = applyAction(s, { type: 'PICKUP', x: 9, y: 6 });
  Object.assign(getHero(s, 'A:Cap'), { x: 6, y: 5 });
  s = applyAction(s, { type: 'END_ACTIVATION' });
  // Cap tombe (coup porté à la main) : à l'action suivante, la bannière tombe sur la case libre voisine la plus loin
  // de sa base (2,6) : (7,4).
  Object.assign(getHero(s, 'A:Cap'), { pv: 0, alive: false });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Chef' });
  assert.deepEqual(s.banners.B, { team: 'B', x: 7, y: 4, state: 'ground', carrier: null, heldBy: null });
  Object.assign(getHero(s, 'B:Chef'), { x: 7, y: 5 });
  Object.assign(getHero(s, 'A:Tireur'), { x: 6, y: 4 });
  assert.equal(getHero(s, 'A:Cap').banner, null);
  assert.ok(s.events.some((e) => e.type === 'bannerDrop' && e.team === 'B'));
  // L'adversaire, à côté, pourrait la reprendre…
  const retake = pass(applyAction(s, { type: 'END_ACTIVATION' }), 'A:Tireur');
  assert.ok(retake);
  let other = applyAction(applyAction(s, { type: 'END_ACTIVATION' }), { type: 'ACTIVATE', heroId: 'A:Tireur' });
  assert.deepEqual(pickupOptions(other), [{ kind: 'banner', x: 7, y: 4, team: 'B' }]);
  other = applyAction(other, { type: 'PICKUP', x: 7, y: 4 });
  assert.deepEqual([other.banners.B.state, other.banners.B.carrier, getHero(other, 'A:Tireur').banner], ['carried', 'A:Tireur', 'B']);
  // … mais Chef, de son camp, est là : il la ramasse et elle retourne sur sa base.
  assert.deepEqual(pickupOptions(s), [{ kind: 'banner', x: 7, y: 4, team: 'B' }]);
  const pe = s.pe.B;
  s = applyAction(s, { type: 'PICKUP', x: 7, y: 4 });
  assert.deepEqual(s.banners.B, { team: 'B', x: 9, y: 6, state: 'base', carrier: null, heldBy: null });
  // Renvoyer la sienne : selon l'éloignement de sa base. (7,4) est à 2 cases de la base B (9,6) : 1 PE.
  assert.deepEqual([getHero(s, 'B:Chef').banner ?? null, s.pe.B], [null, pe - 1]);
});

test('bannière : sous la moitié de ses PV, le porteur la lâche et reste ébranlé jusqu\'à la fin du tour suivant', () => {
  let s = battle({ 'A:Cap': [8, 7], 'B:Chef': [3, 3] }, bannerMap);
  s = applyAction(applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' }), { type: 'PICKUP', x: 9, y: 6 });
  // À la moitié pile, il la garde (essai à part).
  let half = battle({ 'A:Cap': [8, 7] }, bannerMap);
  half = applyAction(applyAction(half, { type: 'ACTIVATE', heroId: 'A:Cap' }), { type: 'PICKUP', x: 9, y: 6 });
  getHero(half, 'A:Cap').pv = Math.ceil(getHero(half, 'A:Cap').stats.PV / 2);
  half = applyAction(half, { type: 'MOVE', x: 7, y: 7 });
  assert.equal(half.banners.B.state, 'carried', 'à la moitié pile, il la garde');
  // Un coup de plus (porté à la main) : à l'action suivante, il la lâche sur une case voisine.
  getHero(s, 'A:Cap').pv = Math.ceil(getHero(s, 'A:Cap').stats.PV / 2) - 1;
  s = applyAction(s, { type: 'MOVE', x: 7, y: 7 });
  const b = s.banners.B, c = getHero(s, 'A:Cap');
  assert.deepEqual([b.state, c.banner, c.shaken], ['ground', null, s.tdj + 1]);
  assert.equal(Math.max(Math.abs(b.x - 7), Math.abs(b.y - 7)), 1, 'sur une case voisine');
  assert.ok(s.events.some((e) => e.type === 'bannerDrop' && e.shaken));
  // Ébranlé : il ne peut pas la reprendre, même soigné, ni ce tour ni le suivant.
  getHero(s, 'A:Cap').pv = getHero(s, 'A:Cap').stats.PV;
  assert.ok(!pickupOptions(s).some((p) => p.kind === 'banner' && p.team === 'B'));
  assert.throws(() => applyAction(s, { type: 'PICKUP', x: b.x, y: b.y }), new RegExp(SHAKEN.toLowerCase()));
  s.tdj += 1;
  assert.ok(!pickupOptions(s).some((p) => p.team === 'B'), 'tour suivant : toujours ébranlé');
  s.tdj += 1;
  assert.deepEqual(pickupOptions(s).filter((p) => p.team === 'B'), [{ kind: 'banner', x: b.x, y: b.y, team: 'B' }]);
  // Au sol, la reprendre coûte 1 PE.
  const pe = s.pe.A;
  s = applyAction(s, { type: 'PICKUP', x: b.x, y: b.y });
  assert.deepEqual([s.banners.B.carrier, s.pe.A], ['A:Cap', pe - PICKUP_COST]);
  // Trop blessé : il ne peut pas la ramasser.
  let t = battle({ 'A:Cap': [8, 7] }, bannerMap);
  t = applyAction(t, { type: 'ACTIVATE', heroId: 'A:Cap' });
  getHero(t, 'A:Cap').pv = 1;
  assert.deepEqual(pickupOptions(t), []);
  assert.throws(() => applyAction(t, { type: 'PICKUP', x: 9, y: 6 }), /trop blessé/);
});

test('bannière : si l\'adversaire porte déjà notre bannière quand on marque, elle disparaît de son dos', () => {
  let s = battle({ 'A:Cap': [3, 7], 'B:Chef': [8, 7] }, bannerMap);
  Object.assign(s.banners.B, { state: 'carried', carrier: 'A:Cap', x: 3, y: 7 });
  getHero(s, 'A:Cap').banner = 'B';
  Object.assign(s.banners.A, { state: 'carried', carrier: 'B:Chef', x: 8, y: 7 });
  getHero(s, 'B:Chef').banner = 'A';
  s = applyAction(applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' }), { type: 'PICKUP', x: 2, y: 6 });
  assert.deepEqual([Object.keys(s.banners), getHero(s, 'B:Chef').banner], [['B'], null]);
});

test('bannière : renvoyer la sienne coûte de 1 à 4 PE selon son éloignement de sa base', () => {
  const s = battle({}, bannerMap);
  const at = (x, y) => returnCost(s, { team: 'A', x, y });
  // Base A en (2,6) : 2 cases ou moins 1 PE, 3-4 cases 2 PE, 5-8 cases 3 PE, 9 et plus 4 PE (diagonale = 1).
  assert.deepEqual([at(3, 6), at(4, 4), at(5, 6), at(6, 9), at(7, 6), at(10, 6), at(11, 6)], [1, 1, 2, 2, 3, 3, RETURN_COST]);
  assert.equal(RETURN_COST, 4);
});

test('bannière : le porteur ne la pose nulle part ailleurs que sur sa base (pas de relais en chemin)', () => {
  let s = battle({ 'A:Cap': [8, 7], 'A:Tireur': [6, 7] }, bannerMap);
  s = applyAction(applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' }), { type: 'PICKUP', x: 9, y: 6 });
  s = applyAction(s, { type: 'MOVE', x: 7, y: 7 });
  // Ni sur sa case, ni sur une case voisine, ni à côté d'un allié : seule sa base accepte la bannière.
  assert.deepEqual(pickupOptions(s), []);
  for (const [x, y] of [[7, 7], [6, 6], [7, 8]]) assert.throws(() => applyAction(s, { type: 'PICKUP', x, y }), RuleError);
  assert.equal(s.banners.B.carrier, 'A:Cap');
});

test('bannière : le porteur peut renvoyer sa propre bannière tombée, pas en prendre une seconde', () => {
  let s = battle({ 'A:Cap': [8, 7], 'B:Chef': [6, 6] }, bannerMap);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  s = applyAction(s, { type: 'PICKUP', x: 9, y: 6 });
  // La bannière A est tombée au sol juste à côté de lui.
  Object.assign(s.banners.A, { state: 'ground', x: 8, y: 8 });
  assert.deepEqual(pickupOptions(s), [{ kind: 'banner', x: 8, y: 8, team: 'A' }]);
  s = applyAction(s, { type: 'PICKUP', x: 8, y: 8 });
  assert.deepEqual([s.banners.A.state, s.banners.A.x, s.banners.A.y], ['base', 2, 6]);
  assert.deepEqual([getHero(s, 'A:Cap').banner, s.banners.B.carrier], ['B', 'A:Cap'], 'il garde la bannière adverse');
});

test('Ramassage sans PE : la case reste repérée pour dire « Plus assez de PE »', () => {
  let s = battle();
  s = applyAction(s, { type: 'ACTIVATE', heroId: s.heroes.find((h) => h.team === s.currentPlayer).id });
  const h = s.heroes.find((x) => x.id === s.activeHeroId);
  s.groundOrbs = [{ x: h.x + 1, y: h.y, n: 1 }];
  assert.equal(pickupNeedsPe(s, h.x + 1, h.y), false);
  s.pe[h.team] = 0;
  assert.deepEqual(pickupOptions(s), []);
  assert.equal(pickupNeedsPe(s, h.x + 1, h.y), true);
  assert.equal(pickupNeedsPe(s, h.x + 3, h.y), false);
});

test('bannière : debout sur sa base, elle bloque la case ; volée, la base se traverse', () => {
  let s = battle({ 'A:Cap': [8, 6] }, bannerMap);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  assert.ok(!moveOptions(s).has('9,6'), 'la base adverse, avec sa bannière, est infranchissable');
  assert.throws(() => applyAction(s, { type: 'MOVE', x: 9, y: 6 }), RuleError);
  // On la prend depuis une case voisine ; la base, vide, se traverse alors.
  assert.deepEqual(pickupOptions(s), [{ kind: 'banner', x: 9, y: 6, team: 'B' }]);
  s = applyAction(s, { type: 'PICKUP', x: 9, y: 6 });
  assert.ok(moveOptions(s).has('9,6'));
  s = applyAction(s, { type: 'MOVE', x: 9, y: 6 });
  assert.deepEqual([getHero(s, 'A:Cap').x, getHero(s, 'A:Cap').y, s.banners.B.x], [9, 6, 9]);
});

test('Terres de lave : passerelles fixes, centre fermé au tour 1 et ouvert les tours pairs ; pics qui blessent et projettent ; orbe au centre ; portes à 2 PE, une par héros et une fois par tour', () => {
  const lave = arenaById('drakko');
  let s = battle({}, lave, (id, i) => lave.startZones[id[0]][Math.floor(i / 2)]);
  const spikeAt = (x, y) => s.map.obstacles.some((o) => o.kind === 'pics' && o.gate && o.x === x && o.y === y);
  // Tour 1 : pics levés ; les passerelles sont là.
  assert.equal(s.tdj, 1);
  assert.ok(spikeAt(6, 6));
  assert.ok(s.map.bridges.some((c) => c.x === 8 && c.y === 2) && !s.map.obstacles.some((o) => o.x === 8 && o.y === 2));
  // Pas de bannières : une seule case à orbes, au centre, derrière les pics.
  assert.deepEqual([Object.keys(s.banners).length, s.map.orbCells], [0, [{ x: 8, y: 8 }]]);
  // Porte 1 (camp du joueur 1) → porte 2 (coin de gauche), sans désorientation, pour 2 PE.
  Object.assign(getHero(s, 'A:Cap'), { x: 3, y: 0 });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  s = applyAction(s, { type: 'ENTER_PORTAL', x: 4, y: 0 });
  const cap = getHero(s, 'A:Cap');
  assert.ok(Math.max(Math.abs(cap.x - 0), Math.abs(cap.y - 12)) === 1, `ressort à côté de la porte 2 : (${cap.x}, ${cap.y})`);
  assert.deepEqual([cap.conditions, s.pe.A], [[], TEAM_PE - 2]);
  assert.ok(s.events.some((e) => e.type === 'pe' && e.amount === -2));
  // Une seule porte par héros et par tour.
  Object.assign(cap, { x: 1, y: 12 });
  assert.throws(() => applyAction(s, { type: 'ENTER_PORTAL', x: 0, y: 12 }), /déjà pris une porte/);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  // La porte 1 a servi : fermée pour tout le monde jusqu'au tour suivant.
  assert.deepEqual(s.portalsUsed, ['A']);
  const other = s.heroes.find((x) => x.team === s.currentPlayer && !x.activated);
  Object.assign(other, { x: 4, y: 1 });
  s = applyAction(s, { type: 'ACTIVATE', heroId: other.id });
  assert.throws(() => applyAction(s, { type: 'ENTER_PORTAL', x: 4, y: 0 }), /déjà servi/);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  const nextTdj = (g) => {
    const t = g.tdj;
    while (g.tdj === t) {
      const h = g.heroes.find((x) => x.alive && !x.activated && x.team === g.currentPlayer);
      g = h ? pass(g, h.id) : applyAction(g, { type: 'END_CLEANUP' });
    }
    return g;
  };
  // Pics levés : ils coupent la vue ; un héros à l'intérieur du centre ne se vise pas de l'extérieur.
  const inside = { x: 8, y: 7 }, outside = { x: 5, y: 4 };
  assert.ok(!hasLineOfSight(outside, inside, sightBlockers(s)));
  // Tour 2 : les pics s'abaissent, les portes se rouvrent ; le centre est de nouveau en vue.
  s = nextTdj(s);
  assert.equal(s.tdj, 2);
  assert.deepEqual(s.portalsUsed, []);
  assert.ok(!spikeAt(6, 6));
  assert.ok(hasLineOfSight(outside, inside, sightBlockers(s)));
  // Deux héros restés sur des pics abaissés, l'un en haut de l'anneau, l'autre à gauche ; un troisième occupe
  // déjà la case d'arrivée du premier.
  const pvOf = (id) => getHero(s, id).pv;
  Object.assign(getHero(s, 'B:Brute'), { x: 8, y: 6 });
  Object.assign(getHero(s, 'A:Cap'), { x: 7, y: 10 });
  const third = s.heroes.find((x) => x.alive && x.id !== 'B:Brute' && x.id !== 'A:Cap');
  Object.assign(third, { x: 3, y: 3 });
  // Un quatrième sur le pic isolé de l'île du haut (1, 2), abaissé lui aussi.
  const fourth = s.heroes.find((x) => x.alive && !['B:Brute', 'A:Cap', third.id].includes(x.id));
  assert.ok(!spikeAt(1, 2));
  Object.assign(fourth, { x: 1, y: 2 });
  const pv0 = { brute: pvOf('B:Brute'), cap: pvOf('A:Cap'), fourth: pvOf(fourth.id) };
  // Tour 3 : les pics remontent ; chacun perd 2 PV et est projeté sur l'île de son groupe de pics.
  s = nextTdj(s);
  assert.equal(s.tdj, 3);
  assert.ok(spikeAt(6, 6));
  assert.deepEqual([pvOf('B:Brute'), pvOf('A:Cap')], [pv0.brute - 2, pv0.cap - 2]);
  const c = getHero(s, 'A:Cap');
  assert.deepEqual([c.x, c.y], [3, 13]); // pics de gauche → île de gauche
  const b = getHero(s, 'B:Brute'); // pics du haut → île du haut, à côté du héros qui occupe déjà (3, 3)
  assert.ok(Math.max(Math.abs(b.x - 3), Math.abs(b.y - 3)) === 1 && b.x <= 4 && b.y <= 4, `projeté en (${b.x}, ${b.y})`);
  // Le pic isolé remonte aussi : -2 PV, repoussé sur une case libre voisine.
  const f4 = getHero(s, fourth.id);
  assert.ok(spikeAt(1, 2));
  assert.equal(f4.pv, pv0.fourth - 2);
  assert.ok(Math.max(Math.abs(f4.x - 1), Math.abs(f4.y - 2)) === 1, `pic isolé : (${f4.x}, ${f4.y})`);
});

test('Atelier à vapeur : un étage par tour (0, 1, 2, 3, 2, 1, 0), l\'arène grandit en montant ; saut du palier qui s\'en va ; grilles qui soufflent à l\'étage 0', () => {
  const atelier = DRAFT_ARENAS.gnome;
  let s = battle({}, atelier, (id, i) => atelier.startZones[id[0]][Math.floor(i / 2)]);
  const nextTdj = (g) => {
    const t = g.tdj;
    while (g.tdj === t) {
      const h = g.heroes.find((x) => x.alive && !x.activated && x.team === g.currentPlayer);
      g = h ? pass(g, h.id) : applyAction(g, { type: 'END_CLEANUP' });
    }
    return g;
  };
  const voidAt = (x, y) => s.map.obstacles.some((o) => o.lift && o.x === x && o.y === y);
  // Étage 0 : la plate-forme seule (11 × 11).
  assert.deepEqual([s.tdj, s.map.lift.floor], [1, 0]);
  assert.ok(voidAt(1, 8) && voidAt(8, 1) && voidAt(1, 1) && !voidAt(3, 3));
  assert.ok(!s.map.obstacles.some((o) => o.kind === 'caisse' && o.x === 1 && o.y === 5), 'les caisses des ailes ne sont pas là');
  // Grille à vapeur (6, 5) à l'étage 0 : -1 PV en fin de tour de jeu.
  const cap = getHero(s, 'A:Cap');
  Object.assign(cap, { x: 6, y: 5 });
  const pv = cap.pv;
  s = nextTdj(s);
  assert.equal(getHero(s, 'A:Cap').pv, pv - 1);
  // Étage 1 : les ailes x < 3 et x > 13, avec leurs caisses.
  assert.deepEqual([s.tdj, s.map.lift.floor], [2, 1]);
  assert.ok(!voidAt(1, 8) && voidAt(8, 1) && s.map.obstacles.some((o) => o.kind === 'caisse' && o.x === 1 && o.y === 5));
  s = nextTdj(s);
  assert.equal(s.map.lift.floor, 2);
  assert.ok(!voidAt(8, 1) && voidAt(1, 1));
  s = nextTdj(s);
  assert.equal(s.map.lift.floor, 3);
  assert.ok(!s.map.obstacles.some((o) => o.lift));
  // Un héros dans le coin (1, 1) quand on redescend à l'étage 2 : il saute sur la case libre la plus proche, -1 PV.
  Object.assign(getHero(s, 'A:Cap'), { x: 1, y: 1 });
  const before = getHero(s, 'A:Cap').pv;
  s = nextTdj(s);
  const h = getHero(s, 'A:Cap');
  assert.equal(s.map.lift.floor, 2);
  assert.ok(!voidAt(h.x, h.y) && Math.max(Math.abs(h.x - 1), Math.abs(h.y - 1)) <= 2, `atterrit en (${h.x}, ${h.y})`);
  assert.equal(h.pv, before - 1);
  s = nextTdj(s);
  s = nextTdj(s);
  assert.deepEqual([s.tdj, s.map.lift.floor], [7, 0]);
});

test('score : barème, bonus de dégâts au camp qui en a infligé le plus, fin aux points après le dernier tour', () => {
  let s = battle();
  Object.assign(s.score, {
    A: { plant: 1, ko: 2, returned: 0, picked: 3, damage: 20 },
    B: { plant: 0, ko: 3, returned: 1, picked: 0, damage: 20 },
  });
  s.orbs = { A: 1, B: 2 };
  let b = scoreBoard(s);
  // A : 6 + 6 + 0 + 3 + 1 = 16 ; B : 0 + 9 + 2 + 0 + 2 = 13 ; dégâts à égalité : personne n'a le bonus.
  assert.equal(b.A.total, 16);
  assert.equal(b.B.total, 13);
  s.score.B.damage = 21;
  b = scoreBoard(s);
  assert.equal(b.B.total, 13 + SCORE.damage);
  assert.equal(b.A.lines.find((l) => l.key === 'damage').pts, 0);
  // Fin du tour 14 : on compte, A gagne 16 à 15.
  s.tdj = LAST_TDJ;
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.equal(s.phase, 'END');
  assert.equal(s.endReason, 'points');
  assert.equal(s.winner, 'A');
});

test('score : un K.O. compte pour l\'adversaire (même sans auteur), les dégâts infligés (PV + armure) aussi', () => {
  let s = battle({ 'A:Cap': [5, 5], 'B:Brute': [6, 5] });
  const brute = getHero(s, 'B:Brute');
  brute.arm = 2;
  damageHero(s, brute, 3, 1, getHero(s, 'A:Cap'));
  assert.equal(s.score.A.damage, 4);
  damageHero(s, brute, 99, 0, null);
  assert.equal(s.score.A.ko, 1);
  assert.equal(s.score.B.ko, 0);
});

test('savane du grand acacia : dès le tour 2, la grande migration piétine une bande de 4 rangées tirée au hasard', () => {
  const z = DRAFT_ARENAS.zamba;
  let s = battle({}, z, (id, i) => z.startZones[id[0]][Math.floor(i / 2)]);
  assert.ok(!s.herdPending, 'pas de troupeau au tour 1');
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.equal(s.tdj, 2);
  assert.ok(s.herdPending);
  Object.assign(getHero(s, 'A:Cap'), { x: 5, y: 2 });
  Object.assign(getHero(s, 'B:Chef'), { x: 12, y: 3 });
  Object.assign(getHero(s, 'A:Tireur'), { x: 5, y: 4 });
  const pv = getHero(s, 'A:Cap').pv, mouv = effStat(getHero(s, 'A:Cap'), 'MOUV'), chef = getHero(s, 'B:Chef').pv, tireur = getHero(s, 'A:Tireur').pv;
  // dice(1) : la bande commence à la première rangée (rangées 0 à 3).
  s = applyAction(s, { type: 'HERD_RUN' }, dice(1));
  const cap = getHero(s, 'A:Cap');
  assert.equal(cap.pv, pv - HERD_DAMAGE);
  assert.equal(effStat(cap, 'MOUV'), Math.max(0, mouv - HERD_MOUV));
  assert.equal(getHero(s, 'B:Chef').pv, chef - HERD_DAMAGE, 'les deux camps sont piétinés');
  assert.equal(getHero(s, 'A:Tireur').pv, tireur, 'hors de la bande : rien');
  const ev = s.events.find((e) => e.type === 'herd');
  assert.equal(ev.y0, 0);
  assert.equal(ev.rows, HERD_WIDTH);
  assert.ok(ev.hits.includes('A:Cap') && ev.cells.every((c) => c.y < HERD_WIDTH));
  assert.ok(!ev.cells.some((c) => c.x === 6 && c.y === 2), 'les décors sont contournés');
  assert.throws(() => applyAction(s, { type: 'HERD_RUN' }), /déjà passé/);
  // La dernière bande possible touche la dernière rangée, jamais au-delà.
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.equal(effStat(getHero(s, 'A:Cap'), 'MOUV'), mouv, 'le mouvement revient au tour suivant');
  s = applyAction(s, { type: 'HERD_RUN' }, () => 0.9999);
  assert.equal(s.events.find((e) => e.type === 'herd').y0, z.height - HERD_WIDTH);
});

test('arène du bison : dès le tour 2, la charge attend la fin de l\'annonce ; −2 PV et mouvement ÷ 2 sur la bande', () => {
  const k = arenaById('kawap');
  let s = battle({}, k, (id, i) => k.startZones[id[0]][Math.floor(i / 2)]);
  assert.ok(!s.bisonPending, 'pas de charge au tour 1');
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.equal(s.tdj, 2);
  assert.ok(s.bisonPending);
  Object.assign(getHero(s, 'A:Cap'), { x: 9, y: 4 });
  Object.assign(getHero(s, 'B:Chef'), { x: 3, y: 4 });
  const pv = getHero(s, 'A:Cap').pv, mouv = effStat(getHero(s, 'A:Cap'), 'MOUV'), chef = getHero(s, 'B:Chef').pv;
  // dice(1) : la première porte, le nord ; la charge descend les colonnes 8 et 9.
  s = applyAction(s, { type: 'BISON_CHARGE' }, dice(1));
  const cap = getHero(s, 'A:Cap');
  assert.equal(cap.pv, pv - BISON_DAMAGE);
  assert.equal(effStat(cap, 'MOUV'), Math.ceil(mouv / 2));
  assert.equal(getHero(s, 'B:Chef').pv, chef, 'hors de la bande : rien');
  assert.ok(s.events.some((e) => e.type === 'bison' && e.gate === 'N' && e.hits.includes('A:Cap')));
  assert.throws(() => applyAction(s, { type: 'BISON_CHARGE' }), /déjà chargé/);
  // Le mouvement revient au tour suivant.
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.equal(effStat(getHero(s, 'A:Cap'), 'MOUV'), mouv);
});

test('sanctuaire des augures : un pylône pousse l\'augure d\'un cran (gratuit, une fois par tour), jusqu\'à ±3', () => {
  const m = arenaById('scribs');
  let s = battle({ 'A:Cap': [5, 4] }, m, (id, i) => m.startZones[id[0]][i]);
  assert.deepEqual([s.augure.pos, s.augure.used, s.augure.usedBy], [0, [], {}]);
  assert.equal(s.augure.omens.length, 2);
  assert.notEqual(s.augure.omens[0], s.augure.omens[1], 'jamais deux fois le même présage de suite');
  assert.ok(s.augure.omens.every((id) => OMENS[id]));
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' });
  // Au tour 1, l'augure dort : les pylônes ne répondent pas.
  assert.throws(() => applyAction(s, { type: 'PYLON', x: 4, y: 4, dir: 1 }), /tour 2/);
  s.augure.awake = true;
  const pe = s.pe.A;
  // La pierre levée (4,4) est juste à côté ; on peut pousser vers n'importe quel camp, même l'adversaire.
  s = applyAction(s, { type: 'PYLON', x: 4, y: 4, dir: 1 });
  assert.deepEqual([s.augure.pos, s.pe.A], [1, pe], 'gratuit');
  assert.deepEqual(s.augure.usedBy, { '4,4': 'A' }, 'la pierre garde la marque du camp qui l\'a activée');
  assert.ok(s.events.some((e) => e.type === 'augure' && e.from === 0 && e.to === 1));
  assert.throws(() => applyAction(s, { type: 'PYLON', x: 4, y: 4, dir: -1 }), /éteint/);
  assert.throws(() => applyAction(s, { type: 'PYLON', x: 12, y: 12, dir: -1 }), /trop loin/);
  // Les mâts à l'aigle s'activent aussi.
  assert.throws(() => applyAction(s, { type: 'PYLON', x: 8, y: 4, dir: -1 }), /trop loin : il faut être juste à côté du mât à l'aigle/);
  assert.throws(() => applyAction(s, { type: 'PYLON', x: 6, y: 4, dir: -1 }), /pas de pylône/);
  // Au bout de la voie, on ne pousse plus plus loin.
  s.augure.pos = 3; s.augure.used = [];
  assert.throws(() => applyAction(s, { type: 'PYLON', x: 4, y: 4, dir: 1 }), /bout de la voie/);
  s = applyAction(s, { type: 'PYLON', x: 4, y: 4, dir: -1 });
  assert.equal(s.augure.pos, 2);
});

test('sanctuaire des augures : dès le tour 2, le présage frappe le camp du côté de l\'augure, avec la force de son cran', () => {
  const m = arenaById('scribs');
  const order = ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer'];
  const next = (omen, pos) => {
    let s = battle({}, m, (id, i) => m.startZones[id[0]][i]);
    assert.ok(!s.augurePending, 'rien au tour 1');
    s.augure.pos = pos; s.augure.omens = [omen, 'ibis']; s.augure.awake = true;
    for (const h of s.heroes) h.pv = h.stats.PV - 3;
    for (const id of order) s = pass(s, id);
    assert.ok(s.augurePending);
    return applyAction(s, { type: 'AUGURE_OMEN' }, dice(1));
  };
  assert.deepEqual([augureSide(-2), augureSide(0), augureSide(3)], ['A', null, 'B']);
  // Serpent d'encre au cran −2 : le camp bleu perd 2 PV, le rouge rien.
  let s = next('serpent', -2);
  assert.ok(s.heroes.filter((h) => h.team === 'A').every((h) => h.pv === h.stats.PV - 5));
  assert.ok(s.heroes.filter((h) => h.team === 'B').every((h) => h.pv === h.stats.PV - 3));
  assert.ok(s.events.some((e) => e.type === 'omen' && e.omen === 'serpent' && e.team === 'A' && e.n === 2));
  // Le rouleau passe au présage suivant et en tire un nouveau ; l'augure revient au centre.
  assert.equal(s.augure.omens[0], 'ibis');
  assert.notEqual(s.augure.omens[1], 'ibis');
  assert.equal(s.augure.pos, 0);
  assert.throws(() => applyAction(s, { type: 'AUGURE_OMEN' }), /déjà frappé/);
  // Ibis blanc au cran +3 : le camp rouge soigne 3 PV.
  s = next('ibis', 3);
  assert.ok(s.heroes.filter((h) => h.team === 'B').every((h) => h.pv === h.stats.PV));
  // Aigle royal au cran +1 : +1 MOUV pour le tour, au rouge.
  s = next('aigle', 1);
  const chef = getHero(s, 'B:Chef');
  assert.equal(effStat(chef, 'MOUV'), chef.stats.MOUV + 1);
  // Vautours au cran −3 : le camp bleu perd 3 PE.
  s = next('vautours', -3);
  assert.deepEqual([s.pe.A, s.pe.B], [TEAM_PE - 3, TEAM_PE]);
  // Au centre : rien.
  s = next('serpent', 0);
  assert.ok(s.heroes.every((h) => h.pv === h.stats.PV - 3));
  // Une autre action avant la fin de l'annonce fait d'abord frapper le présage.
  let t = battle({}, m, (id, i) => m.startZones[id[0]][i]);
  t.augure.pos = -1; t.augure.omens = ['vautours', 'ibis']; t.augure.awake = true;
  for (const id of order) t = pass(t, id);
  t = applyAction(t, { type: 'ACTIVATE', heroId: 'A:Cap' });
  assert.ok(!t.augurePending);
  assert.equal(t.pe.A, TEAM_PE - 1);
});

test('sanctuaire des augures : l\'augure s\'éveille au début du tour 2 et annonce le présage du tour 3, sans frapper', () => {
  const m = arenaById('scribs');
  let s = battle({}, m, (id, i) => m.startZones[id[0]][i]);
  assert.equal(s.augure.awake, false);
  s.augure.pos = -2; s.augure.omens = ['serpent', 'ibis'];
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.equal(s.tdj, 2);
  assert.ok(s.augurePending);
  s = applyAction(s, { type: 'AUGURE_OMEN' }, dice(1));
  assert.equal(s.augure.awake, true);
  assert.ok(s.heroes.every((h) => h.pv === h.stats.PV), 'rien ne frappe au tour 2');
  assert.deepEqual(s.augure.omens, ['serpent', 'ibis'], 'le présage annoncé reste celui à disputer');
});

test('nécropole : dès le tour 2, une zone de chaque côté s\'éveille et immobilise pour le tour ceux qui s\'y tiennent', () => {
  const n = arenaById('necro');
  let s = battle({}, n, (id, i) => n.startZones[id[0]][Math.floor(i / 2)]);
  assert.ok(!s.handsPending, 'rien au tour 1');
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.equal(s.tdj, 2);
  assert.ok(s.handsPending);
  const [ax, ay] = [n.hands.A[4].x, n.hands.A[4].y], [bx, by] = [n.hands.B[4].x, n.hands.B[4].y];
  Object.assign(getHero(s, 'A:Cap'), { x: ax, y: ay });
  Object.assign(getHero(s, 'B:Chef'), { x: bx, y: by });
  // dice(1) : la première zone de chaque paire, A et C.
  s = applyAction(s, { type: 'HANDS_RISE' }, dice(1));
  assert.deepEqual(s.handsActive, ['A', 'C']);
  assert.ok(getHero(s, 'A:Cap').conditions.some((c) => c.nom === 'Immobilisation'));
  assert.ok(!getHero(s, 'B:Chef').conditions.length, 'zone B endormie : rien');
  assert.ok(s.events.some((e) => e.type === 'hands' && e.hits.includes('A:Cap') && e.zones.A && e.zones.C));
  assert.throws(() => applyAction(s, { type: 'HANDS_RISE' }), /déjà éveillés/);
  // Au tour suivant, l'immobilisation est passée et de nouvelles zones attendent.
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.ok(!getHero(s, 'A:Cap').conditions.some((c) => c.nom === 'Immobilisation'));
  assert.ok(s.handsPending && !s.handsActive);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' }, dice(4));
  assert.ok(!s.handsPending && s.handsActive, 'une action déclenche d\'abord les mains');
});

test('marécage : la vague en descendant (+1 PV à tous), le souffle en remontant (+1 MOUV), en sens inverse', () => {
  const m = { ...arenaById('nalga'), depths: true };
  let s = battle({}, m, (id, i) => m.startZones[id[0]][Math.floor(i / 2)]);
  assert.ok(!s.tidePending, 'rien au tour 1');
  const ids = ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer'];
  for (const id of ids) s = pass(s, id);
  assert.equal(s.tidePending, 'vague');
  getHero(s, 'A:Cap').pv -= 3;
  const pv = getHero(s, 'A:Cap').pv, full = getHero(s, 'B:Chef').pv;
  s = applyAction(s, { type: 'TIDE' }, dice(1));
  assert.equal(getHero(s, 'A:Cap').pv, pv + 1);
  assert.equal(getHero(s, 'B:Chef').pv, full, 'pas au-delà du maximum');
  const wave = s.events.find((e) => e.type === 'tide');
  assert.equal(wave.kind, 'vague');
  assert.throws(() => applyAction(s, { type: 'TIDE' }), /déjà passée/);
  for (const id of ids) s = pass(s, id);
  assert.equal(s.tidePending, 'souffle');
  const mouv = effStat(getHero(s, 'A:Cap'), 'MOUV');
  s = applyAction(s, { type: 'TIDE' }, dice(4));
  const breath = s.events.find((e) => e.type === 'tide');
  assert.equal(breath.kind, 'souffle');
  assert.equal(breath.from, wave.to, 'le souffle repart d\'où la vague a fini');
  assert.equal(effStat(getHero(s, 'A:Cap'), 'MOUV'), mouv + 1);
});

test('lac givré : dès le tour 2, la tempête des glaces frappe deux zones de 5 × 5 qui ne se chevauchent pas', () => {
  const m = arenaById('devian');
  // Les zones tirées ne se chevauchent jamais.
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 200; i++) {
    const [a, b] = stormZones(m, rand);
    assert.ok(Math.abs(a.x - b.x) >= STORM_SIZE || Math.abs(a.y - b.y) >= STORM_SIZE, 'zones chevauchées');
    for (const z of [a, b]) assert.ok(z.x >= 0 && z.y >= 0 && z.x + STORM_SIZE <= m.width && z.y + STORM_SIZE <= m.height);
  }
  let s = battle({}, m, (id, i) => m.startZones[id[0]][Math.floor(i / 2)]);
  assert.ok(!s.stormPending, 'rien au tour 1');
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.ok(s.stormPending);
  // dice(1) : la première zone au coin (0, 0) ; la seconde, faute de mieux, au coin opposé (13, 13).
  Object.assign(getHero(s, 'A:Cap'), { x: 2, y: 2 });
  Object.assign(getHero(s, 'B:Chef'), { x: 15, y: 15 });
  Object.assign(getHero(s, 'A:Tireur'), { x: 8, y: 1 });
  const pv = getHero(s, 'A:Cap').pv, mouv = effStat(getHero(s, 'A:Cap'), 'MOUV'), tireur = getHero(s, 'A:Tireur').pv;
  s = applyAction(s, { type: 'ICE_STORM' }, dice(1));
  assert.equal(getHero(s, 'A:Cap').pv, pv - 1);
  assert.equal(effStat(getHero(s, 'A:Cap'), 'MOUV'), mouv - 1);
  assert.ok(s.events.some((e) => e.type === 'storm' && e.hits.includes('A:Cap') && e.hits.includes('B:Chef')));
  assert.equal(getHero(s, 'A:Tireur').pv, tireur, 'hors des zones : rien');
  assert.throws(() => applyAction(s, { type: 'ICE_STORM' }), /déjà passée/);
});

test('arène du bison : une action jouée avant la fin de l\'annonce déclenche d\'abord la charge', () => {
  const k = arenaById('kawap');
  let s = battle({}, k, (id, i) => k.startZones[id[0]][Math.floor(i / 2)]);
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Cap' }, dice(4));
  assert.ok(!s.bisonPending);
  assert.ok(s.events.some((e) => e.type === 'bison'));
});

test('ruche d\'ambre : dès le tour 2, Coulée de miel (immobilise, −1 PE par héros pris) ou Éclosion (−2 PV et Poison dans l\'angle du cocon)', () => {
  const n = arenaById('hexapoda');
  let s = battle({}, n, (id, i) => n.startZones[id[0]][Math.floor(i / 2)]);
  assert.ok(!s.hivePending, 'rien au tour 1');
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) s = pass(s, id);
  assert.equal(s.tdj, 2);
  assert.ok(['miel', 'eclosion'].includes(s.hivePending));
  // Coulée de miel. dice(1) : la première nappe en (0,0), la seconde rejetée tant qu'elle la chevauche.
  let m = structuredClone(s); m.hivePending = 'miel';
  Object.assign(getHero(m, 'A:Cap'), { x: 2, y: 2 }); Object.assign(getHero(m, 'A:Tireur'), { x: 0, y: 2 }); Object.assign(getHero(m, 'B:Chef'), { x: 7, y: 7 });
  const peA = m.pe.A, peB = m.pe.B;
  let k = 0; const rolls = [0, 0, 0.99, 0.99];
  m = applyAction(m, { type: 'HIVE_WAKE' }, () => rolls[k++ % rolls.length]);
  assert.equal(m.honey.length, 2);
  assert.ok(m.honey.every((z) => z.length === 9));
  assert.ok(getHero(m, 'A:Cap').conditions.some((c) => c.nom === 'Immobilisation'));
  assert.equal(m.pe.A, peA - 2, '1 PE par héros pris');
  assert.equal(m.pe.B, peB, 'personne de pris en face');
  assert.ok(m.events.some((e) => e.type === 'hive' && e.kind === 'miel' && e.hits.length === 2));
  assert.throws(() => applyAction(m, { type: 'HIVE_WAKE' }), /déjà éveillée/);
  // Éclosion. dice(1) : le premier cocon, dans l'angle (0,0) ; son carré de 5 × 5 va de 0 à 4.
  let e = structuredClone(s); e.hivePending = 'eclosion';
  Object.assign(getHero(e, 'A:Cap'), { x: 4, y: 4 }); Object.assign(getHero(e, 'B:Chef'), { x: 5, y: 4 });
  const cap = getHero(e, 'A:Cap'), chef = getHero(e, 'B:Chef');
  const before = cap.pv + cap.arm, safe = chef.pv + chef.arm;
  e = applyAction(e, { type: 'HIVE_WAKE' }, dice(1));
  assert.equal(getHero(e, 'A:Cap').pv, cap.pv - 2);
  assert.ok(before > 0 && getHero(e, 'A:Cap').conditions.some((c) => c.nom === 'Poison'));
  assert.equal(getHero(e, 'B:Chef').pv + getHero(e, 'B:Chef').arm, safe, 'hors de l\'angle : rien');
  assert.ok(e.events.some((ev) => ev.type === 'hive' && ev.kind === 'eclosion' && ev.zones[0].length === 25));
  // Au tour suivant, le miel a séché et la ruche attend de nouveau.
  for (const id of ['A:Cap', 'B:Chef', 'A:Tireur', 'B:Brute', 'A:Soin', 'B:Archer']) { if (getHero(m, id).alive) m = pass(m, id); }
  assert.equal(m.tdj, 3);
  assert.ok(!m.honey && m.hivePending);
});
