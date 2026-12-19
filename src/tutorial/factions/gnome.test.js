import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { cogsOf } from '../../engine/factions.js';
import { lesson, REPAIR_STEP } from './gnome.js';
import { playLesson } from '../play.js';

const OPENING = [
  { type: 'ACTIVATE', heroId: 'A:Zefyn' },
  { type: 'USE_SKILL', index: 1, targetId: 'B:Galmir' },
  { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Duna' },
  { type: 'USE_SKILL', index: 2, targetId: 'B:Galmir' },
  { type: 'MELEE', targetId: 'B:Galmir' },
  { type: 'END_ACTIVATION' },
];
const FINISH = [
  { type: 'USE_SKILL', index: 2, targetId: 'B:Galmir' },
  { type: 'MELEE', targetId: 'B:Galmir' },
  { type: 'END_ACTIVATION' },
];

test('leçon Gnome : Échange piégé, Double lame, Coup de tête et Rage au ventre', () => {
  const { g, i, error } = playLesson(lesson, [...OPENING, { type: 'ACTIVATE', heroId: 'A:Berim' }, ...FINISH]);
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  const galmir = getHero(g, 'B:Galmir');
  assert.deepEqual([galmir.x, galmir.y], [5, 8], 'Galmir a pris la place de Zefyn, entre Duna et Berim');
  assert.equal(galmir.pv, 4, '12 − 2 (Duna) − 1 (Coup de tête) − 4 (Berim, Rage au ventre) − 1 (saignement)');
  assert.equal(getHero(g, 'A:Berim').arm, 3, 'le coup de Galmir sur l\'armure de Berim');
  assert.equal(g.tdj, 2);
  assert.equal(cogsOf(g, 'A'), 2, 'le rouage du tour 1, plus celui du tour 2');
});

test('leçon Gnome, avec l\'Établi à l\'écran : Réparation de Berim pour 1 rouage', () => {
  const at = lesson.steps.findIndex((s) => s.text.startsWith('Le combo'));
  const withBench = { ...lesson, steps: [...lesson.steps.slice(0, at), REPAIR_STEP, ...lesson.steps.slice(at)] };
  const { g, i, error } = playLesson(withBench, [...OPENING, { type: 'ACTIVATE', heroId: 'A:Berim' }, { type: 'BENCH', use: 'reparation' }, ...FINISH]);
  assert.equal(error, null);
  assert.equal(i, withBench.steps.length);
  assert.equal(getHero(g, 'A:Berim').arm, 5, 'armure 3 + 2');
  assert.equal(cogsOf(g, 'A'), 1, 'le rouage dépensé, puis celui du tour 2');
});
