import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { playLesson } from '../play.js';
import { lesson } from './elfe.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Nerdaël' }, { type: 'MOVE', x: 7, y: 15 }, { type: 'HEAL', targetId: 'A:Wyrn' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Elowen' }, { type: 'USE_SKILL', index: 1, targetId: 'A:Wyrn' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Wyrn' }, { type: 'MOVE', x: 10, y: 14 }, { type: 'USE_SKILL', index: 1, cell: { x: 10, y: 15 } },
  { type: 'CHOOSE_REAL', swap: false }, { type: 'MELEE', targetId: 'B:Korso' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Wyrn' }, { type: 'DISENGAGE' }, { type: 'MOVE', x: 6, y: 14 }, { type: 'END_ACTIVATION' },
];

test('leçon Elfe : printemps du double, puis désengagement gratuit en été', () => {
  const { g, i, error } = playLesson(lesson, MOVES);
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  assert.equal(getHero(g, 'A:Wyrn').pv, 14, 'soin du printemps : 2 PV + 1 d\'Éclosion');
  assert.equal(getHero(g, 'B:Korso').pv, 9, '8 dés grâce au double : 6 dégâts');
  assert.ok(getHero(g, 'A:Wyrn-double'), 'le double a tout paré, il reste en jeu');
  assert.equal(g.pe.A, 5, 'été : 5 PE, désengagement gratuit');
});

test('leçon Elfe : le double se pose sur la case dorée, et nulle part ailleurs', () => {
  const step = lesson.steps.findIndex((s) => s.text.startsWith('Lance **Dédoublement**'));
  const rule = lesson.steps[step].allow.USE_SKILL;
  assert.equal(rule({ index: 1, cell: { x: 10, y: 15 } }), null);
  assert.ok(rule({ index: 1, cell: { x: 9, y: 14 } }));
});
