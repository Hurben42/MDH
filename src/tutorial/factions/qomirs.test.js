import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHero } from '../../engine/game.js';
import { lesson } from './qomirs.js';
import { playLesson } from '../play.js';

const MOVES = [
  { type: 'ACTIVATE', heroId: 'A:Tuta' }, { type: 'MOVE', x: 6, y: 11 }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Yupanki' }, { type: 'MOVE', x: 9, y: 9 }, { type: 'USE_SKILL', index: 2, variant: 0 },
  { type: 'MELEE', targetId: 'B:Thorak' }, { type: 'END_ACTIVATION' },
  { type: 'ACTIVATE', heroId: 'A:Killari' }, { type: 'USE_SKILL', index: 2, targetId: 'A:Tuta' }, { type: 'END_ACTIVATION' },
  { type: 'OFFER', team: 'A', kind: 'sang', heroId: 'A:Tuta' },
  { type: 'ACTIVATE', heroId: 'A:Tuta' }, { type: 'MOVE', x: 10, y: 10 }, { type: 'MELEE', targetId: 'B:Thorak' },
];

test('leçon Qomirs : Lames d\'Inti, Tumis jumeaux, Libation, offrande au Soleil puis Nuit sans lune', () => {
  // Aucun jet laissé au hasard : chaque dé de la leçon est prévu.
  const random = Math.random;
  Math.random = () => { throw new Error('dé non prévu'); };
  let r;
  try { r = playLesson(lesson, MOVES); } finally { Math.random = random; }
  const { g, i, error } = r;
  assert.equal(error, null);
  assert.equal(i, lesson.steps.length);
  assert.equal(g.tdj, 2);
  const thorak = getHero(g, 'B:Thorak');
  assert.equal(thorak.arm, 0);
  assert.equal(thorak.pv, thorak.stats.PV - 8, '2 PV sous les Lames d\'Inti, 6 sous les 10 dés de Tuta');
  const bromm = getHero(g, 'B:Bromm');
  assert.equal(bromm.pv, bromm.stats.PV - 1, 'Tumis jumeaux frappe Bromm');
  const killari = getHero(g, 'A:Killari');
  assert.equal(killari.pv, killari.stats.PV - 1, 'Killari verse son sang');
  // Offrande au Soleil : Tuta a versé son sang, l'adversaire a donné 1 PE du tour 2.
  const tuta = getHero(g, 'A:Tuta');
  assert.equal(tuta.pv, tuta.stats.PV - 2, 'Tuta verse son sang au Soleil');
  assert.equal(g.pe.B, 9, 'l\'adversaire a donné l\'énergie');
  // L'offrande de Tuta s'est dénouée : il ne reste que le rouge de son attaque.
  assert.deepEqual(getHero(g, 'A:Tuta').knots, ['R']);
});

test('leçon Qomirs : Fil rouge d\'une autre couleur est refusé', () => {
  const { error } = playLesson(lesson, [...MOVES.slice(0, 5), { type: 'USE_SKILL', index: 2, variant: 1 }]);
  assert.match(error, /Rouge/);
});

test('leçon Qomirs : l\'offrande au Soleil attend l\'élève, et seulement le sang de Tuta', () => {
  const { g, i, error } = playLesson(lesson, MOVES.slice(0, 11));
  assert.match(error, /sans action de l'élève/);
  assert.equal(g.phase, 'CLEANUP');
  assert.equal(g.offering?.B?.kind, 'pe', 'l\'adversaire a fait son offrande');
  assert.match(lesson.steps[i].text, /offrande au Soleil/);
  const { error: refused } = playLesson(lesson, [...MOVES.slice(0, 11), { type: 'OFFER', team: 'A', kind: 'pe' }]);
  assert.match(refused, /sang de Tuta/);
});
