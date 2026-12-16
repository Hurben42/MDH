import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DRAFT_ARENAS } from './maps.js';
import { createGame, applyAction, getHero, effStat, hasCondition, RuleError } from './game.js';
import { CRATE_TDJS, CRATE_KIND, ITEMS, cratesOf, giveItem } from './crates.js';
import { SKILL_DEFS } from './skillDefs.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const plain = (nom, stats = {}) => ({
  nom, faction: 'test', role: 'Guerrier', competences: [],
  stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 0, PE: 3, ...stats },
});
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const map = DRAFT_ARENAS.hangar;

function battle(rng = dice(1)) {
  const a = [plain('A1'), plain('A2'), plain('A3')], b = [plain('B1'), plain('B2'), plain('B3')];
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true }, rng);
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:A${i + 1}`, ...map.startZones.A[i * 4] }, rng);
    s = applyAction(s, { type: 'PLACE', heroId: `B:B${i + 1}`, ...map.startZones.B[i * 4] }, rng);
  }
  return s;
}
/** Fin du tour de jeu : toutes les activations, la fenêtre de fin de tour et les annonces d'arène. */
function nextTdj(s, rng = dice(1)) {
  const tdj = s.tdj;
  for (let i = 0; i < 40 && s.tdj === tdj && s.phase !== 'END'; i++) {
    if (s.stormPending) { s = applyAction(s, { type: 'ICE_STORM' }, rng); continue; }
    if (s.phase === 'CLEANUP') { s = applyAction(s, { type: 'END_TDJ' }, rng); continue; }
    if (s.activeHeroId) { s = applyAction(s, { type: 'END_ACTIVATION' }, rng); continue; }
    const h = s.heroes.find((x) => x.alive && !x.activated && x.team === s.currentPlayer);
    s = applyAction(s, { type: 'ACTIVATE', heroId: h.id }, rng);
  }
  // L'annonce d'arène du nouveau tour (la livraison) se ferme.
  if (s.stormPending) s = applyAction(s, { type: 'ICE_STORM' }, rng);
  return s;
}

test('Hangar à vapeur : 18 × 18, trois points de chute de trois trappes, symétriques', () => {
  assert.equal(map.width, 18);
  assert.deepEqual(map.dropZones.map((z) => z.length), [3, 3, 3]);
  assert.ok(map.dropZones[0].every((c) => c.x <= 5) && map.dropZones[2].every((c) => c.x >= 12));
  for (const c of [...map.dropZones[0], ...map.dropZones[2]]) {
    assert.ok(map.dropZones.flat().some((d) => d.x === 17 - c.x && d.y === 17 - c.y), `${c.x},${c.y}`);
  }
});

test('Chaîne de montage : trappes annoncées un tour avant, trois caisses aux tours 2, 5, 8 et 11, les vieilles reprises', () => {
  assert.deepEqual(CRATE_TDJS, [2, 5, 8, 11]);
  let s = battle();
  assert.equal(s.tdj, 1);
  assert.equal(s.crateTargets.tdj, 2);
  assert.equal(s.crateTargets.cells.length, 3);
  const planned = s.crateTargets.cells.map((c) => `${c.x},${c.y}`).sort();
  s = nextTdj(s);
  assert.equal(s.tdj, 2);
  assert.ok(!s.stormPending);
  assert.deepEqual(cratesOf(s).map((c) => `${c.x},${c.y}`).sort(), planned);
  s = nextTdj(s); s = nextTdj(s);
  assert.equal(s.crateTargets.tdj, 5);
  s = nextTdj(s);
  assert.equal(cratesOf(s).length, 3);
});

test('Chaîne de montage : une caisse qui tombe sur un héros le blesse et roule à côté', () => {
  let s = battle();
  const c = s.crateTargets.cells[0];
  const h = getHero(s, 'A:A1');
  Object.assign(h, { x: c.x, y: c.y });
  s = nextTdj(s);
  const a = getHero(s, 'A:A1');
  assert.equal(a.pv, 19);
  assert.ok(!cratesOf(s).some((o) => o.x === a.x && o.y === a.y));
  assert.equal(cratesOf(s).length, 3);
});

test('Ouvrir une caisse : 1 PE, au contact, un objet au hasard qui devient une compétence gratuite et unique', () => {
  let s = nextTdj(battle());
  const crate = cratesOf(s)[0];
  const h = getHero(s, `${s.currentPlayer}:${s.currentPlayer}1`);
  Object.assign(h, { x: crate.x + 1, y: crate.y });
  if (s.heroes.some((o) => o !== h && o.x === h.x && o.y === h.y)) h.y += 1;
  s = applyAction(s, { type: 'ACTIVATE', heroId: h.id });
  const pe = s.pe[h.team];
  s = applyAction(s, { type: 'OPEN_CRATE', x: crate.x, y: crate.y }, dice(4)); // 4e sixième : un objet du milieu
  const a = getHero(s, h.id);
  assert.equal(s.pe[h.team], pe - 1);
  assert.ok(a.item);
  assert.ok(!cratesOf(s).some((o) => o.x === crate.x && o.y === crate.y));
  const i = a.competences.findIndex((c) => c.objet);
  assert.equal(a.competences[i].objet, a.item);
  assert.throws(() => applyAction(s, { type: 'OPEN_CRATE', x: crate.x, y: crate.y }), RuleError);
});

test('Les douze objets ont leur définition et se jouent une fois, gratuitement', () => {
  for (const it of ITEMS) assert.ok(SKILL_DEFS[`Objet|${it.nom}`], it.nom);
  let s = nextTdj(battle());
  const h = getHero(s, `${s.currentPlayer}:${s.currentPlayer}1`);
  s = applyAction(s, { type: 'ACTIVATE', heroId: h.id });
  let a = getHero(s, h.id);
  giveItem(a, ITEMS.find((x) => x.id === 'blindage'));
  const pe = s.pe[a.team], arm = a.stats.ARM;
  s = applyAction(s, { type: 'USE_SKILL', index: a.competences.length - 1 });
  a = getHero(s, h.id);
  assert.equal(s.pe[a.team], pe);
  assert.equal(a.stats.ARM, arm + 2);
  assert.ok(!a.item);
  assert.ok(!a.competences.some((c) => c.objet));
  giveItem(a, ITEMS.find((x) => x.id === 'burette'));
  const mouv = effStat(a, 'MOUV');
  s = applyAction(s, { type: 'USE_SKILL', index: a.competences.length - 1 });
  assert.equal(effStat(getHero(s, h.id), 'MOUV'), mouv + 2);
});

test('Bombe à vapeur : 2 dégâts directs et Brûlure aux ennemis de la zone', () => {
  let s = nextTdj(battle());
  const h = getHero(s, `${s.currentPlayer}:${s.currentPlayer}1`);
  const foe = s.heroes.find((o) => o.team !== h.team);
  Object.assign(h, { x: 8, y: 9 }); Object.assign(foe, { x: 10, y: 9 });
  s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => !(o.x >= 9 && o.x <= 11 && o.y >= 8 && o.y <= 10)) };
  s = applyAction(s, { type: 'ACTIVATE', heroId: h.id });
  const a = getHero(s, h.id);
  giveItem(a, ITEMS.find((x) => x.id === 'bombe'));
  s = applyAction(s, { type: 'USE_SKILL', index: a.competences.length - 1, cell: { x: 10, y: 9 } });
  const f = getHero(s, foe.id);
  assert.equal(f.pv, 18);
  assert.ok(hasCondition(f, 'Brûlure'));
});
