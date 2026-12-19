import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FACTION_LESSONS, FACTION_COURSES } from '../factionLessons.js';
import { playLesson } from '../play.js';
import { DEMOS } from './demos.js';

/** Le présage des Scribs est tiré au hasard à la mise en place : les démos le fixent (un bonus, poussé vers le camp bleu). */
function withRandom(v, fn) {
  const real = Math.random;
  Math.random = () => v;
  try { return fn(); } finally { Math.random = real; }
}

test('chaque faction a sa leçon, et sa démo la joue de bout en bout', () => {
  assert.equal(FACTION_LESSONS.length, FACTION_COURSES.length);
  for (const c of FACTION_COURSES) {
    const lesson = FACTION_LESSONS.find((l) => l.faction === c.faction);
    assert.ok(lesson, c.slug);
    const { i, error } = withRandom(0.1, () => playLesson(lesson, DEMOS[c.slug]));
    assert.equal(error, null, `${c.slug} : ${error}`);
    assert.equal(i, lesson.steps.length, c.slug);
  }
});
