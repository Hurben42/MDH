import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { lesson } from './drakko.js';
import { playLesson } from '../play.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Malkhor' },
  { type: 'MOVE', x: 12, y: 0 },
  { type: 'USE_SKILL', index: 2, variant: 1, targetId: 'B:Hunapo' },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Mouza' },
  { type: 'MELEE', targetId: 'B:Hunapo' },
  { type: 'USE_SKILL', index: 4 },
  { type: 'MOVE', x: 16, y: 1 },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Brakkar' },
  { type: 'MELEE', targetId: 'B:Hunapo' },
  { type: 'END_ACTIVATION' },
];

test('leçon Drakko : Aura protectrice, Malédiction en meute, armure ignorée, saignement ×3', () => {
  const { g, i, error } = playLesson(lesson, MOVES);
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  assert.equal(g.tdj, 2, 'la leçon s\'arrête au tour 2, jamais au tour 3');
  const brakkar = getHero(g, 'A:Brakkar');
  assert.equal(brakkar.pv, brakkar.stats.PV, 'les deux 6 de Hunapo, changés en touches, finissent sur l\'armure');
  assert.equal(brakkar.arm, 0);
  const hunapo = getHero(g, 'B:Hunapo');
  assert.equal(hunapo.conditions.find((c) => c.nom === 'Saignement')?.stacks, 3, 'trois charges de saignement');
  assert.equal(hunapo.pv, 5, '11 PV − 3 (armure ignorée) − 3 (saignement ×3)');
  assert.equal(hunapo.arm, 9, 'seul le coup de Mouza a touché l\'armure');
  const mouza = getHero(g, 'A:Mouza');
  assert.deepEqual([mouza.x, mouza.y], [16, 1], 'Mouza a filé dans sa fumée');
});
