import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { starsOf } from '../../engine/kosmo.js';
import { lesson } from './kosmo.js';
import { playLesson } from '../play.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Vega' },
  { type: 'USE_SKILL', index: 1, cell: { x: 8, y: 7 } },
  { type: 'USE_SKILL', index: 1, cell: { x: 8, y: 11 } },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Sirius' },
  { type: 'USE_SKILL', index: 1, cell: { x: 6, y: 13 } },
  { type: 'USE_SKILL', index: 2, targetId: 'A:Altaïr', cell2: { x: 8, y: 7 } },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Altaïr' },
  { type: 'RANGED', targetId: 'B:Baldur' },
  { type: 'END_ACTIVATION' },
];

test('leçon Kosmo : trois étoiles, trait franchi, Portail puis tir de l\'étoile', () => {
  // Aucun jet laissé au hasard : chaque dé de la leçon est prévu.
  const random = Math.random;
  Math.random = () => { throw new Error('dé non prévu'); };
  let r;
  try { r = playLesson(lesson, MOVES); } finally { Math.random = random; }
  const { g, i, error } = r;
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  assert.equal(starsOf(g, 'A').length, 3, 'trois étoiles en jeu');
  const thorak = getHero(g, 'B:Thorak');
  assert.equal(thorak.pv, thorak.stats.PV - 1, 'Thorak a franchi le trait');
  const altair = getHero(g, 'A:Altaïr');
  assert.deepEqual([altair.x, altair.y], [8, 7], 'Altaïr sorti du Portail sur l\'étoile de Vega');
  const baldur = getHero(g, 'B:Baldur');
  assert.equal(baldur.arm, 0);
  assert.equal(baldur.pv, baldur.stats.PV - 2, 'le tir de l\'étoile passe l\'armure');
});

test('leçon Kosmo : une autre case est refusée', () => {
  const { error } = playLesson(lesson, [{ type: 'ACTIVATE', heroId: 'A:Vega' }, { type: 'USE_SKILL', index: 1, cell: { x: 7, y: 7 } }]);
  assert.match(error, /case dorée/);
});
