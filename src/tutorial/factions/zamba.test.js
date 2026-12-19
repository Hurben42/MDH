import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { playLesson } from '../play.js';
import { lesson } from './zamba.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Bok' }, { type: 'RANGED', targetId: 'B:Ernest' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Kifaru' }, { type: 'MOVE', x: 6, y: 10 }, { type: 'MELEE', targetId: 'B:Ernest' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Dzata' }, { type: 'USE_SKILL', index: 2, cell: { x: 5, y: 9 } }, { type: 'MELEE', targetId: 'B:Ernest' },
  { type: 'END_ACTIVATION' },
  { type: 'HERD_RUN' },
  { type: 'ACTIVATE', heroId: 'A:Dzata' }, { type: 'MELEE', targetId: 'B:Ernest' },
];

test('leçon Zamba : Tambour, Cornes, Proie, puis Chant de la terre au tour 2', () => {
  const { g, i, error } = playLesson(lesson, MOVES);
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  assert.equal(getHero(g, 'A:Dzata').preyId, 'B:Ernest', 'Ernest est la proie de Dzata');
  assert.equal(getHero(g, 'A:Bok').pv, getHero(g, 'A:Bok').stats.PV, 'Ernest n\'a pas blessé Bok (Cornes)');
  assert.equal(getHero(g, 'B:Ernest').alive, false, 'Proie et Chant de la terre : Ernest tombe au tour 2');
  const herni = getHero(g, 'B:Herni');
  assert.equal(herni.pv, herni.stats.PV - 1, 'la grande migration piétine Herni');
});

test('leçon Zamba : le Bond se pose sur la case dorée, et nulle part ailleurs', () => {
  const step = lesson.steps.find((s) => s.text.includes('lance **Bond**'));
  assert.equal(step.allow.USE_SKILL({ index: 2, cell: { x: 5, y: 9 } }), null);
  assert.ok(step.allow.USE_SKILL({ index: 2, cell: { x: 4, y: 9 } }));
});
