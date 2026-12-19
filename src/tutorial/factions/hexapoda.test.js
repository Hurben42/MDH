import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero, insectiOf } from '../../engine/game.js';
import { playLesson } from '../play.js';
import { lesson } from './hexapoda.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Hotaru' }, { type: 'USE_SKILL', index: 3 }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Shinzu' }, { type: 'MOVE', x: 7, y: 6 }, { type: 'MELEE', targetId: 'B:Thorak' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Jindo' }, { type: 'MOVE', x: 6, y: 7 }, { type: 'MELEE', targetId: 'B:Thorak' },
  { type: 'USE_SKILL', index: 3, targetId: 'B:Thorak' },
];

/** La roue de l'Insecti-cycle est tirée au hasard à la mise en place : on la fixe le temps d'un essai. */
function withRandom(v, fn) {
  const real = Math.random;
  Math.random = () => v;
  try { return fn(); } finally { Math.random = real; }
}

// La leçon ne doit dépendre d'aucun des quatre crans possibles au tour 1.
for (const [v, cran] of [[0.1, 'couvee'], [0.3, 'voracite'], [0.6, 'mue'], [0.9, 'envol']]) {
  test(`leçon Hexapoda : Synchronie, Essaim et Plein cœur (roue sur ${cran})`, () => {
    const { g, i, error } = withRandom(v, () => playLesson(lesson, MOVES));
    assert.equal(error, null);
    assert.equal(i, lesson.steps.length);
    assert.equal(insectiOf(g, 'A').id, cran);
    assert.equal(getHero(g, 'B:Thorak').alive, false, 'Plein cœur : Thorak est K.O.');
    assert.equal(getHero(g, 'B:Thorak').arm, 0, 'Shinzu a vidé son armure');
    assert.equal(g.pe.A, 1, 'Synchronie 2, deux attaques 1 + 1, Plein cœur 5');
    assert.equal(g.hivePending, undefined, 'la ruche est coupée');
  });
}
