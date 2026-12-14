import test from 'node:test';
import assert from 'node:assert/strict';
import herosData from '../data/HerosData.json' with { type: 'json' };
import { createGame, applyAction, getHero, skillBlocker, skillTargets, startTdj } from './game.js';
import { effStat, seesInvisible } from './core.js';

const byName = (n) => herosData.HerosData.find((h) => h.nom === n);
const INIT = { A: [6, 6], B: [1, 1], winner: 'A', rerolls: 0, ties: [] };

/** Partie au placement, Komoh et deux alliés contre trois ennemis ; `place` pose tout le monde puis lance le tour 1. */
function battle(pos) {
  let s = createGame({ teamA: [byName('Komoh'), byName('Krimah'), byName('Bawal')], teamB: [byName('Korso'), byName('Thorak'), byName('Faria')], initiative: INIT, firstPlayer: 'A' });
  s = structuredClone(s);
  for (const h of s.heroes) { const [x, y] = pos[h.id]; Object.assign(h, { x, y, placed: true }); }
  return s;
}

test('Komoh : la cadence monte à chaque tour, l\'aura donne ses bonus par palier, un critique la fait retomber', () => {
  const s = battle({ 'A:Komoh': [5, 5], 'A:Krimah': [6, 5], 'A:Bawal': [8, 5], 'B:Korso': [12, 12], 'B:Thorak': [13, 12], 'B:Faria': [14, 12] });
  const komoh = getHero(s, 'A:Komoh');
  assert.ok(komoh.passives.includes('cadence') && komoh.passives.includes('langueFourchue'));
  // Roulement final : verrouillé (rang III) ou, une fois éveillé, bloqué sans 3 crans.
  komoh.unlocked = [0, 1, 2, 3, 4];
  assert.match(skillBlocker(s, komoh, 4) ?? '', /3 crans/);
  komoh.cadence = 3;
  s.phase = 'BATTLE'; s.currentPlayer = 'A'; s.activeHeroId = komoh.id; s.pe = { A: 10, B: 10 }; s.tdj = 1;
  const ids = skillTargets(s, komoh, 4).map((t) => t.id ?? t);
  assert.deepEqual(ids.sort(), ['A:Bawal', 'A:Krimah']);
  // Langue fourchue : il voit un invisible dans l'aura, pas au-delà.
  assert.ok(seesInvisible(komoh, { x: 8, y: 8 }));
  assert.ok(!seesInvisible(komoh, { x: 9, y: 5 }));
  const next = applyAction(s, { type: 'USE_SKILL', index: 4, targetId: 'A:Krimah' }, () => 0.5);
  assert.equal(getHero(next, 'A:Komoh').cadence, 1);
  assert.equal(getHero(next, 'A:Krimah').extraMelee, true);
  // Battement de marche : +2 MOUV aux alliés dans l'aura (cadence 1 : Krimah à côté, pas Bawal à 3 cases).
  const k2 = getHero(next, 'A:Komoh'); k2.skillsUsed = [];
  const mouv = (g, id) => effStat(getHero(g, id), 'MOUV');
  const before = { kr: mouv(next, 'A:Krimah'), ba: mouv(next, 'A:Bawal') };
  const beat = applyAction(next, { type: 'USE_SKILL', index: 2 }, () => 0.5);
  assert.equal(mouv(beat, 'A:Krimah'), before.kr + 2);
  assert.equal(mouv(beat, 'A:Bawal'), before.ba);
});

test('Cadence : chaque allié dans l\'aura garde ce qu\'elle lui a donné ce tour (MOUV, armure, PV), pour l\'état « Cadence de Komoh »', () => {
  const s = battle({ 'A:Komoh': [5, 5], 'A:Krimah': [6, 5], 'A:Bawal': [12, 5], 'B:Korso': [14, 12], 'B:Thorak': [15, 12], 'B:Faria': [16, 12] });
  s.map = { ...s.map, obstacles: [], portals: [], bases: [] };
  const krimah = getHero(s, 'A:Krimah');
  krimah.pv -= 2;
  getHero(s, 'A:Komoh').cadence = 2;
  s.tdj = 3;
  startTdj(s);
  assert.deepEqual(krimah.cadenceAura, { by: 'Komoh', mouv: 1, arm: 1, pv: 1 });
  assert.equal(getHero(s, 'A:Bawal').cadenceAura, undefined, 'hors de l\'aura (3 cases) : rien');
  // Le +1 MOUV de la cadence est marqué : l'écran le range dans l'état « Cadence de Komoh », pas à part.
  assert.ok(krimah.mods.some((m) => m.src === 'Cadence' && m.stat === 'MOUV' && m.v === 1));
});
