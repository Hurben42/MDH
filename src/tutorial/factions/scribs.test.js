import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { playLesson } from '../play.js';
import { lesson } from './scribs.js';

const moves = (dir) => [
  { type: 'ACTIVATE', heroId: 'A:Kuntur' }, { type: 'USE_SKILL', index: 1, variant: 3 }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Skara' }, { type: 'USE_SKILL', index: 3, variant: 2, targetId: 'A:Oka' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Oka' }, { type: 'MOVE', x: 9, y: 14 }, { type: 'USE_SKILL', index: 1, targetId: 'B:Hunapo' },
  { type: 'END_ACTIVATION' },
  { type: 'AUGURE_OMEN' },
  { type: 'ACTIVATE', heroId: 'A:Kuntur' }, { type: 'MOVE', x: 7, y: 13 }, { type: 'PYLON', x: 8, y: 12, dir },
];

/** Le présage du sanctuaire est tiré au hasard à la mise en place : on le fixe le temps d'un essai. */
function withRandom(v, fn) {
  const real = Math.random;
  Math.random = () => v;
  try { return fn(); } finally { Math.random = real; }
}

test('leçon Scribs : ailes de Kuntur, Verdict scarifié, Ponte et augure (bonus : vers son camp)', () => {
  // 0,1 : L'Ibis blanc est annoncé, un bonus.
  const { g, i, error } = withRandom(0.1, () => playLesson(lesson, moves(-1)));
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  assert.equal(g.augure.omens[0], 'ibis');
  assert.equal(g.augure.pos, -1, 'l\'augure glisse vers le camp bleu');
  const hunapo = getHero(g, 'B:Hunapo');
  assert.equal(hunapo.pv, 7, 'Coupe-papier : 4 dégâts dans les PV');
  assert.equal(hunapo.arm, 10, 'armure intacte');
  // Kuntur : 20, -1 (sort de Tavaké détourné), +1 (Ponte). Oka : 12, -3, +2 (Pacte de sang), -1 (saignement), +1 (Ponte).
  assert.equal(getHero(g, 'A:Kuntur').pv, 20);
  assert.equal(getHero(g, 'A:Skara').pv, 13, 'les ailes de Kuntur ont pris le sort');
  assert.equal(getHero(g, 'A:Oka').pv, 11);
});

test('leçon Scribs : un malus annoncé se pousse vers le camp rouge', () => {
  // 0,6 : Le Serpent d'encre est annoncé.
  const wrong = withRandom(0.6, () => playLesson(lesson, moves(-1)));
  assert.match(wrong.error, /malus/);
  const { g, i, error } = withRandom(0.6, () => playLesson(lesson, moves(1)));
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  assert.equal(g.augure.omens[0], 'serpent');
  assert.equal(g.augure.pos, 1);
});
