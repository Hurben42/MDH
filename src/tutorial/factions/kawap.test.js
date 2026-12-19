import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { playLesson } from '../play.js';
import { lesson } from './kawap.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Nahuk' }, { type: 'USE_SKILL', index: 3, cell: { x: 7, y: 8 } }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Séí' }, { type: 'MOVE', x: 7, y: 10 },
  { type: 'USE_SKILL', index: 1, cells: [{ x: 10, y: 8 }, { x: 10, y: 9 }] }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Krimah' }, { type: 'MOVE', x: 6, y: 10 }, { type: 'END_ACTIVATION' },
  // Tour 2 : l'annonce se ferme, le bison charge (dé prévu : porte du nord).
  { type: 'BISON_CHARGE' },
  { type: 'ACTIVATE', heroId: 'A:Séí' }, { type: 'USE_SKILL', index: 2 }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Krimah' }, { type: 'MOVE', x: 8, y: 9 }, { type: 'USE_SKILL', index: 1, targetId: 'B:Duna' },
  { type: 'MELEE', targetId: 'B:Duna' },
];

test('leçon Kawap : Bourrasque du Vent, charge du bison, Tempête de sable, Brise-armure', () => {
  const { g, i, error } = playLesson(lesson, MOVES);
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  const duna = getHero(g, 'B:Duna');
  assert.deepEqual([duna.x, duna.y], [9, 8], 'Bourrasque renforcée par le Vent : 2 cases');
  assert.equal(duna.pv, 10, 'bison −2, dunes −2, Krimah −3');
  assert.ok(duna.conditions.some((c) => c.nom === 'Aveuglement'));
  assert.ok(duna.mods.some((m) => m.src === 'Charge du Bison-Esprit'), 'MOUV divisé par 2');
  assert.equal(g.map.obstacles.filter((o) => o.kind === 'dune').length, 0, 'les dunes ont explosé');
});
