import test from 'node:test';
import assert from 'node:assert/strict';
import herosData from '../data/HerosData.json' with { type: 'json' };
import { createGame, applyAction, getHero, skillTargets, skillBlocker, effStat, startTdj, rangedTargets, moveOptions, meleeTargets, actionRangeCells } from './game.js';
import { hasCondition, blockedCells, addCondition } from './core.js';
import { key } from './grid.js';
import { afterMove } from './skills.js';
import { moonOf, starLinks, starDefense, starAttack, sheltered, syncStarAura, horizonMalus, holesOf } from './kosmo.js';

const byName = (n) => herosData.HerosData.find((h) => h.nom === n);
const INIT = { A: [6, 6], B: [1, 1], winner: 'A', rerolls: 0, ties: [] };
const KOSMO = ['Vega', 'Altaïr', 'Rigel', 'Sirius', 'Mira', 'Deneb', 'Algol', 'Wezen'];

/** `team` (trois Kosmo) contre Brumin, Thorak et Faria, sur un plateau nu ; `active` joue, tout éveillé. */
function battle(team, active, pos, tdj = 1) {
  let s = createGame({ teamA: team.map(byName), teamB: ['Brumin', 'Thorak', 'Faria'].map(byName), initiative: INIT, firstPlayer: 'A' });
  s = structuredClone(s);
  s.map = { ...s.map, obstacles: [], portals: [], bases: [] };
  const far = { 'B:Brumin': [15, 15], 'B:Thorak': [15, 13], 'B:Faria': [13, 15] };
  s.heroes.forEach((h, i) => { const [x, y] = pos[h.id] ?? far[h.id] ?? [0, i]; Object.assign(h, { x, y, placed: true, tdjStart: { x, y } }); });
  Object.assign(s, { phase: 'BATTLE', currentPlayer: 'A', activeHeroId: `A:${active}`, pe: { A: 10, B: 10 }, tdj });
  for (const h of s.heroes) h.unlocked = h.competences.map((_, i) => i);
  return s;
}
const star = (s, nom, x, y, seq = 0) => { s.stars = [...(s.stars ?? []), { id: `st-${nom}-${seq}`, x, y, owner: `A:${nom}`, team: 'A', nom, tdj: 0, seq }]; return s; };
const use = (s, hero, nom, extra, rng = () => 0.5) => applyAction(s, { type: 'USE_SKILL', index: byName(hero).competences.findIndex((c) => c.nom === nom), ...extra }, rng);
const at = (s, id) => { const h = getHero(s, id); return [h.x, h.y]; };
const life = (s, id) => { const h = getHero(s, id); return h.pv + h.arm; };

test('Kosmo : sept héros sans corps à corps, avec le passif lunaire', () => {
  const s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', {});
  for (const nom of KOSMO) {
    const raw = byName(nom);
    assert.equal(raw.faction, 'kosmo');
    assert.equal(raw.stats.ATT, 0, nom);
    assert.equal(raw.competences.length, nom === 'Sirius' ? 6 : 5, nom);
  }
  assert.ok(getHero(s, 'A:Vega').passives.includes('sansArme') && getHero(s, 'A:Vega').passives.includes('pouvoirLunaire'));
});

test('La lune : quatre phases dans l\'ordre, une par tour de jeu, et rien sans Kosmo', () => {
  const s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', {});
  assert.deepEqual([1, 2, 3, 4, 5].map((t) => moonOf(s, t).id), ['nouvelle', 'croissante', 'pleine', 'decroissante', 'nouvelle']);
  s.heroes.forEach((h) => { h.faction = 'nain'; });
  assert.equal(moonOf(s, 1), null);
});

test('Étoiles : une par héros, deux pour Vega ; alignées à 4 cases elles se relient, et abritent', () => {
  let s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'A:Vega': [5, 5] });
  s = use(s, 'Vega', 'Étoile de la Lyre', { cell: { x: 5, y: 6 } });
  s = use(s, 'Vega', 'Étoile de la Lyre', { cell: { x: 5, y: 8 } });
  assert.equal(s.stars.length, 2);
  assert.equal(s.pe.A, 8);
  assert.match(skillBlocker(s, getHero(s, 'A:Vega'), 1), /Déjà utilisée/);
  assert.equal(starLinks(s, 'A').length, 1);
  assert.deepEqual(starLinks(s, 'A')[0].cells.map((c) => [c.x, c.y]), [[5, 6], [5, 7], [5, 8]]);
  // Sur le trait : +1D en défense ; à côté : rien.
  Object.assign(getHero(s, 'A:Vega'), { x: 5, y: 7 });
  assert.ok(sheltered(s, getHero(s, 'A:Vega')));
  assert.equal(starDefense(s, getHero(s, 'A:Vega')), 1);
  Object.assign(getHero(s, 'A:Vega'), { x: 4, y: 7 });
  assert.equal(starDefense(s, getHero(s, 'A:Vega')), 0);
  // Rigel n'en a qu'une : la nouvelle remplace l'ancienne.
  let r = battle(['Vega', 'Rigel', 'Sirius'], 'Rigel', { 'A:Rigel': [5, 5] });
  r = star(r, 'Rigel', 9, 9);
  r = use(r, 'Rigel', 'Étoile d\'Orion', { cell: { x: 5, y: 6 } });
  assert.deepEqual(r.stars.map((o) => [o.x, o.y]), [[5, 6]]);
});

test('Yeux de nuit : aucun Kosmo n\'est aveuglé, les autres états prennent, et l\'adversaire reste aveuglable', () => {
  for (const nom of KOSMO) {
    const s = battle([nom, ...KOSMO.filter((n) => n !== nom).slice(0, 2)], nom, {});
    const h = getHero(s, `A:${nom}`);
    addCondition(s, h, 'Aveuglement');
    assert.equal(hasCondition(h, 'Aveuglement'), false, nom);
  }
  const s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', {});
  addCondition(s, getHero(s, 'A:Vega'), 'Immobilisation');
  assert.equal(hasCondition(getHero(s, 'A:Vega'), 'Immobilisation'), true);
  addCondition(s, getHero(s, 'B:Thorak'), 'Aveuglement');
  assert.equal(hasCondition(getHero(s, 'B:Thorak'), 'Aveuglement'), true);
});

test('Lune décroissante : +1 PE pour l\'armée des Kosmo ce tour de jeu, pas pour l\'adversaire', () => {
  const s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', {}, 3);
  assert.equal(moonOf(s, 4).id, 'decroissante');
  startTdj(s);
  assert.equal(s.tdj, 4);
  assert.deepEqual(s.pe, { A: 11, B: 10 });
  startTdj(s);
  assert.deepEqual(s.pe, { A: 10, B: 10 });
});

test('Lune croissante : poser son étoile ne coûte rien', () => {
  let s = battle(['Vega', 'Rigel', 'Sirius'], 'Rigel', { 'A:Rigel': [5, 5] }, 2);
  s = use(s, 'Rigel', 'Étoile d\'Orion', { cell: { x: 5, y: 6 } });
  assert.equal(s.pe.A, 10);
});

test('Lune croissante : l\'étoile se pose même sans aucun PE', () => {
  let s = battle(['Vega', 'Rigel', 'Sirius'], 'Rigel', { 'A:Rigel': [5, 5] }, 2);
  s.pe.A = 0;
  const rigel = getHero(s, 'A:Rigel'), index = rigel.competences.findIndex((c) => c.nom === 'Étoile d\'Orion');
  assert.equal(skillBlocker(s, rigel, index), null);
  s = use(s, 'Rigel', 'Étoile d\'Orion', { cell: { x: 5, y: 6 } });
  assert.equal(s.stars.length, 1);
  assert.equal(s.pe.A, 0);
});

test('Un ennemi qui termine son déplacement sur une étoile l\'éteint ; poussé dessus, non', () => {
  const s = star(battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'B:Thorak': [5, 6] }), 'Rigel', 5, 6);
  const t = getHero(s, 'B:Thorak');
  afterMove(s, t, [{ x: 5, y: 6 }], () => 0.5);
  assert.equal(s.stars.length, 1);
  s.activeHeroId = 'B:Thorak';
  afterMove(s, t, [{ x: 5, y: 6 }], () => 0.5);
  assert.equal(s.stars.length, 0);
});

test('Nouvelle lune : un Kosmo ne peut pas être visé à plus de 4 cases', () => {
  const s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'A:Vega': [5, 5], 'A:Rigel': [5, 11], 'A:Sirius': [0, 0], 'B:Faria': [5, 7] });
  Object.assign(s, { currentPlayer: 'B', activeHeroId: 'B:Faria' });
  const faria = getHero(s, 'B:Faria');
  const i = faria.competences.findIndex((_, k) => !skillBlocker(s, faria, k) && skillTargets(s, faria, k).includes('A:Vega'));
  if (i >= 0) {
    Object.assign(getHero(s, 'A:Vega'), { x: 5, y: 1 });
    assert.ok(!skillTargets(s, faria, i).includes('A:Vega'));
    s.tdj = 2;
    assert.ok(skillTargets(s, faria, i).includes('A:Vega') || effStat(faria, 'DIST') < 6);
  }
});

test('Pleine lune et Constellation : des dés en plus près d\'une étoile', () => {
  let s = star(battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'A:Vega': [5, 5], 'B:Thorak': [7, 6] }, 3), 'Vega', 5, 6);
  const v = getHero(s, 'A:Vega');
  assert.equal(starAttack(s, v, 'ranged'), 1);
  s = use(s, 'Vega', 'Constellation', {});
  assert.equal(starAttack(s, getHero(s, 'A:Vega'), 'ranged'), 2);
  // L'allié près de l'étoile défend mieux, l'ennemi près de l'étoile moins bien ; encore au tour suivant, plus après.
  Object.assign(getHero(s, 'B:Thorak'), { x: 6, y: 7 });
  assert.equal(starDefense(s, getHero(s, 'B:Thorak')), -1);
  assert.equal(starDefense(s, getHero(s, 'A:Vega')), 1);
  s.tdj = 5;
  assert.equal(starDefense(s, getHero(s, 'B:Thorak')), 0);
});

test('Trait de lumière : le trait devient un mur pour les ennemis seulement', () => {
  let s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'A:Vega': [5, 5] });
  s = star(star(s, 'Vega', 5, 6, 0), 'Rigel', 5, 9, 1);
  s = use(s, 'Vega', 'Trait de lumière', { cell: { x: 5, y: 7 } });
  assert.ok(blockedCells(s, 'B:Thorak').has(key(5, 8)));
  assert.ok(!blockedCells(s, 'A:Rigel').has(key(5, 8)));
  s.tdj = 2;
  assert.ok(!blockedCells(s, 'B:Thorak').has(key(5, 8)));
});

test('Compas : l\'étoile la plus proche vient sur la case choisie', () => {
  let s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'A:Vega': [5, 5] });
  s = star(star(s, 'Vega', 5, 6, 0), 'Rigel', 12, 12, 1);
  s = use(s, 'Vega', 'Compas', { cell: { x: 7, y: 6 } });
  assert.deepEqual(s.stars.map((o) => [o.x, o.y]), [[7, 6], [12, 12]]);
});

test('Rigel : Attraction tire, Répulsion repousse et blesse contre un obstacle, Effondrement fige', () => {
  const base = () => star(battle(['Vega', 'Rigel', 'Sirius'], 'Rigel', { 'A:Rigel': [5, 5], 'B:Thorak': [8, 7], 'B:Faria': [7, 5], 'B:Brumin': [9, 5] }), 'Rigel', 6, 7);
  let s = use(base(), 'Rigel', 'Attraction', { cell: { x: 6, y: 7 } });
  assert.deepEqual(at(s, 'B:Thorak'), [7, 7]);
  // Répulsion : Thorak, libre, recule de 2 ; Faria, adossée à Brumin, n'en fait qu'une et perd 1 PV.
  s = base();
  Object.assign(getHero(s, 'B:Faria'), { x: 7, y: 7 }); Object.assign(getHero(s, 'B:Thorak'), { x: 6, y: 9 }); Object.assign(getHero(s, 'B:Brumin'), { x: 9, y: 7 });
  const before = life(s, 'B:Faria');
  s = use(s, 'Rigel', 'Répulsion', { cell: { x: 6, y: 7 } });
  assert.deepEqual(at(s, 'B:Thorak'), [6, 11]);
  assert.deepEqual(at(s, 'B:Faria'), [8, 7]);
  assert.equal(life(s, 'B:Faria'), before - 1);
  s = base();
  Object.assign(getHero(s, 'B:Thorak'), { x: 7, y: 8 });
  const pv = life(s, 'B:Thorak');
  s = use(s, 'Rigel', 'Effondrement', { cell: { x: 6, y: 7 } });
  assert.equal(life(s, 'B:Thorak'), pv - 3);
  assert.ok(hasCondition(getHero(s, 'B:Thorak'), 'Immobilisation'));
});

test('Sirius : Portail d\'une étoile à l\'autre, jamais au contact d\'un ennemi ; Conjonction échange deux héros', () => {
  const base = () => star(star(battle(['Vega', 'Rigel', 'Sirius'], 'Sirius', { 'A:Sirius': [5, 5], 'A:Vega': [4, 4], 'A:Rigel': [0, 0], 'B:Thorak': [9, 9] }), 'Sirius', 5, 4, 0), 'Vega', 9, 8, 1);
  let s = base();
  s = use(s, 'Sirius', 'Portail', { targetId: 'A:Sirius', cell2: { x: 9, y: 7 } });
  assert.deepEqual(at(s, 'A:Sirius'), [9, 7]);
  assert.equal(getHero(s, 'A:Sirius').ferried, s.tdj);
  s = base();
  Object.assign(getHero(s, 'B:Faria'), { x: 6, y: 6 });
  const sirius = getHero(s, 'A:Sirius');
  assert.ok(!skillTargets(s, sirius, 2).includes('A:Sirius'));
  // Conjonction : Sirius (étoile du haut) et Thorak (étoile du bas) changent de place ; pas avec un porteur de bannière.
  s = base();
  s = use(s, 'Sirius', 'Conjonction', { targetIds: ['A:Vega', 'B:Thorak'] });
  assert.deepEqual([at(s, 'A:Vega'), at(s, 'B:Thorak')], [[9, 9], [4, 4]]);
  s = base();
  getHero(s, 'B:Thorak').banner = 'A';
  assert.ok(!skillTargets(s, getHero(s, 'A:Sirius'), 3).includes('B:Thorak'));
});

test('Mira : Pleine lune force la phase et blesse près des étoiles', () => {
  let s = star(battle(['Mira', 'Rigel', 'Sirius'], 'Mira', { 'A:Mira': [5, 5], 'B:Thorak': [8, 8] }), 'Mira', 7, 7);
  const pv = life(s, 'B:Thorak');
  s = use(s, 'Mira', 'Pleine lune', {});
  assert.equal(moonOf(s).id, 'pleine');
  assert.equal(life(s, 'B:Thorak'), pv - 2);
  s.tdj = 2;
  assert.equal(moonOf(s).id, 'croissante');
});

test('Deneb : Filante la porte d\'une étoile à l\'autre et blesse le long du trait', () => {
  let s = battle(['Deneb', 'Rigel', 'Sirius'], 'Deneb', { 'A:Deneb': [5, 5], 'B:Thorak': [6, 7] });
  s = star(star(s, 'Deneb', 5, 6, 0), 'Rigel', 5, 9, 1);
  const pv = life(s, 'B:Thorak');
  s = use(s, 'Deneb', 'Filante', { cell: { x: 5, y: 9 } });
  assert.deepEqual(at(s, 'A:Deneb'), [5, 9]);
  assert.equal(life(s, 'B:Thorak'), pv - 1);
  assert.equal(getHero(s, 'A:Deneb').wake, true);
});

test('Algol : Implosion aspire, blesse et détruit l\'étoile', () => {
  let s = star(battle(['Algol', 'Rigel', 'Sirius'], 'Algol', { 'A:Algol': [5, 5], 'B:Thorak': [9, 5] }), 'Algol', 7, 5);
  const pv = life(s, 'B:Thorak');
  s = use(s, 'Algol', 'Implosion', { cell: { x: 7, y: 5 } });
  assert.equal(life(s, 'B:Thorak'), pv - 3);
  assert.equal(s.stars.length, 0);
});

test('Repères d\'écran : Abrité sur l\'étoile, Pleine lune à côté, plus rien une fois parti', () => {
  let s = battle(['Vega', 'Rigel', 'Sirius'], 'Rigel', { 'A:Rigel': [5, 5], 'A:Vega': [9, 9] }, 3);
  s = use(s, 'Rigel', 'Étoile d\'Orion', { cell: { x: 5, y: 6 } });
  assert.equal(getHero(s, 'A:Rigel').starShelter, undefined);
  assert.equal(getHero(s, 'A:Rigel').starMoon, 'pleine');
  assert.equal(getHero(s, 'A:Vega').starMoon, undefined);
  s = applyAction(s, { type: 'MOVE', x: 5, y: 6, path: [{ x: 5, y: 6 }] }, () => 0.5);
  assert.equal(getHero(s, 'A:Rigel').starShelter, true);
});

test('Trait franchi : −1 PV pour l\'ennemi, une fois par tour de jeu, rien pour les Kosmo', () => {
  const s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'A:Vega': [0, 9], 'A:Rigel': [0, 10], 'B:Thorak': [6, 4] });
  star(star(s, 'Vega', 4, 6, 0), 'Rigel', 8, 6, 1);
  getHero(s, 'A:Vega').pv = 5; getHero(s, 'A:Rigel').pv = 5;
  const t = getHero(s, 'B:Thorak'), before = life(s, 'B:Thorak'), def = effStat(t, 'DEF');
  afterMove(s, t, [{ x: 6, y: 5 }, { x: 6, y: 6 }, { x: 6, y: 7 }], () => 0.5);
  assert.equal(life(s, 'B:Thorak'), before - 1);
  assert.equal(effStat(t, 'DEF'), def, 'plus de malus propre à une étoile');
  assert.deepEqual([getHero(s, 'A:Vega').pv, getHero(s, 'A:Rigel').pv], [5, 5], 'les poseurs ne regagnent rien');
  // S'arrêter sur le trait dans le même tour de jeu ne coûte plus rien ; au tour suivant, si.
  afterMove(s, t, [{ x: 6, y: 6 }], () => 0.5);
  assert.equal(life(s, 'B:Thorak'), before - 1);
  s.tdj += 1;
  Object.assign(t, { x: 6, y: 6 });
  afterMove(s, t, [{ x: 6, y: 6 }], () => 0.5);
  assert.equal(life(s, 'B:Thorak'), before - 2);
  // Un Kosmo franchit ses traits sans rien subir.
  const v = getHero(s, 'A:Vega'), pv = life(s, 'A:Vega');
  afterMove(s, v, [{ x: 6, y: 6 }], () => 0.5);
  assert.equal(life(s, 'A:Vega'), pv);
});

test('Ciel étoilé : une étoile le mouvement, deux le sort, trois l\'attaque, dans la zone seulement', () => {
  const s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'A:Vega': [4, 7], 'A:Rigel': [0, 10], 'A:Sirius': [0, 12], 'B:Thorak': [5, 5], 'B:Faria': [6, 7] });
  const v = getHero(s, 'A:Vega'), t = getHero(s, 'B:Thorak'), f = getHero(s, 'B:Faria'), r = getHero(s, 'A:Rigel');
  const base = (h) => ['MOUV', 'DIST', 'ATT', 'TIR', 'SORT'].map((k) => effStat(h, k));
  const v0 = base(v), t0 = base(t), f0 = base(f), r0 = base(r);
  const delta = (h, b) => base(h).map((n, i) => n - b[i]);
  // Une étoile en (4, 6) : Vega et Thorak sont dans son carré de 3 × 3, Faria non.
  star(s, 'Vega', 4, 6, 0); syncStarAura(s);
  assert.deepEqual(delta(v, v0), [1, 0, 0, 0, 0]);
  assert.deepEqual(delta(t, t0), [-1, 0, 0, 0, 0]);
  assert.deepEqual(delta(f, f0), [0, 0, 0, 0, 0]);
  // Deux étoiles : le trait (4, 6)–(8, 6) passe à une case de Faria. Les dés de sort s'ajoutent, la portée ne bouge pas.
  star(s, 'Rigel', 8, 6, 1); syncStarAura(s);
  assert.deepEqual(delta(v, v0), [1, 0, 0, 0, 1]);
  assert.deepEqual(delta(f, f0), [-1, 0, 0, 0, f0[4] > 0 ? -1 : 0]);
  // Trois étoiles : l'attaque, pour tous les types que le héros a.
  star(s, 'Sirius', 4, 9, 2); syncStarAura(s);
  assert.equal(effStat(t, 'ATT'), t0[2] - 1);
  assert.equal(effStat(f, 'TIR'), Math.max(0, f0[3] - 1));
  assert.equal(effStat(v, 'TIR') + effStat(v, 'SORT'), v0[3] + v0[4] + (v0[3] > 0 ? 1 : 0) + 1);
  // Hors de la zone, rien ; et tout disparaît avec les étoiles.
  assert.deepEqual(delta(r, r0), [0, 0, 0, 0, 0]);
  s.stars = []; syncStarAura(s);
  assert.deepEqual(delta(t, t0), [0, 0, 0, 0, 0]);
  assert.deepEqual(delta(v, v0), [0, 0, 0, 0, 0]);
});

test('Verrière des constellations : la pluie de météorites et la Protection étoilée', async () => {
  const { DRAFT_ARENAS } = await import('./maps.js');
  const { meteorZones } = await import('./game.js');
  const map = DRAFT_ARENAS.kosmo;
  assert.equal(map.width, 18);
  // Trois zones de 3 × 3, sans chevauchement, quel que soit le tirage.
  for (let seed = 0; seed < 50; seed++) {
    let n = seed * 7919 + 1;
    const rng = () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;
    const zones = meteorZones(map, rng);
    assert.equal(zones.length, 3);
    assert.equal(new Set(zones.flat().map((c) => `${c.x},${c.y}`)).size, 27);
    assert.ok(zones.flat().every((c) => c.x >= 0 && c.y >= 0 && c.x < 18 && c.y < 18));
  }

  // Tirage à 0 : les météorites tombent en (0,0), (3,0) et (6,0), chacune sur 3 × 3.
  const setup = (withStar) => {
    let s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'A:Vega': [2, 0], 'A:Rigel': [9, 9], 'B:Brumin': [0, 1] }, 2);
    s.map = { ...s.map, width: 18, height: 18, meteors: true };
    s.stormPending = true;
    if (withStar) star(s, 'Rigel', 5, 1);
    return s;
  };
  const before = setup(true);
  let s = applyAction(before, { type: 'ICE_STORM' }, () => 0);
  assert.equal(life(s, 'A:Vega'), life(before, 'A:Vega'), 'étoile touchée : Vega ne subit rien');
  assert.ok(!hasCondition(getHero(s, 'A:Vega'), 'Aveuglement'));
  assert.equal(life(s, 'B:Brumin'), life(before, 'B:Brumin') - 1, 'les autres factions subissent quand même');
  assert.ok(hasCondition(getHero(s, 'B:Brumin'), 'Aveuglement'));
  assert.equal(life(s, 'A:Rigel'), life(before, 'A:Rigel'), 'hors zone : rien');
  assert.ok(!s.stormPending);
  s = applyAction(setup(false), { type: 'ICE_STORM' }, () => 0);
  assert.equal(life(s, 'A:Vega'), life(before, 'A:Vega') - 1, 'aucune étoile touchée : les Kosmo perdent le PV comme les autres');
  assert.ok(!hasCondition(getHero(s, 'A:Vega'), 'Aveuglement'), 'mais Yeux de nuit : jamais aveuglés');
});

// --- Wezen, l'étoile effondrée ---
const hole = (s, x, y) => { star(s, 'Wezen', x, y); s.stars[s.stars.length - 1].hole = true; return s; };

test('Wezen : Singularité pose un trou noir, qui compte comme une étoile et se relie aux autres', () => {
  let s = star(battle(['Wezen', 'Vega', 'Rigel'], 'Wezen', { 'A:Wezen': [5, 5] }), 'Vega', 9, 5);
  s = use(s, 'Wezen', 'Singularité', { cell: { x: 5, y: 7 } });
  assert.equal(holesOf(s, 'A').length, 1);
  assert.equal(starLinks(s, 'A').length, 1, 'un trait entre le trou noir et l\'étoile de Vega');
  // Un seul en jeu : le nouveau remplace l'ancien.
  getHero(s, 'A:Wezen').skillsUsed = [];
  s = use(s, 'Wezen', 'Singularité', { cell: { x: 5, y: 3 } });
  assert.deepEqual(holesOf(s, 'A').map((o) => [o.x, o.y]), [[5, 3]]);
});

test('Wezen : l\'ennemi qui éteint son trou noir y perd 2 PV', () => {
  const s = hole(battle(['Wezen', 'Vega', 'Rigel'], 'Wezen', { 'B:Thorak': [5, 6] }), 5, 6);
  const t = getHero(s, 'B:Thorak'), before = life(s, 'B:Thorak');
  s.activeHeroId = 'B:Thorak';
  afterMove(s, t, [{ x: 5, y: 6 }], () => 0.5);
  assert.equal(s.stars.length, 0);
  assert.equal(life(s, 'B:Thorak'), before - 2);
});

test('Wezen : Horizon retire un dé au tir dont la ligne passe par le carré du trou noir, pas aux autres', () => {
  const s = hole(battle(['Wezen', 'Vega', 'Rigel'], 'Wezen', { 'A:Wezen': [5, 0], 'A:Vega': [5, 9], 'B:Faria': [5, 3] }), 5, 6);
  const faria = getHero(s, 'B:Faria');
  assert.equal(horizonMalus(s, faria, getHero(s, 'A:Vega')), 1, 'la ligne traverse le trou noir');
  assert.equal(horizonMalus(s, faria, getHero(s, 'A:Wezen')), 0, 'la ligne s\'en éloigne');
  // Les Kosmo, eux, tirent à travers leur propre trou noir sans rien perdre.
  assert.equal(horizonMalus(s, getHero(s, 'A:Vega'), faria), 0);
});

test('Wezen : Absorption retire les bonus du moment et lui rend 1 PV ; sans bonus, rien', () => {
  let s = battle(['Wezen', 'Vega', 'Rigel'], 'Wezen', { 'A:Wezen': [5, 5], 'B:Thorak': [5, 8] });
  const w = getHero(s, 'A:Wezen'); w.pv -= 3;
  const t = getHero(s, 'B:Thorak');
  t.mods.push({ stat: 'ATT', v: 1, until: 'tdj', src: 'test' }, { stat: 'MOUV', v: -2, until: 'tdj', src: 'test' }, { stat: 'DEF', v: 1, until: 'partie', src: 'bannière' });
  const pv = w.pv;
  s = use(s, 'Wezen', 'Absorption', { targetId: 'B:Thorak' });
  const mods = getHero(s, 'B:Thorak').mods.filter((m) => m.src === 'test' || m.src === 'bannière');
  assert.deepEqual(mods.map((m) => m.stat).sort(), ['DEF', 'MOUV'], 'le malus et le bonus de partie restent');
  assert.equal(getHero(s, 'A:Wezen').pv, pv + 1);
  // Plus rien à prendre : pas de soin.
  getHero(s, 'A:Wezen').skillsUsed = [];
  s = use(s, 'Wezen', 'Absorption', { targetId: 'B:Thorak' });
  assert.equal(getHero(s, 'A:Wezen').pv, pv + 1);
});

test('Wezen : Lentille laisse un Kosmo tirer depuis le trou noir, ce tour de jeu seulement', () => {
  let s = hole(battle(['Wezen', 'Altaïr', 'Rigel'], 'Wezen', { 'A:Wezen': [2, 2], 'A:Altaïr': [0, 5], 'B:Thorak': [14, 5] }), 10, 5);
  assert.ok(skillBlocker(hole(battle(['Wezen', 'Altaïr', 'Rigel'], 'Wezen', {}), 1, 1) && s, getHero(s, 'A:Wezen'), 3) == null);
  s = use(s, 'Wezen', 'Lentille', {});
  s.activeHeroId = 'A:Altaïr';
  assert.ok(rangedTargets(s).some((e) => e.id === 'B:Thorak'), 'trop loin d\'Altaïr, mais à portée du trou noir');
  // Deux boutons : le tir classique ne voit pas Thorak, le Tir courbe (depuis le trou noir) le voit.
  assert.ok(!rangedTargets(s, 'self').some((e) => e.id === 'B:Thorak'));
  assert.ok(rangedTargets(s, 'lens').some((e) => e.id === 'B:Thorak'));
  assert.ok(actionRangeCells(s, 'ranged', 'lens').some((c) => c.x === 14 && c.y === 5 && c.los));
  assert.ok(!actionRangeCells(s, 'ranged', 'self').some((c) => c.x === 14 && c.y === 5));
  assert.ok(!actionRangeCells(s, 'ranged', 'lens').some((c) => c.x === 2 && c.y === 5), 'la portée du trou noir, pas celle d\'Altaïr');
  s.tdj += 1;
  assert.equal(rangedTargets(s, 'lens').length, 0);
  assert.ok(!rangedTargets(s).some((e) => e.id === 'B:Thorak'));
});

test('Wezen : Lentille et Point de non-retour demandent son trou noir en jeu', () => {
  const s = battle(['Wezen', 'Vega', 'Rigel'], 'Wezen', {});
  const w = getHero(s, 'A:Wezen');
  assert.match(skillBlocker(s, w, 3), /trou noir/);
  assert.match(skillBlocker(s, w, 4), /trou noir/);
});

test('Wezen : Point de non-retour retient l\'ennemi dans le carré du trou noir et lui coûte 1 PV à son activation', () => {
  let s = hole(battle(['Wezen', 'Vega', 'Rigel'], 'Wezen', { 'A:Wezen': [2, 2], 'B:Thorak': [8, 8], 'B:Faria': [12, 12] }), 8, 7);
  s = use(s, 'Wezen', 'Point de non-retour', {});
  const before = life(s, 'B:Thorak');
  Object.assign(s, { currentPlayer: 'B', activeHeroId: null });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Thorak' }, () => 0.5);
  assert.equal(life(s, 'B:Thorak'), before - 1);
  const cells = [...moveOptions(s).keys()].map((k) => k.split(',').map(Number));
  assert.ok(cells.length > 0);
  assert.ok(cells.every(([x, y]) => Math.max(Math.abs(x - 8), Math.abs(y - 7)) <= 1), 'aucune case hors du carré de 3 × 3');
  // Hors du carré, un ennemi bouge librement.
  s.activeHeroId = null;
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Faria' }, () => 0.5);
  assert.ok([...moveOptions(s).keys()].length > 9);
});

test('Kosmo : chacun a une attaque à distance (tir ou magie), aucun n\'a de corps à corps', () => {
  for (const nom of KOSMO) {
    const s = battle([nom, ...KOSMO.filter((n) => n !== nom).slice(0, 2)], nom, { [`A:${nom}`]: [5, 5], 'B:Thorak': [5, 7] });
    assert.ok(rangedTargets(s).some((e) => e.id === 'B:Thorak'), `${nom} doit pouvoir attaquer à distance`);
    Object.assign(getHero(s, 'B:Thorak'), { x: 5, y: 6 });
    assert.equal(meleeTargets(s).length, 0, `${nom} n'a pas de corps à corps`);
  }
});

test('Altaïr : Ricochet, sans cible ni portée, tire une fois sur chaque ennemi à 2 cases d\'une étoile alliée', () => {
  // Deux étoiles loin d'Altaïr et loin l'une de l'autre. Thorak est à 2 cases des deux, Faria à 2 d'une seule, Brumin à 3.
  const base = () => star(star(battle(['Vega', 'Altaïr', 'Sirius'], 'Altaïr', { 'A:Altaïr': [0, 15], 'B:Thorak': [12, 4], 'B:Faria': [8, 2], 'B:Brumin': [15, 7] }), 'Vega', 10, 4, 0), 'Sirius', 12, 2, 1);
  let s = base();
  const lives = () => ['B:Thorak', 'B:Faria', 'B:Brumin'].map((id) => life(s, id));
  const before = lives(), pe = s.pe.A;
  s = use(s, 'Altaïr', 'Ricochet', {}, () => 0.99);
  assert.equal(s.pe.A, pe - 4);
  const after = lives();
  assert.ok(after[0] < before[0] && after[1] < before[1], 'les deux ennemis proches d\'une étoile sont touchés');
  assert.equal(after[2], before[2], 'à 3 cases, rien');
  // Thorak est près des deux étoiles : il ne prend pas plus qu'avec une seule (mêmes dés, un seul tir).
  let one = star(battle(['Vega', 'Altaïr', 'Sirius'], 'Altaïr', { 'A:Altaïr': [0, 15], 'B:Thorak': [12, 4], 'B:Faria': [8, 2], 'B:Brumin': [15, 7] }), 'Vega', 10, 4, 0);
  one = use(one, 'Altaïr', 'Ricochet', {}, () => 0.99);
  assert.equal(after[0], life(one, 'B:Thorak'), 'un seul tir sur Thorak');
  // Sans étoile en jeu, elle ne se lance pas.
  const none = battle(['Vega', 'Altaïr', 'Sirius'], 'Altaïr', {});
  assert.ok(skillBlocker(none, getHero(none, 'A:Altaïr'), byName('Altaïr').competences.findIndex((c) => c.nom === 'Ricochet')));
});

test('Sirius, Péage : 2 × 2 cases, -1 PV par ennemi, Épuisement une seule fois pour l\'équipe ; il fait payer qui y commence son activation', () => {
  let s = battle(['Sirius', 'Vega', 'Rigel'], 'Sirius', { 'A:Sirius': [5, 5], 'B:Brumin': [8, 5], 'B:Thorak': [9, 5] });
  const pe = s.pe.B, b0 = life(s, 'B:Brumin'), t0 = getHero(s, 'B:Thorak').pv;
  s = use(s, 'Sirius', 'Péage', { cell: { x: 8, y: 5 } });
  assert.equal(getHero(s, 'B:Thorak').pv, t0 - 1);
  assert.ok(life(s, 'B:Brumin') <= b0 - 1);
  assert.equal(s.pe.B, pe - 1, 'une seule fois -1 PE pour l\'équipe');
  assert.ok((s.glyphs ?? []).some((g) => g.toll && g.cells.length === 4));
  // Même tour : déjà payé, rien de plus.
  const again = getHero(s, 'B:Thorak').pv;
  s.currentPlayer = 'B'; s.activeHeroId = null;
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Thorak' }, () => 0.5);
  assert.equal(getHero(s, 'B:Thorak').pv, again, 'une fois par tour de jeu');
});
