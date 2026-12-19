import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { playLesson } from '../play.js';
import { lesson } from './necro.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Herni' }, { type: 'USE_SKILL', index: 1, targetId: 'B:Virgil' },
  { type: 'USE_SKILL', index: 5, sprits: [{ x: 8, y: 4, kind: 'pierre' }] }, { type: 'MELEE', targetId: 'B:Virgil' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Oktav' }, { type: 'USE_SKILL', index: 1, cells: [{ x: 8, y: 2 }, { x: 8, y: 4 }] }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Slam' }, { type: 'END_ACTIVATION' },
  // Tour 2 : l'annonce se ferme, les mains sortent (dés prévus : zones B et C).
  { type: 'HANDS_RISE' },
  { type: 'ACTIVATE', heroId: 'A:Oktav' }, { type: 'USE_SKILL', index: 3, targetId: 'B:Virgil' },
];

test('leçon Nécro : Croc de chaîne, Sprit gardien, Voile, mains des morts et Mise en terre', () => {
  const { g, i, error } = playLesson(lesson, MOVES);
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  const v = getHero(g, 'B:Virgil');
  assert.deepEqual([v.x, v.y], [8, 3], 'tiré au contact d\'Herni, dans la zone B');
  assert.equal(v.pv, 12, 'Herni −3, saignement −1, Mise en terre −4');
  assert.ok(v.conditions.some((c) => c.nom === 'Immobilisation' && c.src === 'Étreinte des Trépassés'), 'pris par les mains');
  assert.deepEqual(g.handsActive, ['B', 'C']);
  assert.equal(getHero(g, 'A:Slam').pv, getHero(g, 'A:Slam').stats.PV, 'le Voile a ignoré la magie de Frigg');
  assert.equal(g.map.obstacles.filter((o) => o.kind === 'fosse').length, 1, 'une fosse comblée');
});
