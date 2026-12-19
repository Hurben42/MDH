import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { shadowAt } from '../../engine/shado.js';
import { lesson } from './shado.js';
import { playLesson } from '../play.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Pashmak' }, { type: 'MOVE', x: 8, y: 10 }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Fanous' }, { type: 'MOVE', x: 6, y: 11 }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Nakhoun' }, { type: 'MOVE', x: 5, y: 10 }, { type: 'USE_SKILL', index: 5, cell: { x: 9, y: 10 } },
  { type: 'MELEE', targetId: 'B:Brenna' }, { type: 'USE_SKILL', index: 5, cell: { x: 5, y: 10 } }, { type: 'END_ACTIVATION' },
];

test('leçon Shado : nappes, Ombre portée, d\'ombre en ombre, K.O. et retour à l\'ombre', () => {
  // Aucun jet laissé au hasard : chaque dé de la leçon est prévu.
  const random = Math.random;
  Math.random = () => { throw new Error('dé non prévu'); };
  let r;
  try { r = playLesson(lesson, MOVES); } finally { Math.random = random; }
  const { g, i, error } = r;
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  assert.equal(getHero(g, 'B:Brenna').alive, false, 'Brenna tombe sous les 7 dés');
  const nakhoun = getHero(g, 'A:Nakhoun');
  assert.deepEqual([nakhoun.x, nakhoun.y], [5, 10], 'Nakhoun a replongé loin de Thorak');
  const pashmak = getHero(g, 'A:Pashmak');
  assert.equal(pashmak.pv, pashmak.stats.PV, 'la relance des chats gris protège les PV de Pashmak');
  for (const c of [{ x: 9, y: 10 }, { x: 10, y: 11 }, { x: 2, y: 9 }]) assert.ok(shadowAt(g, 'A', c.x, c.y), `nappe en (${c.x}, ${c.y})`);
});

test('leçon Shado : Nakhoun ne saute pas ailleurs que sur la nappe dorée', () => {
  const { error } = playLesson(lesson, [...MOVES.slice(0, 8), { type: 'USE_SKILL', index: 5, cell: { x: 3, y: 12 } }]);
  assert.match(error, /case dorée/);
});
