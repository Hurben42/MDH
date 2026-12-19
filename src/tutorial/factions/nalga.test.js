import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { playLesson } from '../play.js';
import { lesson } from './nalga.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Onu' }, { type: 'USE_SKILL', index: 5, variant: 0 },
  { type: 'USE_SKILL', index: 1, cell: { x: 9, y: 5 } }, { type: 'USE_SKILL', index: 2, cell: { x: 9, y: 5 } }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Vanatü' }, { type: 'MOVE', x: 8, y: 4 }, { type: 'USE_SKILL', index: 4 },
  { type: 'MELEE', targetId: 'B:Oka' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Aata' }, { type: 'CHOOSE_STANCE', variant: 0 }, { type: 'MOVE', x: 8, y: 5 },
  { type: 'MELEE', targetId: 'B:Sukel' }, { type: 'END_ACTIVATION' },
  // Tour 2 : l'annonce des profondeurs se ferme, la Grande Vague passe.
  { type: 'TIDE' },
];

test('leçon Nalga : Courant marin, Ressac, Donnant donnant et Frappe du sol, puis la Grande Vague', () => {
  const { g, i, error } = playLesson(lesson, MOVES);
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  const pos = (id) => { const h = getHero(g, id); return [h.x, h.y]; };
  assert.deepEqual(pos('A:Onu'), [6, 4], 'Courant marin : 3 cases sans MOUV');
  assert.deepEqual(pos('B:Sukel'), [9, 5], 'Ressac : Sukel aspiré au centre de la bulle');
  assert.equal(getHero(g, 'A:Onu').pv, 15, 'Donnant donnant : +4 PV (puis la vague, au maximum)');
  assert.equal(getHero(g, 'A:Vanatü').pv, 23, 'Regain victorieux +1, Grande Vague +1');
  assert.equal(getHero(g, 'B:Oka').pv, 10);
  assert.equal(getHero(g, 'B:Sukel').pv, 10);
});
