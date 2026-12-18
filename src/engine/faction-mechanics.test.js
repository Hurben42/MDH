// Mécaniques d'armée (docs/mecaniques-factions.md) : Cycle des saisons (Elfes), la Forge (Nains), Harmonie
// élémentaire (Kawaps), l'Établi (Gnomes).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, effStat, disengageCost } from './game.js';
import { damage } from './core.js';
import { skillDef, skillPeCost } from './skills.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const byName = (n) => HEROS.find((h) => h.nom === n);
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom, stats = {}) => ({
  nom, faction: 'test', role: 'Mage', competences: [],
  stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 0, PE: 3, ...stats },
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
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  return s;
}
const act = (s, id) => applyAction(s, { type: 'ACTIVATE', heroId: id });
const end = (s) => applyAction(s, { type: 'END_ACTIVATION' });
const foes = () => [plain('E'), plain('F'), plain('G')];
const idx = (s, id, nom) => getHero(s, id).competences.findIndex((c) => c.nom === nom);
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

// --- Elfes -----------------------------------------------------------------------------------------------------

test('Cycle des saisons : printemps, été, automne, hiver, une saison par tour de jeu', () => {
  let s = battle([byName('Galmir'), byName('Elowen'), byName('Lirièn')], foes());
  const seasons = [];
  for (let i = 0; i < 5; i++) { seasons.push(getHero(s, 'A:Galmir').elfSeason); s = nextTdj(s); }
  assert.deepEqual(seasons, ['printemps', 'ete', 'automne', 'hiver', 'printemps']);
  assert.equal(getHero(s, 'B:E').elfSeason, undefined, 'pas pour les autres factions');
});

test('Sève vive (été) : désengagement gratuit', () => {
  const s = nextTdj(battle([byName('Galmir'), byName('Elowen'), byName('Lirièn')], foes()));
  assert.equal(disengageCost(getHero(s, 'A:Galmir')), 0);
  assert.equal(disengageCost(getHero(s, 'B:E')), 1);
});

test('Éclosion (printemps) : les soins d\'un Elfe rendent 1 PV de plus', () => {
  let s = battle([byName('Lirièn'), plain('X'), plain('Y')], foes(), { 'A:Lirièn': [5, 5], 'A:X': [6, 6] });
  getHero(s, 'A:X').pv = 10; getHero(s, 'A:Lirièn').pv = 8;
  s.pe.A = 30;
  s = applyAction(act(s, 'A:Lirièn'), { type: 'USE_SKILL', index: idx(s, 'A:Lirièn', 'Aube blanche') }, dice(6));
  assert.equal(getHero(s, 'A:X').pv, 13, 'Aube blanche : +2, +1 au printemps');
});

test('Feuilles mortes (automne) : -1D à l\'ennemi qui attaque un Elfe à plus de 3 cases', () => {
  let s = battle([plain('E', { TIR: 2 }), plain('F'), plain('G')], [byName('Galmir'), byName('Elowen'), byName('Lirièn')], { 'A:E': [2, 5], 'B:Galmir': [7, 5] });
  getHero(s, 'B:Galmir').elfSeason = 'automne';
  s = applyAction(act(s, 'A:E'), { type: 'RANGED', targetId: 'B:Galmir' }, dice(5));
  assert.equal(s.lastEvent.atkDice.length, 1, '2 dés de TIR, 1 de moins');
});

test('Dormance (hiver) : une attaque ne fait pas passer un Elfe sous 1 PV, une fois par tour', () => {
  let s = battle([plain('E', { ATT: 8 }), plain('F', { ATT: 8 }), plain('G')], [byName('Galmir'), byName('Elowen'), byName('Lirièn')],
    { 'A:E': [5, 5], 'A:F': [5, 6], 'B:Galmir': [6, 5] });
  const g = getHero(s, 'B:Galmir');
  Object.assign(g, { elfSeason: 'hiver', pv: 3, arm: 0 });
  g.stats.DEF = 0;
  s = applyAction(act(s, 'A:E'), { type: 'MELEE', targetId: 'B:Galmir' }, dice(5));
  assert.equal(getHero(s, 'B:Galmir').pv, 1);
  s = end(s);
  s = end(act(s, 'B:Galmir'));
  s = applyAction(act(s, 'A:F'), { type: 'MELEE', targetId: 'B:Galmir' }, dice(5));
  assert.equal(getHero(s, 'B:Galmir').alive, false, 'la seconde attaque du tour passe');
});

// --- Nains (la Forge est en pause : skillDefs.js, FACTION_PASSIVES) -----------------------------------------------------------------------------------------------------

const dwarves = () => [byName('Thorak'), byName('Baldur'), byName('Faria')];

test.skip('La Forge : chaque attaque réussie au corps à corps chauffe, un tour sans coup la refroidit', () => {
  let s = battle(dwarves(), foes(), { 'A:Thorak': [5, 5], 'B:E': [6, 5] });
  assert.equal(s.forge.A, 0);
  s = applyAction(act(s, 'A:Thorak'), { type: 'MELEE', targetId: 'B:E' }, dice(5));
  assert.equal(s.forge.A, 1);
  s = nextTdj(s);
  assert.equal(s.forge.A, 1, 'un coup ce tour : pas de refroidissement');
  s = nextTdj(s);
  assert.equal(s.forge.A, 0, 'un tour sans coup : -1');
});

test.skip('La Forge : au plus +2 par activation, 5 au plus', () => {
  let s = battle(dwarves(), foes(), { 'A:Thorak': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Thorak');
  getHero(s, 'A:Thorak').forgeGain = 2;
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(5));
  assert.equal(s.forge.A, 0);
});

test.skip('Métal rougi (3 et plus) : +1 dégât au corps à corps, une fois par tour', () => {
  const hit = (heat) => {
    let s = battle(dwarves(), foes(), { 'A:Thorak': [5, 5], 'B:E': [6, 5] });
    s.forge.A = heat;
    s = applyAction(act(s, 'A:Thorak'), { type: 'MELEE', targetId: 'B:E' }, dice(5));
    return 20 - getHero(s, 'B:E').pv;
  };
  assert.equal(hit(3), hit(2) + 1);
});

test.skip('Métal chaud (2 et plus) : le Nain relance un dé de défense raté', () => {
  let s = battle(foes(), dwarves(), { 'A:E': [5, 5], 'B:Thorak': [6, 5] });
  s.forge.B = 2;
  s = applyAction(act(s, 'A:E'), { type: 'MELEE', targetId: 'B:Thorak' }, dice(5, 5, 1, 6, 6, 6, 6));
  assert.ok(s.log.some((l) => /Métal chaud/.test(l.text ?? l)), 'relance annoncée');
  assert.equal(getHero(s, 'B:Thorak').hotMetal, s.tdj);
});

test.skip('Coulée : à 5 de chaleur, au début de son activation, +2 ARMURE à chaque Nain et la forge retombe à 0', () => {
  let s = battle(dwarves(), foes(), { 'A:Thorak': [5, 5] });
  const t = getHero(s, 'A:Thorak'), b = getHero(s, 'A:Baldur');
  t.arm = Math.max(0, t.stats.ARM - 3); b.arm = b.stats.ARM - 1;
  s.forge.A = 4;
  s = act(s, 'A:Thorak');
  assert.throws(() => applyAction(s, { type: 'QUENCH' }), /Il faut 5/);
  s.forge.A = 5;
  s = applyAction(s, { type: 'QUENCH' });
  assert.equal(s.forge.A, 0);
  assert.equal(getHero(s, 'A:Thorak').arm, Math.min(t.stats.ARM, t.arm + 2));
  assert.equal(getHero(s, 'A:Baldur').arm, b.stats.ARM, 'sans dépasser le maximum');
});

// --- Kawaps ----------------------------------------------------------------------------------------------------

const kawaps = () => [byName('Kaliana'), byName('Wakinya'), byName('Krimah')];

test('Harmonie élémentaire : Vent, Sable, Orage, Soleil ; le Vent donne +1 MOUV', () => {
  let s = battle(kawaps(), foes());
  assert.equal(getHero(s, 'A:Krimah').element, 'vent');
  assert.equal(effStat(getHero(s, 'A:Krimah'), 'MOUV'), byName('Krimah').stats.MOUV + 1);
  const order = [];
  for (let i = 0; i < 4; i++) { order.push(getHero(s, 'A:Krimah').element); s = nextTdj(s); }
  assert.deepEqual(order, ['vent', 'sable', 'orage', 'soleil']);
});

test('Harmonie élémentaire : la compétence de l\'élément du tour a +1 DMG ; l\'Orage allonge la portée', () => {
  const s = battle(kawaps(), foes());
  const k = getHero(s, 'A:Kaliana'), w = getHero(s, 'A:Wakinya');
  k.element = 'soleil';
  assert.equal(skillDef(k, idx(s, 'A:Kaliana', 'Rayon brûlant')).effects[0].dmg, 2);
  k.element = 'vent';
  assert.equal(skillDef(k, idx(s, 'A:Kaliana', 'Rayon brûlant')).effects[0].dmg, 1);
  w.element = 'orage';
  assert.equal(skillDef(w, idx(s, 'A:Wakinya', 'Foudre')).rangeBonus >= 1, true);
});

test('Soleil : la première compétence de l\'armée coûte 1 PE de moins', () => {
  const s = battle(kawaps(), foes());
  const k = getHero(s, 'A:Kaliana');
  const def = skillDef(k, idx(s, 'A:Kaliana', 'Rayon brûlant'));
  k.sunSpell = true;
  assert.equal(skillPeCost(s, k, def), def.cost - 1);
  k.sunSpell = false;
  assert.equal(skillPeCost(s, k, def), def.cost);
});

test('Sable : l\'ennemi qui commence son activation au contact d\'un Kawap perd 1 MOUV', () => {
  let s = battle(foes(), kawaps(), { 'A:E': [5, 5], 'B:Krimah': [6, 6] });
  getHero(s, 'B:Krimah').element = 'sable';
  s = act(s, 'A:E');
  assert.equal(effStat(getHero(s, 'A:E'), 'MOUV'), 3);
});

// --- Gnomes ----------------------------------------------------------------------------------------------------

const gnomes = () => [byName('Groum'), byName('Berim'), byName('Duna')];

test('L\'Établi : +1 rouage au début du tour (3 au plus), +1 quand un Gnome tombe', () => {
  let s = battle(gnomes(), foes());
  assert.equal(s.cogs.A, 1);
  assert.equal(s.cogs.B ?? 0, 0, 'pas pour l\'armée sans Gnome');
  s = nextTdj(s);
  assert.equal(s.cogs.A, 2);
  damage(s, getHero(s, 'A:Duna'), 99, 0, getHero(s, 'B:E'));
  assert.equal(s.cogs.A, 3);
  s = nextTdj(s);
  assert.equal(s.cogs.A, 3, 'plafond');
});

test('Réparation (1 rouage) : +2 ARMURE et fin d\'Immobilisation, une dépense par activation', () => {
  let s = battle(gnomes(), foes(), { 'A:Groum': [5, 5], 'A:Berim': [6, 5] });
  s.cogs.A = 3;
  const b = getHero(s, 'A:Berim');
  b.arm = 0; b.conditions.push({ nom: 'Immobilisation', turns: 1 });
  s = applyAction(act(s, 'A:Groum'), { type: 'BENCH', use: 'reparation', targetId: 'A:Berim' });
  assert.equal(getHero(s, 'A:Berim').arm, Math.min(2, b.stats.ARM));
  assert.ok(!getHero(s, 'A:Berim').conditions.some((c) => c.nom === 'Immobilisation'));
  assert.equal(s.cogs.A, 2);
  assert.throws(() => applyAction(s, { type: 'BENCH', use: 'reparation' }), /Une seule dépense/);
});

test('Remise à neuf (3 rouages) : l\'armée regagne 2 PE ; Surrégime : +1 case de portée à la prochaine compétence', () => {
  let s = battle(gnomes(), foes());
  s.cogs.A = 3;
  const pe = s.pe.A;
  s = applyAction(act(s, 'A:Groum'), { type: 'BENCH', use: 'remise' });
  assert.equal(s.pe.A, pe + 2);
  assert.equal(s.cogs.A, 0);
  s = end(s);
  s = end(act(s, 'B:E'));
  s.cogs.A = 2;
  s = applyAction(act(s, 'A:Berim'), { type: 'BENCH', use: 'surregime', choice: 'range' });
  const h = getHero(s, 'A:Berim');
  const i = h.competences.findIndex((c, j) => { const d = skillDef(h, j); return d && !d.passive && d.range != null && d.range !== 'CAC' && d.target !== 'self'; });
  if (i >= 0) assert.equal(skillDef(h, i).rangeBonus, 1);
});

// --- Nains : Rancune -------------------------------------------------------------------------------------------

test('Rancune : marque posée par un critique, +1 DMG par critique de Nain contre la cible marquée', () => {
  const blow = (marked) => {
    let s = battle(dwarves(), foes(), { 'A:Thorak': [5, 5], 'B:E': [6, 5] });
    if (marked) getHero(s, 'B:E').grudge = { A: true };
    s = applyAction(act(s, 'A:Thorak'), { type: 'MELEE', targetId: 'B:E' }, dice(6, 6, 1, 1, 1, 1, 1, 1));
    return { lost: 20 - getHero(s, 'B:E').pv, crits: s.lastEvent.crits };
  };
  const plainBlow = blow(false), grudge = blow(true);
  assert.ok(plainBlow.crits > 0);
  assert.equal(grudge.lost, plainBlow.lost + plainBlow.crits);

  let s = battle(foes(), dwarves(), { 'A:E': [5, 5], 'B:Thorak': [6, 5] });
  s = applyAction(act(s, 'A:E'), { type: 'MELEE', targetId: 'B:Thorak' }, dice(6, 6, 1, 1, 1, 1, 1));
  assert.ok(s.lastEvent.crits > 0);
  assert.equal(getHero(s, 'A:E').grudge?.B, true, 'le critique sur Thorak marque E');
});
