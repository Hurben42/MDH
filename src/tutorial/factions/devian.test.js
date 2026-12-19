import { test } from 'node:test';
import assert from 'node:assert/strict';
import { effStat, getHero } from '../../engine/game.js';
import { lesson } from './devian.js';
import { playLesson } from '../play.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Grim' },
  { type: 'USE_SKILL', index: 1, targetId: 'B:Bawal' },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Hönur' },
  { type: 'USE_SKILL', index: 5, cell: { x: 11, y: 10 } },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Snaer' },
  { type: 'MOVE', x: 12, y: 11 },
  { type: 'USE_SKILL', index: 1, targetId: 'B:Bawal' },
  { type: 'MOVE', x: 14, y: 14 },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Grim' },
  { type: 'END_ACTIVATION' },
];

test('leçon Dévian : Engelure, Plaque de givre, Skuld et Crocs, Patte de velours', () => {
  const { g, i, error } = playLesson(lesson, MOVES);
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  const bawal = getHero(g, 'B:Bawal');
  assert.deepEqual([bawal.x, bawal.y], [11, 10], 'Bawal n\'a pas bougé de la leçon');
  assert.equal(bawal.pv, 15, 'Crocs de givre : 3 dégâts, 2 sur l\'armure, 1 PV');
  assert.equal(getHero(g, 'A:Hönur').arm, 4, 'les deux critiques de Bawal sur l\'armure d\'Hönur');
  const snaer = getHero(g, 'A:Snaer');
  assert.deepEqual([snaer.x, snaer.y], [14, 14], 'Snaer s\'est retiré par Patte de velours');
});

test('leçon Dévian : Engelure au tour 1, Bawal à 0 MOUV au début du tour 2', () => {
  // Juste après l'attaque de Bawal : 3 + 1 (Vent) − 2 (Engelure, deux critiques).
  const t1 = playLesson(lesson, MOVES.slice(0, 3)).g;
  assert.equal(effStat(getHero(t1, 'B:Bawal'), 'MOUV'), 2);
  // Tour 2, avant son activation : Plaque de givre −2 et Crocs de givre −2.
  const t2 = playLesson(lesson, MOVES.slice(0, 11)).g;
  assert.equal(t2.tdj, 2);
  assert.equal(effStat(getHero(t2, 'B:Bawal'), 'MOUV'), 0);
  assert.ok(getHero(t2, 'A:Snaer').invisible, 'Snaer invisible');
});
