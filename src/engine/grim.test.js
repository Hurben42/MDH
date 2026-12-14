import test from 'node:test';
import assert from 'node:assert/strict';
import herosData from '../data/HerosData.json' with { type: 'json' };
import { createGame, applyAction, getHero, skillTargets, effStat } from './game.js';
import { hasCondition, addCondition } from './core.js';

const byName = (n) => herosData.HerosData.find((h) => h.nom === n);
const INIT = { A: [6, 6], B: [1, 1], winner: 'A', rerolls: 0, ties: [] };
const idx = (nom) => byName('Grim').competences.findIndex((c) => c.nom === nom);
/** Dés imposés : chaque valeur (1 à 6) dans l'ordre, puis la dernière en boucle. */
const dice = (...faces) => { let i = 0; return () => (faces[Math.min(i++, faces.length - 1)] - 0.5) / 6; };

/** Grim, Virgil et Stig contre Brumin, Thorak et Faria, sur un plateau nu, Grim actif, tout éveillé. */
function battle(pos) {
  let s = createGame({ teamA: [byName('Grim'), byName('Virgil'), byName('Stig')], teamB: ['Brumin', 'Thorak', 'Faria'].map(byName), initiative: INIT, firstPlayer: 'A' });
  s = structuredClone(s);
  s.map = { ...s.map, obstacles: [], portals: [], bases: [] };
  for (const h of s.heroes) { const [x, y] = pos[h.id]; Object.assign(h, { x, y, placed: true, tdjStart: { x, y } }); }
  Object.assign(s, { phase: 'BATTLE', currentPlayer: 'A', activeHeroId: 'A:Grim', pe: { A: 10, B: 10 }, tdj: 1 });
  const o = getHero(s, 'A:Grim');
  o.unlocked = o.competences.map((_, i) => i);
  return s;
}
const POS = { 'A:Grim': [5, 5], 'A:Virgil': [5, 7], 'A:Stig': [0, 0], 'B:Brumin': [12, 12], 'B:Thorak': [8, 5], 'B:Faria': [12, 8] };
const use = (s, nom, extra, rng = () => 0.5) => applyAction(s, { type: 'USE_SKILL', index: idx(nom), ...extra }, rng);
const life = (s, id) => { const h = getHero(s, id); return h.pv + h.arm; };
const at = (s, id) => { const h = getHero(s, id); return [h.x, h.y]; };

test('Grim : la fiche, et ni aveuglement ni immobilisation', () => {
  const s = battle(POS);
  const o = getHero(s, 'A:Grim');
  assert.deepEqual([o.stats.PV, o.stats.ARM, o.stats.DEF, o.stats.MOUV, o.stats.ATT, o.stats.SORT, o.stats.DIST], [18, 0, 3, 5, 2, 5, 5]);
  addCondition(s, o, 'Aveuglement');
  addCondition(s, o, 'Immobilisation');
  addCondition(s, o, 'Poison');
  assert.ok(!hasCondition(o, 'Aveuglement') && !hasCondition(o, 'Immobilisation') && hasCondition(o, 'Poison'));
});

test('Œil d\'Urd : retour à la case du début du tour de jeu ; 2 PE sur un allié, 3 PE sur un ennemi', () => {
  let s = battle(POS);
  // Personne n'a bougé : aucune cible.
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Grim'), idx('Œil d\'Urd')), []);
  Object.assign(getHero(s, 'B:Thorak'), { x: 6, y: 5 });
  Object.assign(getHero(s, 'A:Virgil'), { x: 4, y: 5 });
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Grim'), idx('Œil d\'Urd')).sort(), ['A:Virgil', 'B:Thorak']);
  const foe = use(s, 'Œil d\'Urd', { targetId: 'B:Thorak' });
  assert.deepEqual(at(foe, 'B:Thorak'), [8, 5]);
  assert.equal(foe.pe.A, 7);
  const ally = use(s, 'Œil d\'Urd', { targetId: 'A:Virgil' });
  assert.deepEqual(at(ally, 'A:Virgil'), [5, 7]);
  assert.equal(ally.pe.A, 8);
  // Case de départ occupée, ou porteur de la bannière : pas de cible.
  Object.assign(getHero(s, 'A:Stig'), { x: 8, y: 5, tdjStart: { x: 8, y: 5 } });
  getHero(s, 'A:Virgil').banner = true;
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Grim'), idx('Œil d\'Urd')), []);
});

test('Œil de Skuld : chaque attaque contre l\'ennemi relance un dé raté', () => {
  let s = battle(POS);
  s = use(s, 'Œil de Skuld', { targetId: 'B:Thorak' });
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Thorak' }, dice(1));
  assert.equal(s.lastEvent.rerolls.length, 1);
  assert.equal(s.lastEvent.rerollBy, 'Œil de Skuld');
  let plain = battle(POS);
  plain = applyAction(plain, { type: 'RANGED', targetId: 'B:Thorak' }, dice(1));
  assert.equal(plain.lastEvent.rerolls, undefined);
});

test('Déjà-vu : il faut une attaque subie ce tour de jeu ; les mêmes dégâts, 3 au plus', () => {
  let s = battle(POS);
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Grim'), idx('Déjà-vu')), []);
  getHero(s, 'B:Thorak').lastBlow = { tdj: 1, dmg: 5 };
  getHero(s, 'B:Faria').lastBlow = { tdj: 0, dmg: 2 };
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Grim'), idx('Déjà-vu')), ['B:Thorak']);
  const before = life(s, 'B:Thorak');
  s = use(s, 'Déjà-vu', { targetId: 'B:Thorak' });
  assert.equal(life(s, 'B:Thorak'), before - 3);
  // Une vraie attaque laisse sa trace.
  let hit = battle(POS);
  hit = applyAction(hit, { type: 'RANGED', targetId: 'B:Thorak' }, dice(6, 6, 6, 6, 6, 1));
  assert.equal(getHero(hit, 'B:Thorak').lastBlow.tdj, 1);
  assert.ok(getHero(hit, 'B:Thorak').lastBlow.dmg > 0);
});

test('Cercle des Nornes : -2 PV aux ennemis à 2 cases ; +1D DEF et insensibilité pour lui et ses alliés du cercle', () => {
  let s = battle({ ...POS, 'B:Thorak': [6, 5], 'B:Faria': [5, 8] });
  const before = { t: life(s, 'B:Thorak'), f: life(s, 'B:Faria'), def: effStat(getHero(s, 'A:Virgil'), 'DEF'), far: effStat(getHero(s, 'A:Stig'), 'DEF') };
  s = use(s, 'Cercle des Nornes');
  assert.equal(life(s, 'B:Thorak'), before.t - 2);
  assert.equal(life(s, 'B:Faria'), before.f);
  assert.equal(effStat(getHero(s, 'A:Virgil'), 'DEF'), before.def + 1);
  assert.equal(effStat(getHero(s, 'A:Stig'), 'DEF'), before.far);
  assert.equal(effStat(getHero(s, 'A:Grim'), 'DEF'), 4);
  const v = getHero(s, 'A:Virgil'), far = getHero(s, 'A:Stig');
  addCondition(s, v, 'Immobilisation'); addCondition(s, far, 'Immobilisation');
  assert.ok(!hasCondition(v, 'Immobilisation') && hasCondition(far, 'Immobilisation'));
  // Au tour de jeu suivant, la protection est tombée.
  s.tdj = 2;
  addCondition(s, v, 'Aveuglement');
  assert.ok(hasCondition(v, 'Aveuglement'));
});
