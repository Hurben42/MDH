import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { lesson } from './nain.js';
import { playLesson } from '../play.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Brenna' },
  { type: 'USE_SKILL', index: 1, targetId: 'A:Thorak' },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Merlo' },
  { type: 'MOVE', x: 7, y: 11 },
  { type: 'USE_SKILL', index: 1 },
  { type: 'MELEE', targetId: 'B:Kraama' },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Thorak' },
  { type: 'MELEE', targetId: 'B:Kraama' },
  { type: 'END_ACTIVATION' },
];

test('leçon Nain : Rancune posée par Kraama, Tournée, Rosée et Vendange', () => {
  const { g, i, error } = playLesson(lesson, MOVES);
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  const kraama = getHero(g, 'B:Kraama');
  assert.ok(kraama.grudge?.A, 'Kraama porte la Rancune');
  assert.equal(kraama.pv, 3, '12 − 2 (Merlo, Rancune comprise) − 6 (Thorak : 3 + 3 de Rancune) − 1 (saignement)');
  const thorak = getHero(g, 'A:Thorak');
  assert.equal(thorak.pv, 17, '14 + 3 PV de Rosée');
  assert.equal(thorak.arm, 2, 'les deux critiques de Kraama sur l\'armure');
});

test('leçon Nain : Vendange rend 1 PE dans le tour', () => {
  // Arrêtée juste après l'attaque de Merlo : 10 − 2 (Rosée) − 2 (Tournée) − 1 (attaque) + 1 (Vendange).
  const { g } = playLesson(lesson, MOVES.slice(0, 7));
  assert.equal(g.pe.A, 6);
});
