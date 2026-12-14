import test from 'node:test';
import assert from 'node:assert/strict';
import herosData from '../data/HerosData.json' with { type: 'json' };
import { createGame, applyAction, getHero, skillTargets, skillBlocker, effStat } from './game.js';
import { hasCondition, blockedCells } from './core.js';
import { key } from './grid.js';
import { afterMove } from './skills.js';
import { moonOf, starLinks, starDefense, starAttack, sheltered } from './kosmo.js';

const byName = (n) => herosData.HerosData.find((h) => h.nom === n);
const INIT = { A: [6, 6], B: [1, 1], winner: 'A', rerolls: 0, ties: [] };
const KOSMO = ['Vega', 'Altaïr', 'Rigel', 'Sirius', 'Mira', 'Deneb', 'Algol'];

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
    assert.equal(raw.competences.length, 5, nom);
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

test('Lune croissante : poser son étoile ne coûte rien', () => {
  let s = battle(['Vega', 'Rigel', 'Sirius'], 'Rigel', { 'A:Rigel': [5, 5] }, 2);
  s = use(s, 'Rigel', 'Étoile d\'Orion', { cell: { x: 5, y: 6 } });
  assert.equal(s.pe.A, 10);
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

test('Algol : Trou noir aspire, blesse et détruit l\'étoile', () => {
  let s = star(battle(['Algol', 'Rigel', 'Sirius'], 'Algol', { 'A:Algol': [5, 5], 'B:Thorak': [9, 5] }), 'Algol', 7, 5);
  const pv = life(s, 'B:Thorak');
  s = use(s, 'Algol', 'Trou noir', { cell: { x: 7, y: 5 } });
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

test('Trait croisé : les malus des deux étoiles, 1 PV rendu à leurs poseurs, une fois par tour de jeu', () => {
  let s = battle(['Vega', 'Rigel', 'Sirius'], 'Vega', { 'A:Vega': [0, 9], 'A:Rigel': [0, 10], 'B:Thorak': [6, 4] });
  s = star(star(s, 'Vega', 4, 6, 0), 'Rigel', 8, 6, 1);
  getHero(s, 'A:Vega').pv = 5; getHero(s, 'A:Rigel').pv = 5;
  const t = getHero(s, 'B:Thorak'), def = effStat(t, 'DEF'), mouv = effStat(t, 'MOUV');
  afterMove(s, t, [{ x: 6, y: 5 }, { x: 6, y: 6 }, { x: 6, y: 7 }], () => 0.5);
  assert.equal(effStat(t, 'DEF'), def - 1);
  assert.equal(effStat(t, 'MOUV'), mouv - 1);
  assert.deepEqual([getHero(s, 'A:Vega').pv, getHero(s, 'A:Rigel').pv], [6, 6]);
  afterMove(s, t, [{ x: 6, y: 6 }], () => 0.5);
  assert.equal(effStat(t, 'DEF'), def - 1);
  assert.equal(getHero(s, 'A:Vega').pv, 6);
  // Un allié des Kosmo ne subit rien.
  const v = getHero(s, 'A:Vega'), d2 = effStat(v, 'DEF');
  afterMove(s, v, [{ x: 6, y: 6 }], () => 0.5);
  assert.equal(effStat(v, 'DEF'), d2);
});
