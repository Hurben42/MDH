// Huitièmes héros : Sobek (Zamba), Wakinya (Kawap), Félix (Nécro) et ses invocations.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, skillBlocker, skillTargets, minionTargets, effStat } from './game.js';
import { suckPreview } from './skills.js';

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
const idx = (hero, comp) => byName(hero).competences.findIndex((c) => c.nom === comp);
const use = (s, hero, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: idx(hero, comp), ...extra }, rng);
const E = (s) => getHero(s, 'B:E');
/** Termine le tour de jeu : chacun passe, puis le tour suivant commence. */
function nextTdj(s) {
  const tdj = s.tdj;
  for (let guard = 0; s.tdj === tdj && guard < 30; guard++) {
    if (s.phase === 'CLEANUP') { s = applyAction(s, { type: 'END_TDJ' }); break; }
    if (s.activeHeroId) { s = end(s); continue; }
    const free = (h) => h.alive && !h.activated && !h.decoy && !h.minion;
    const next = s.heroes.find((h) => free(h) && h.team === s.currentPlayer) ?? s.heroes.find(free);
    s = end(act(s, next.id));
  }
  return s;
}

test('Sobek, Point d\'eau : une seule mare, où aucun état ne prend sur lui', () => {
  let s = battle(['Sobek'], { 'A:Sobek': [5, 5] });
  s.pe.A = 9;
  s = act(s, 'A:Sobek');
  s = use(s, 'Sobek', 'Point d\'eau', { cell: { x: 5, y: 5 } });
  const pond = s.glyphs.find((g) => g.pond);
  assert.equal(pond.cells.length, 4);
  assert.ok(pond.cells.some((c) => c.x === 5 && c.y === 5));
  // Un état posé de l'extérieur ne prend pas tant qu'il est dans sa mare.
  const before = getHero(s, 'A:Sobek').conditions.length;
  s = structuredClone(s);
  return import('./core.js').then(({ addCondition }) => {
    addCondition(s, getHero(s, 'A:Sobek'), 'Saignement', undefined, dice(6));
    assert.equal(getHero(s, 'A:Sobek').conditions.length, before, 'dans la mare : rien');
    Object.assign(getHero(s, 'A:Sobek'), { x: 9, y: 9 });
    addCondition(s, getHero(s, 'A:Sobek'), 'Saignement', undefined, dice(6));
    assert.equal(getHero(s, 'A:Sobek').conditions.length, before + 1, 'hors de la mare : l\'état prend');
  });
});

test('Sobek, Embûche : seulement après un changement de tour passé invisible', () => {
  let s = battle(['Sobek'], { 'A:Sobek': [5, 5], 'B:E': [8, 5] });
  s.pe.A = 9;
  s = act(s, 'A:Sobek');
  assert.match(skillBlocker(s, getHero(s, 'A:Sobek'), idx('Sobek', 'Embûche')), /invisible/);
  s = use(s, 'Sobek', 'Eaux troubles');
  assert.ok(getHero(s, 'A:Sobek').invisible);
  assert.match(skillBlocker(s, getHero(s, 'A:Sobek'), idx('Sobek', 'Embûche')), /invisible/, 'pas le tour même');
  s = nextTdj(s);
  s.pe.A = 9;
  if (s.currentPlayer !== 'A') s = end(act(s, 'B:F'));
  s = act(s, 'A:Sobek');
  assert.equal(skillBlocker(s, getHero(s, 'A:Sobek'), idx('Sobek', 'Embûche')), null);
  assert.ok(skillTargets(s, getHero(s, 'A:Sobek'), idx('Sobek', 'Embûche')).includes('B:E'));
  const pv = E(s).pv;
  // 3 dés : 4, 5, 2 → deux critiques à 2 dégâts ; la cible n'a pas de défense.
  s = use(s, 'Sobek', 'Embûche', { targetId: 'B:E' }, dice(4, 5, 2));
  assert.equal(s.lastEvent.atkDice.length, 3);
  assert.equal(E(s).pv, pv - 4);
  assert.ok(E(s).conditions.some((c) => c.nom === 'Saignement'));
  const sobek = getHero(s, 'A:Sobek');
  assert.equal(Math.max(Math.abs(sobek.x - 8), Math.abs(sobek.y - 5)), 1, 'il a bondi au contact');
});

test('Sobek, Roulade de la mort : la cible passe dans son dos et perd 2 PV', () => {
  let s = battle(['Sobek'], { 'A:Sobek': [5, 5], 'B:E': [6, 5] });
  s.pe.A = 9;
  s = act(s, 'A:Sobek');
  const pv = E(s).pv;
  s = use(s, 'Sobek', 'Roulade de la mort', { targetId: 'B:E' });
  assert.deepEqual([E(s).x, E(s).y], [4, 5]);
  assert.equal(E(s).pv, pv - 2);
  // Dos au mur : pas de cible.
  let t = battle(['Sobek'], { 'A:Sobek': [0, 5], 'B:E': [1, 5] });
  t.pe.A = 9;
  t = act(t, 'A:Sobek');
  assert.ok(!skillTargets(t, getHero(t, 'A:Sobek'), idx('Sobek', 'Roulade de la mort')).includes('B:E'));
});

test('Wakinya : il vole par-dessus les murs et tire sans ligne de vue', async () => {
  const { reachable, rangedTargets } = await import('./game.js');
  let s = battle(['Wakinya'], { 'A:Wakinya': [5, 5], 'B:E': [9, 5] });
  // Un mur haut entre lui et sa cible, et un enclos autour de lui.
  s.map = { ...s.map, obstacles: [[6, 4], [6, 5], [6, 6], [4, 4], [4, 5], [4, 6], [5, 4], [5, 6]].map(([x, y]) => ({ x, y, kind: 'mur' })) };
  s = act(s, 'A:Wakinya');
  assert.equal(getHero(s, 'A:Wakinya').stats.MOUV, 10);
  assert.ok(rangedTargets(s).some((t) => t.id === 'B:E'), 'il voit par-dessus le mur');
  if (reachable) assert.ok(reachable(s).some((c) => c.x === 8 && c.y === 5), 'il passe par-dessus l\'enclos');
});

test('Wakinya, Brume : sur 3+ les alliés de la zone deviennent invisibles ; la Grande brume ne jette rien', () => {
  let s = battle(['Wakinya'], { 'A:Wakinya': [5, 5], 'A:X': [6, 5], 'A:Y': [9, 9] });
  s.pe.A = 9;
  s = act(s, 'A:Wakinya');
  let miss = use(s, 'Wakinya', 'Brume', { cell: { x: 5, y: 5 } }, dice(2));
  assert.ok(!getHero(miss, 'A:Wakinya').invisible, 'sur 2 : rien');
  assert.equal(miss.pe.A, 7, 'les PE sont dépensés');
  s = use(s, 'Wakinya', 'Brume', { cell: { x: 5, y: 5 } }, dice(3));
  assert.ok(getHero(s, 'A:Wakinya').invisible && getHero(s, 'A:X').invisible);
  assert.ok(!getHero(s, 'A:Y').invisible, 'hors de la brume');
  let t = battle(['Wakinya'], { 'A:Wakinya': [5, 5], 'A:X': [7, 7], 'A:Y': [9, 9] });
  t.pe.A = 9;
  t = use(act(t, 'A:Wakinya'), 'Wakinya', 'Grande brume', { cell: { x: 5, y: 5 } }, dice(1));
  assert.ok(getHero(t, 'A:Wakinya').invisible && getHero(t, 'A:X').invisible, '4 × 4, sans jet');
});

test('Wakinya, Foudre : trois éclairs 2 × 2, -1 PV à tous, un dé par éclair pour aveugler', () => {
  let s = battle(['Wakinya'], { 'A:Wakinya': [1, 6], 'A:X': [0, 8], 'A:Y': [0, 9] });
  // Une zone 6 × 6 pleine de monde : chaque éclair touche quelqu'un.
  const crowd = [];
  for (let x = 4; x < 10; x++) for (let y = 4; y < 10; y++) crowd.push([x, y]);
  s.heroes = [...s.heroes, ...crowd.slice(3).map(([x, y], i) => ({ ...structuredClone(getHero(s, 'B:E')), id: `B:Z${i}`, nom: `Z${i}`, x, y }))];
  Object.assign(getHero(s, 'B:E'), { x: 4, y: 4 }); Object.assign(getHero(s, 'B:F'), { x: 4, y: 5 }); Object.assign(getHero(s, 'B:G'), { x: 4, y: 6 });
  s.pe.A = 9;
  s = act(s, 'A:Wakinya');
  s = use(s, 'Wakinya', 'Foudre', { cell: { x: 6, y: 6 } }, dice(1, 4, 1, 1, 1, 6));
  const foes = s.heroes.filter((h) => h.team === 'B');
  const hurt = foes.filter((h) => h.pv === 19);
  assert.equal(hurt.length, 12, 'trois éclairs de quatre cases, sans recouvrement');
  const blind = foes.filter((h) => h.conditions.some((c) => c.nom === 'Aveuglement'));
  assert.ok(blind.length % 4 === 0 && blind.every((h) => h.pv === 19), 'l\'aveuglement tombe par éclair entier');
});

test('Snaer, Patte de velours : un critique au corps à corps, il disparaît sur 4+ et se retire', () => {
  let s = battle(['Snaer'], { 'A:Snaer': [5, 5], 'B:E': [6, 5] });
  s.pe.A = 9;
  s = act(s, 'A:Snaer');
  // 5 dés d'attaque dont un 6, puis le dé de Patte de velours : 4.
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(6, 1, 1, 1, 1, 4));
  const h = getHero(s, 'A:Snaer');
  assert.ok(h.invisible, 'invisible sur 4+');
  assert.equal(h.bonusMove, 5, 'un déplacement gratuit de sa MOUV');
  s = applyAction(s, { type: 'MOVE', x: 2, y: 5 });
  assert.deepEqual([getHero(s, 'A:Snaer').x, getHero(s, 'A:Snaer').y], [2, 5], 'il se retire, même engagé');
});

test('Snaer : venin, givre, saut et tempête', () => {
  let s = battle(['Snaer'], { 'A:Snaer': [5, 5], 'B:E': [6, 5], 'B:F': [9, 6] });
  s.pe.A = 20;
  s = act(s, 'A:Snaer');
  E(s).passives = []; // le figurant est un Assassin : sans son Accoutumance au poison
  s = use(s, 'Snaer', 'Lames au venin', { targetId: 'B:E' }, dice(5, 5, 1, 1, 1));
  assert.ok(E(s).conditions.some((c) => c.nom === 'Poison'), 'poison');
  s = use(s, 'Snaer', 'Saut des cimes', { cell: { x: 8, y: 6 } }, dice(4));
  assert.ok(getHero(s, 'B:F').conditions.some((c) => c.nom === 'Immobilisation'), 'gel');
  const pv = getHero(s, 'B:F').pv;
  s = use(s, 'Snaer', 'Tempête blanche', {}, dice(6));
  assert.equal(getHero(s, 'B:F').pv, pv - 1);
  assert.ok(getHero(s, 'B:F').conditions.some((c) => c.nom === 'Aveuglement'));
  assert.ok(getHero(s, 'A:Snaer').invisible);
});

const minions = (s, kind) => s.heroes.filter((m) => m.minion && m.alive && (!kind || m.minion === kind));

test('Félix, Levée des morts : trois revenants au plus, qui le suivent et qu\'il traverse', async () => {
  const { moveOptions, minionMoveCells } = await import('./game.js');
  let s = battle(['Félix'], { 'A:Félix': [5, 5], 'B:E': [11, 11] });
  s.pe.A = 20;
  s = act(s, 'A:Félix');
  s = use(s, 'Félix', 'Levée des morts');
  assert.equal(minions(s, 'revenant').length, 3);
  assert.ok(minions(s).every((m) => m.pv === 1 && Math.max(Math.abs(m.x - 5), Math.abs(m.y - 5)) === 1), 'au contact de Félix');
  assert.throws(() => use(s, 'Félix', 'Levée des morts'), /trois revenants/);
  // Il ne s'arrête pas sur un revenant, mais il passe à travers.
  const opts = moveOptions(s);
  assert.ok(minions(s).every((m) => !opts.has(`${m.x},${m.y}`)));
  const id = minions(s)[0].id;
  assert.ok(minionMoveCells(s, id).length > 0);
  s = applyAction(s, { type: 'MOVE', x: 5, y: 10 });
  assert.ok(minions(s).every((m) => Math.max(Math.abs(m.x - 5), Math.abs(m.y - 10)) <= 2), 'ils l\'ont rejoint');
  // Replacé une seule fois par tour de jeu.
  const spot = minionMoveCells(s, id)[0];
  s = applyAction(s, { type: 'MINION_MOVE', minionId: id, ...spot });
  assert.deepEqual(minionMoveCells(s, id), []);
  // Il ne court pas.
  assert.ok(getHero(s, 'A:Félix').passives.includes('sansCourse'));
});

test('Félix : ses revenants frappent avec lui, éclatent en mourant, et ne comptent pas pour la victoire', async () => {
  const { minionTargets } = await import('./game.js');
  let s = battle(['Félix'], { 'A:Félix': [5, 5], 'B:E': [6, 5] });
  s.pe.A = 20;
  s = act(s, 'A:Félix');
  s = use(s, 'Félix', 'Levée des morts');
  // Allonge de 2 : un revenant à 2 cases de la cible frappe aussi.
  const near = minions(s).filter((m) => Math.max(Math.abs(m.x - 6), Math.abs(m.y - 5)) <= 2);
  assert.ok(near.length >= 2);
  const pv = E(s).pv;
  // Félix : 1 dé (raté) ; chaque revenant à portée : autant de dés que de revenants en jeu (3), tous des 6.
  assert.ok(minions(s).every((m) => m.stats.ATT === 3), 'trois revenants : 3 dés chacun');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1, ...Array(20).fill(6)));
  assert.equal(E(s).pv, pv - 3 * near.length, 'trois critiques par revenant');
  assert.deepEqual(minionTargets(s, near[0].id), [], 'une seule attaque par tour de jeu');
  // Un ennemi tue un revenant : sur 5+, Félix perd 1 PV.
  s = end(s);
  s = act(s, 'B:E');
  const victim = minions(s).find((m) => Math.max(Math.abs(m.x - 6), Math.abs(m.y - 5)) <= 1);
  const before = getHero(s, 'A:Félix').pv;
  s = applyAction(s, { type: 'MELEE', targetId: victim.id }, dice(6, 6, 6, 6, 6, 6, 6, 6, 5));
  assert.equal(minions(s).length, 2);
  assert.equal(getHero(s, 'A:Félix').pv, before - 1, 'éclatement sur 5+');
  assert.equal(getHero(s, 'B:E').xp, 0 + getHero(s, 'B:E').xp, 'pas de plantage');
  assert.equal(s.phase, 'BATTLE');
});

test('Félix : goule, Charnier garde du corps, Renvoi, et tout tombe avec lui', async () => {
  const { minionMoveCells } = await import('./game.js');
  let s = battle(['Félix'], { 'A:Félix': [5, 5], 'B:E': [8, 5] });
  s.pe.A = 30;
  s = act(s, 'A:Félix');
  s = use(s, 'Félix', 'Levée des morts');
  s = use(s, 'Félix', 'Goule', { cell: { x: 7, y: 5 } });
  assert.equal(minions(s, 'goule')[0].stats.ATT, 4);
  assert.equal(minions(s).length, 4);
  s = use(s, 'Félix', 'Charnier', { cell: { x: 6, y: 5 } });
  assert.deepEqual(minions(s).map((m) => m.minion), ['charnier'], 'les autres éclatent');
  const ch = minions(s)[0];
  assert.ok(minionMoveCells(s, ch.id).some((c) => Math.abs(c.x - ch.x) + Math.abs(c.y - ch.y) === 4), 'il marche de 4 cases');
  // Un ennemi frappe Félix : le Charnier, à 1 case, prend les dégâts.
  s = end(s);
  s = act(s, 'B:E');
  Object.assign(getHero(s, 'B:E'), { x: 5, y: 6 });
  const pv = getHero(s, 'A:Félix').pv;
  s = applyAction(s, { type: 'MELEE', targetId: 'A:Félix' }, dice(6, 6, 6, 6, 6, 6, 6, 6));
  assert.equal(getHero(s, 'A:Félix').pv, pv, 'Félix est indemne');
  assert.ok(minions(s)[0].pv < 8, 'le Charnier a encaissé');
  // Renvoi.
  let r = battle(['Félix'], { 'A:Félix': [5, 5], 'B:E': [11, 11] });
  r.pe.A = 20;
  r = use(use(act(r, 'A:Félix'), 'Félix', 'Levée des morts'), 'Félix', 'Renvoi');
  assert.equal(minions(r).length, 0);
  assert.equal(getHero(r, 'A:Félix').pv, 11, 'sans dégâts');
});

test('passifs d\'armée : Sobek a le Tambour de guerre et le Chant de la terre, Félix le Voile nécrotique', () => {
  const s = battle(['Sobek'], {}), f = battle(['Félix'], {});
  const sobek = getHero(s, 'A:Sobek').passives;
  assert.ok(sobek.includes('tambourDeGuerre') && sobek.includes('chantDeLaTerre'));
  assert.ok(getHero(f, 'A:Félix').passives.includes('voileNecrotique'));
});

const bubbles = (s) => (s.glyphs ?? []).filter((g) => g.bubble);

test('Onu, Bulle d\'air : deux au plus, il faut désigner celle qui disparaît', () => {
  let s = battle(['Onu'], { 'A:Onu': [5, 5], 'B:E': [11, 11] });
  s.pe.A = 30;
  s = act(s, 'A:Onu');
  // Une compétence ne se lance qu'une fois par activation : on rouvre le compteur entre deux poses.
  const again = (st) => { getHero(st, 'A:Onu').skillsUsed = []; return st; };
  s = again(use(s, 'Onu', 'Bulle d\'air', { cell: { x: 8, y: 5 } }));
  assert.equal(bubbles(s)[0].cells.length, 9, '3 × 3 cases');
  s = again(use(s, 'Onu', 'Bulle d\'air', { cell: { x: 5, y: 8 } }));
  assert.throws(() => use(s, 'Onu', 'Bulle d\'air', { cell: { x: 2, y: 5 } }), /Deux bulles/);
  const [first, second] = bubbles(s);
  const one = use(s, 'Onu', 'Bulle d\'air', { cell: { x: 2, y: 5 }, drop: [first.id] });
  assert.deepEqual(bubbles(one).map((b) => [b.x, b.y]), [[5, 8], [2, 5]], 'la bulle désignée disparaît, sans dégâts');
  const both = use(s, 'Onu', 'Bulle d\'air', { cell: { x: 2, y: 5 }, drop: [first.id, second.id] });
  assert.equal(bubbles(both).length, 1);
  assert.ok(getHero(s, 'A:Onu').passives.includes('aContreCourant'));
});

test('Onu, Ressac : tous les ennemis à 4 cases de la bulle sont aspirés de 3 cases, -1 PV et immobilisés sur 4+', () => {
  let s = battle(['Onu'], { 'A:Onu': [2, 5], 'B:E': [9, 5], 'B:F': [5, 9], 'B:G': [11, 11] });
  s.pe.A = 30;
  s = act(s, 'A:Onu');
  s = use(s, 'Onu', 'Bulle d\'air', { cell: { x: 5, y: 5 } });
  const pvE = E(s).pv, pvF = getHero(s, 'B:F').pv, pvG = getHero(s, 'B:G').pv;
  s = use(s, 'Onu', 'Ressac', { cell: { x: 5, y: 5 } }, dice(4, 3));
  const e = E(s), f = getHero(s, 'B:F');
  assert.ok(Math.max(Math.abs(e.x - 5), Math.abs(e.y - 5)) <= 1 && Math.max(Math.abs(f.x - 5), Math.abs(f.y - 5)) <= 1, 'aspirés dans la bulle');
  assert.equal(e.pv, pvE - 1); assert.equal(f.pv, pvF - 1);
  assert.equal(getHero(s, 'B:G').pv, pvG, 'trop loin');
  const stuck = [e, f].filter((h) => h.conditions.some((c) => c.nom === 'Immobilisation'));
  assert.equal(stuck.length, 1, 'un dé par ennemi : 4 puis 3');
  assert.equal(bubbles(s).length, 0, 'la bulle éclate');
});

test('Onu, Ressac : l\'aperçu annonce l\'arrivée de chaque ennemi sans rien jouer, et le lancement s\'y conforme', () => {
  let s = battle(['Onu'], { 'A:Onu': [2, 5], 'B:E': [9, 5], 'B:F': [5, 9], 'B:G': [11, 11] });
  s.pe.A = 30;
  s = use(act(s, 'A:Onu'), 'Onu', 'Bulle d\'air', { cell: { x: 5, y: 5 } });
  const before = JSON.stringify(s);
  const seen = suckPreview(s, 'A:Onu', { reach: 4, pull: 3 }, bubbles(s).map((b) => b.id));
  assert.equal(JSON.stringify(s), before, 'la partie n\'est pas touchée');
  assert.deepEqual(seen.map((p) => p.id).sort(), ['B:E', 'B:F'], 'G est trop loin');
  assert.ok(seen.every((p) => p.caught && !p.fixed), 'les deux finissent dans la bulle');
  s = use(s, 'Onu', 'Ressac', { cell: { x: 5, y: 5 } }, dice(1, 1));
  for (const p of seen) assert.deepEqual([getHero(s, p.id).x, getHero(s, p.id).y], [p.to.x, p.to.y], `${p.id} arrive où l'aperçu le disait`);
});

test('Onu, Marteau de corail : repoussée dans une bulle, la cible la fait éclater', () => {
  let s = battle(['Onu'], { 'A:Onu': [5, 5], 'B:E': [6, 5] });
  s.pe.A = 30;
  s = act(s, 'A:Onu');
  s = use(s, 'Onu', 'Bulle d\'air', { cell: { x: 8, y: 5 } });
  const pv = E(s).pv + E(s).arm;
  // 4 dés d'attaque dont un critique (1 dégât), puis le dé d'immobilisation.
  s = use(s, 'Onu', 'Marteau de corail', { targetId: 'B:E' }, dice(6, 1, 1, 1, 5));
  assert.equal(E(s).x, 8, 'repoussée de 2 cases');
  assert.equal(E(s).pv + E(s).arm, pv - 2, '1 du marteau, 1 de la bulle');
  assert.ok(E(s).conditions.some((c) => c.nom === 'Immobilisation'));
  assert.equal(bubbles(s).length, 0);
});

test('Onu, Maelström : toutes ses bulles aspirent de 2 cases, les alliés dedans regagnent 1 PV', () => {
  let s = battle(['Onu'], { 'A:Onu': [5, 5], 'A:X': [5, 8], 'B:E': [8, 5], 'B:F': [8, 8] });
  s.pe.A = 30;
  s = act(s, 'A:Onu');
  s = use(s, 'Onu', 'Bulle d\'air', { cell: { x: 5, y: 5 } });
  getHero(s, 'A:Onu').skillsUsed = [];
  s = use(s, 'Onu', 'Bulle d\'air', { cell: { x: 5, y: 8 } });
  getHero(s, 'A:X').pv -= 3; getHero(s, 'A:Onu').pv -= 3;
  const x = getHero(s, 'A:X').pv, o = getHero(s, 'A:Onu').pv, pvE = E(s).pv;
  s = use(s, 'Onu', 'Maelström', {}, dice(1, 1));
  assert.equal(getHero(s, 'A:X').pv, x + 1); assert.equal(getHero(s, 'A:Onu').pv, o + 1);
  assert.equal(E(s).x, 6, 'aspiré de 2 cases');
  assert.equal(E(s).pv, pvE - 1);
  assert.equal(bubbles(s).length, 0);
});

test('Félix : ses revenants ont une allonge de 2 et trois apparences différentes', () => {
  let s = battle(['Félix'], { 'A:Félix': [5, 5], 'B:E': [11, 11] });
  s.pe.A = 30;
  s = act(s, 'A:Félix');
  s = use(s, 'Félix', 'Levée des morts', {});
  const revs = s.heroes.filter((m) => m.minion === 'revenant');
  assert.equal(revs.length, 3);
  assert.deepEqual(revs.map((m) => m.skin).sort(), [null, '2', '3'].sort());
  assert.ok(revs.every((m) => m.stats.CAC === 2));
  const m = revs[0];
  E(s).x = m.x + 2; E(s).y = m.y;
  assert.ok(minionTargets(s, m.id).some((e) => e.id === 'B:E'), 'un ennemi à 2 cases est à portée');
  // Ils frappent ensemble : après l'attaque de l'un, les trois sont comptés comme ayant frappé.
  s = applyAction(s, { type: 'MINION_ATTACK', minionId: m.id, targetId: 'B:E' }, dice(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1));
  assert.ok(s.heroes.filter((o) => o.minion === 'revenant').every((o) => o.hitTdj === s.tdj));
});

// --- Mitsuki (Hexapoda) : la reine abeille au miroir de bronze --------------------------------------------------
const honey = (s) => (s.glyphs ?? []).filter((g) => g.honey);
const has = (h, cond) => h.conditions.some((c) => c.nom === cond);

test('Mitsuki, Miel : deux nappes de 2 × 2 au plus, l\'ennemi qui y entre ou y commence son activation perd 2 MOUV', () => {
  let s = battle(['Mitsuki'], { 'A:Mitsuki': [5, 5], 'B:E': [7, 8], 'B:F': [6, 2] });
  s.pe.A = 30;
  s = act(s, 'A:Mitsuki');
  const again = (st) => { getHero(st, 'A:Mitsuki').skillsUsed = []; return st; };
  s = again(use(s, 'Mitsuki', 'Miel', { cell: { x: 7, y: 5 } }));
  assert.equal(honey(s)[0].cells.length, 4, '2 × 2 cases');
  s = again(use(s, 'Mitsuki', 'Miel', { cell: { x: 5, y: 7 } }));
  const third = use(s, 'Mitsuki', 'Miel', { cell: { x: 3, y: 5 } });
  assert.equal(honey(third).length, 2, 'la plus ancienne disparaît');
  assert.ok(!honey(third).some((g) => g.id === honey(s)[0].id));
  // E marche jusque dans le miel : englué. F commence son activation dans une nappe posée sous lui.
  s = again(s);
  s = use(s, 'Mitsuki', 'Miel', { cell: { x: 6, y: 2 } });
  s = end(s);
  s = act(s, 'B:F');
  assert.equal(effStat(getHero(s, 'B:F'), 'MOUV'), 2, 'F commence dans le miel : 4 - 2');
  s = end(s);
  s = act(s, 'A:X'); s = end(s);
  s = act(s, 'B:E');
  const cell = honey(s).find((g) => g.cells.some((c) => c.y >= 7)).cells.find((c) => Math.abs(c.x - 7) + Math.abs(c.y - 8) <= 4);
  s = applyAction(s, { type: 'MOVE', x: cell.x, y: cell.y });
  assert.equal(effStat(E(s), 'MOUV'), 2, 'E est entré dans le miel');
});

test('Mitsuki, Reflet et Alvéole : aveuglé sur 3+ ; immobilisé sur 4+, sur 2+ dans le miel', () => {
  const start = () => { const s = battle(['Mitsuki'], { 'A:Mitsuki': [5, 5], 'B:E': [8, 5] }); s.pe.A = 30; return act(s, 'A:Mitsuki'); };
  assert.ok(!has(E(use(start(), 'Mitsuki', 'Reflet', { targetId: 'B:E' }, dice(2))), 'Aveuglement'));
  assert.ok(has(E(use(start(), 'Mitsuki', 'Reflet', { targetId: 'B:E' }, dice(3))), 'Aveuglement'));
  assert.ok(!has(E(use(start(), 'Mitsuki', 'Alvéole', { targetId: 'B:E' }, dice(3))), 'Immobilisation'), 'hors du miel, un 3 ne suffit pas');
  assert.ok(has(E(use(start(), 'Mitsuki', 'Alvéole', { targetId: 'B:E' }, dice(4))), 'Immobilisation'));
  const sticky = use(start(), 'Mitsuki', 'Miel', { cell: { x: 8, y: 5 } });
  assert.ok(has(E(use(sticky, 'Mitsuki', 'Alvéole', { targetId: 'B:E' }, dice(2))), 'Immobilisation'), 'dans le miel, un 2 suffit');
  assert.ok(!has(E(use(sticky, 'Mitsuki', 'Alvéole', { targetId: 'B:E' }, dice(1))), 'Immobilisation'));
});

test('Mitsuki, Soleil levant : aveugle sans dé et -1 PV à 3 cases, sauf derrière un décor', () => {
  let s = battle(['Mitsuki'], { 'A:Mitsuki': [5, 5], 'B:E': [7, 5], 'B:F': [5, 8], 'B:G': [9, 5] });
  s.map.obstacles.push({ x: 5, y: 7 });
  s.pe.A = 30;
  s = act(s, 'A:Mitsuki');
  const pv = { E: E(s).pv, F: getHero(s, 'B:F').pv, G: getHero(s, 'B:G').pv };
  s = use(s, 'Mitsuki', 'Soleil levant', {}, dice(1));
  assert.ok(has(E(s), 'Aveuglement')); assert.equal(E(s).pv, pv.E - 1);
  assert.ok(!has(getHero(s, 'B:F'), 'Aveuglement'), 'le décor coupe la lumière'); assert.equal(getHero(s, 'B:F').pv, pv.F);
  assert.equal(getHero(s, 'B:G').pv, pv.G, 'trop loin');
});

test('Mitsuki : elle vole par-dessus les héros, et la Gelée royale lui rend 1 armure sur son miel', () => {
  let s = battle(['Mitsuki'], { 'A:Mitsuki': [5, 5], 'B:E': [6, 5], 'B:F': [5, 6], 'B:G': [5, 4] });
  const m = () => getHero(s, 'A:Mitsuki');
  assert.ok(m().passives.includes('volDeLaReine') && m().passives.includes('geleeRoyale'));
  s.pe.A = 30;
  s = act(s, 'A:Mitsuki');
  s = use(s, 'Mitsuki', 'Miel', { cell: { x: 5, y: 5 } });
  // (Envol de l'Insecti-cycle, tiré au hasard : +2 MOUV.)
  assert.equal(effStat(m(), 'MOUV'), 5 + (m().cycle === 'envol' ? 2 : 0), 'son miel ne la ralentit pas');
  m().arm = 3;
  s = nextTdj(s);
  s = act(s, 'A:Mitsuki');
  assert.equal(m().arm, 4, '+1 armure au début de son activation');
});

// Brenna (Nains) : mage du feu et de l'eau.
test('Brenna, Fille de la forge : ni aveuglée ni immobilisée', () => {
  let s = battle(['Mitsuki', 'Brenna'], { 'A:Mitsuki': [5, 5], 'A:Brenna': [6, 5], 'B:E': [7, 5] });
  s.pe.A = 30;
  s = act(s, 'A:Mitsuki');
  s = use(s, 'Mitsuki', 'Reflet', { targetId: 'B:E' }, dice(6));
  assert.ok(has(E(s), 'Aveuglement'));
  const b = getHero(s, 'A:Brenna');
  assert.ok(b.passives.includes('filleDeLaForge'));
  b.team = 'B';
  s = use(s, 'Mitsuki', 'Alvéole', { targetId: 'A:Brenna' }, dice(6));
  assert.ok(!has(getHero(s, 'A:Brenna'), 'Immobilisation'));
});

test('Brenna, Souffle de braise : -2 PV sur la ligne de 3, alliés compris, brûlure sur 3+', () => {
  const start = () => { let s = battle(['Brenna'], { 'A:Brenna': [5, 5], 'A:X': [6, 5], 'B:E': [7, 5], 'B:F': [9, 5] }); s.pe.A = 30; return act(s, 'A:Brenna'); };
  let s = use(start(), 'Brenna', 'Souffle de braise', { cell: { x: 8, y: 5 } }, dice(3));
  assert.equal(getHero(s, 'A:X').pv, 18, 'l\'allié sur la ligne est touché');
  assert.equal(E(s).pv, 18);
  assert.ok(has(E(s), 'Brûlure') && has(getHero(s, 'A:X'), 'Brûlure'));
  assert.equal(getHero(s, 'B:F').pv, 20, 'quatrième case : hors du souffle');
  s = use(start(), 'Brenna', 'Souffle de braise', { cell: { x: 8, y: 5 } }, dice(2));
  assert.ok(!has(E(s), 'Brûlure'), 'sur 2, pas de brûlure');
  assert.equal(E(s).pv, 18);
});

test('Brenna, Rosée : +1 PV par critique du porteur, une seule Rosée à la fois', () => {
  let s = battle(['Brenna'], { 'A:Brenna': [2, 5], 'A:X': [5, 5], 'A:Y': [3, 5], 'B:E': [6, 5] });
  s.pe.A = 30;
  s = act(s, 'A:Brenna');
  getHero(s, 'A:Y').rosee = { by: 'A:Brenna', tdj: s.tdj };
  s = use(s, 'Brenna', 'Rosée', { targetId: 'A:X' });
  assert.ok(!getHero(s, 'A:Y').rosee, 'la première Rosée tombe');
  assert.ok(getHero(s, 'A:X').rosee);
  getHero(s, 'A:X').pv = 10;
  s = end(s);
  if (s.currentPlayer === 'B') s = end(act(s, 'B:G'));
  s = act(s, 'A:X');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(6));
  assert.equal(getHero(s, 'A:X').pv, 12, 'deux dés d\'attaque, deux critiques');
  s = nextTdj(s);
  getHero(s, 'A:X').pv = 10;
  if (s.currentPlayer === 'B') s = end(act(s, 'B:G'));
  s = act(s, 'A:X');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(6));
  assert.equal(getHero(s, 'A:X').pv, 10, 'au tour de jeu suivant, la Rosée est tombée');
});

test('Brenna, Danse des enclumes : +1 armure aux alliés à 2 cases, sans dépasser leur maximum', () => {
  let s = battle(['Brenna', 'Mitsuki', 'Akito'], { 'A:Brenna': [5, 5], 'A:Mitsuki': [7, 5], 'A:Akito': [9, 5] });
  s.pe.A = 30;
  const m = () => getHero(s, 'A:Mitsuki'), a = () => getHero(s, 'A:Akito');
  m().arm = 3; a().arm = 1;
  s = act(s, 'A:Brenna');
  s = use(s, 'Brenna', 'Danse des enclumes');
  assert.equal(m().arm, 4);
  assert.equal(a().arm, 1, 'trop loin');
});

test('Brenna, Trempe : -2 PV, -4 si la cible brûle (qui s\'éteint) ; +2 PV et états retirés sur un allié', () => {
  let s = battle(['Brenna'], { 'A:Brenna': [5, 5], 'A:X': [5, 6], 'B:E': [7, 5], 'B:F': [5, 8] });
  s.pe.A = 30;
  s = act(s, 'A:Brenna');
  s = use(s, 'Brenna', 'Souffle de braise', { cell: { x: 7, y: 5 } }, dice(6));
  assert.ok(has(E(s), 'Brûlure'));
  const pv = E(s).pv;
  const hit = use(s, 'Brenna', 'Trempe', { targetId: 'B:E' });
  assert.equal(E(hit).pv, pv - 4);
  assert.ok(!has(E(hit), 'Brûlure'));
  const cold = use(s, 'Brenna', 'Trempe', { targetId: 'B:F' });
  assert.equal(getHero(cold, 'B:F').pv, 18);
  const x = getHero(s, 'A:X'); x.pv = 10; x.conditions.push({ nom: 'Saignement', turns: 2 });
  const healed = use(s, 'Brenna', 'Trempe', { targetId: 'A:X' });
  assert.equal(getHero(healed, 'A:X').pv, 12);
  assert.equal(getHero(healed, 'A:X').conditions.length, 0);
});

test('Félix : les revenants ont autant de dés d\'attaque qu\'ils sont en jeu, à portée ou non', () => {
  let s = battle(['Félix'], { 'A:Félix': [5, 5], 'B:E': [9, 9] });
  s.pe.A = 20;
  s = act(s, 'A:Félix');
  s = use(s, 'Félix', 'Levée des morts');
  const revs = () => s.heroes.filter((m) => m.minion === 'revenant' && m.alive);
  assert.deepEqual(revs().map((m) => m.stats.ATT), [3, 3, 3]);
  // Un revenant tombe : les deux autres n'ont plus que 2 dés, puis 1 pour le dernier.
  s = end(s);
  s = act(s, 'B:E');
  Object.assign(E(s), { x: revs()[0].x + 1, y: revs()[0].y });
  const first = revs()[0].id;
  s = applyAction(s, { type: 'MELEE', targetId: first }, dice(6, 6, 1));
  assert.ok(!getHero(s, first).alive);
  assert.deepEqual(revs().map((m) => m.stats.ATT), [2, 2]);
  // Félix en relève un : ils sont de nouveau trois.
  s = nextTdj(s);
  if (s.currentPlayer === 'B') s = end(act(s, 'B:F'));
  s = act(s, 'A:Félix');
  s = use(s, 'Félix', 'Levée des morts');
  assert.deepEqual(revs().map((m) => m.stats.ATT), [3, 3, 3]);
});

test('Félix : dès qu\'un revenant frappe, tous ont joué leur attaque, et il frappe avec les dés de la meute', () => {
  let s = battle(['Félix'], { 'A:Félix': [5, 5], 'B:E': [6, 5] });
  s.pe.A = 20;
  s = act(s, 'A:Félix');
  s = use(s, 'Félix', 'Levée des morts');
  const revs = () => s.heroes.filter((m) => m.minion === 'revenant' && m.alive);
  // Un seul revenant garde la cible à portée : les deux autres sont loin.
  const [a, b, c] = revs();
  Object.assign(a, { x: 7, y: 5 }); Object.assign(b, { x: 1, y: 1 }); Object.assign(c, { x: 1, y: 2 });
  const pv = E(s).pv;
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1, 6, 6, 6));
  assert.equal(E(s).pv, pv - 3, 'un seul frappe, avec 3 dés');
  assert.ok(revs().every((m) => m.hitTdj === s.tdj), 'les trois sont marqués comme ayant frappé');
});

test('Félix : une invocation rappelée après que son genre a frappé ce tour ne frappe pas', () => {
  let s = battle(['Félix'], { 'A:Félix': [5, 5], 'B:E': [6, 5] }, { PV: 60 });
  s.pe.A = 30;
  s = act(s, 'A:Félix');
  s = use(s, 'Félix', 'Goule', { cell: { x: 6, y: 4 } });
  const goule = () => s.heroes.find((m) => m.minion === 'goule' && m.alive);
  s = applyAction(s, { type: 'MINION_ATTACK', minionId: goule().id, targetId: 'B:E' }, dice(1));
  // La goule tombe, Félix en rappelle une : elle a déjà « frappé » ce tour de jeu.
  goule().alive = false;
  getHero(s, 'A:Félix').skillsUsed = [];
  s = use(s, 'Félix', 'Goule', { cell: { x: 6, y: 4 } });
  assert.equal(goule().hitTdj, s.tdj);
  assert.deepEqual(minionTargets(s, goule().id), []);
  // Les revenants n'ont pas frappé : ceux qu'il lève peuvent encore le faire.
  s = use(s, 'Félix', 'Levée des morts');
  assert.ok(s.heroes.filter((m) => m.minion === 'revenant').every((m) => m.hitTdj !== s.tdj));
  // Au tour de jeu suivant, la goule retrouve son attaque.
  s = nextTdj(s);
  assert.notEqual(goule().hitTdj, s.tdj);
});
