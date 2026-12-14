import test from 'node:test';
import assert from 'node:assert/strict';
import herosData from '../data/HerosData.json' with { type: 'json' };
import { createGame, applyAction, getHero } from './game.js';
import { skillRank } from './ranks.js';

const byName = (n) => herosData.HerosData.find((h) => h.nom === n);
const INIT = { A: [6, 6], B: [1, 1], winner: 'A', rerolls: 0, ties: [] };
const idx = (nom) => byName('Duna').competences.findIndex((c) => c.nom === nom);
/** Dés imposés : chaque valeur (1 à 6) dans l'ordre, puis la dernière en boucle. */
const dice = (...faces) => { let i = 0; return () => (faces[Math.min(i++, faces.length - 1)] - 0.5) / 6; };

/** Duna, Muryn et Berim contre Brumin, Thorak et Faria, sur un plateau nu, Duna active, tout éveillé. */
function battle(pos) {
  let s = createGame({ teamA: [byName('Duna'), byName('Muryn'), byName('Berim')], teamB: ['Brumin', 'Thorak', 'Faria'].map(byName), initiative: INIT, firstPlayer: 'A' });
  s = structuredClone(s);
  s.map = { ...s.map, obstacles: [], portals: [], bases: [] };
  for (const h of s.heroes) { const [x, y] = pos[h.id]; Object.assign(h, { x, y, placed: true }); }
  Object.assign(s, { phase: 'BATTLE', currentPlayer: 'A', activeHeroId: 'A:Duna', pe: { A: 10, B: 10 }, tdj: 1 });
  const d = getHero(s, 'A:Duna');
  d.unlocked = d.competences.map((_, i) => i);
  return s;
}

test('Duna : Double lame est une passive acquise d\'office, Volte-face un rang II', () => {
  const duna = byName('Duna');
  assert.equal(duna.competences[idx('Double lame')].pe, 'Passif');
  assert.equal(skillRank(duna.competences[idx('Volte-face')]), 2);
  const s = createGame({ teamA: [duna, byName('Muryn'), byName('Berim')], teamB: ['Brumin', 'Thorak', 'Faria'].map(byName), initiative: INIT, firstPlayer: 'A' });
  const d = getHero(s, 'A:Duna');
  assert.ok(d.unlocked.includes(idx('Double lame')));
  assert.ok(!d.unlocked.includes(idx('Volte-face')));
});

test('Double lame : deux dés ratés relancés à chaque attaque', () => {
  let s = battle({ 'A:Duna': [5, 5], 'A:Muryn': [0, 0], 'A:Berim': [1, 1], 'B:Brumin': [6, 5], 'B:Thorak': [12, 12], 'B:Faria': [12, 10] });
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Brumin' }, dice(1));
  assert.equal(s.lastEvent.rerolls.length, 2);
  assert.equal(s.lastEvent.rerollBy, 'Double lame');
});

test('Volte-face : une attaque contre chaque ennemi à 2 cases devant et derrière, pas sur les côtés ni sur les alliés', () => {
  let s = battle({ 'A:Duna': [5, 5], 'A:Muryn': [6, 5], 'A:Berim': [1, 1], 'B:Brumin': [7, 5], 'B:Thorak': [3, 5], 'B:Faria': [5, 6] });
  const before = ['A:Muryn', 'B:Brumin', 'B:Thorak', 'B:Faria'].map((id) => { const h = getHero(s, id); return h.pv + h.arm; });
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Volte-face'), cell: { x: 7, y: 5 } }, dice(4));
  const after = ['A:Muryn', 'B:Brumin', 'B:Thorak', 'B:Faria'].map((id) => { const h = getHero(s, id); return h.pv + h.arm; });
  assert.equal(after[0], before[0], 'allié épargné');
  assert.ok(after[1] < before[1], 'ennemi devant, à 2 cases');
  assert.ok(after[2] < before[2], 'ennemi derrière, à 2 cases');
  assert.equal(after[3], before[3], 'ennemi sur le côté épargné');
});
