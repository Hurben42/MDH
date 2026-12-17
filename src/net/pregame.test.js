// Avant-partie du duel en ligne : le même journal donne le même état sur les deux écrans, et les entrées
// qui n'ont pas de sens à leur moment sont ignorées.
import test from 'node:test';
import assert from 'node:assert/strict';
import { pregame } from './pregame.js';

const match = { id: 'p', seed: 4242, host: { id: 'h' }, guest: { id: 'g' } };
const log = (...items) => items.map(([by, action], i) => ({ seq: i + 1, by, action }));
const faction = (f) => ({ type: 'PRE_FACTION', faction: f });
const hero = (nom) => ({ type: 'PRE_HERO', nom });

test('Factions : chacun la sienne, puis l\'arène est tirée de la graine', () => {
  let s = pregame(match, log(['h', faction('nain')]));
  assert.equal(s.phase, 'factions');
  assert.deepEqual(s.factions, { A: 'nain', B: null });
  s = pregame(match, log(['h', faction('nain')], ['h', faction('elfe')], ['g', faction('scribs')]));
  assert.deepEqual(s.factions, { A: 'nain', B: 'scribs' }, 'on ne change pas de faction une fois validée');
  assert.equal(s.phase, 'initiative');
  assert.ok(s.map?.id);
  assert.equal(pregame(match, log(['g', faction('scribs')], ['h', faction('nain')])).map.id, s.map.id, 'même arène quel que soit l\'ordre');
});

test('Initiative : un seul jet, identique des deux côtés ; seul le vainqueur choisit', () => {
  const base = [['h', faction('nain')], ['g', faction('scribs')], ['g', { type: 'PRE_ROLL' }], ['h', { type: 'PRE_ROLL' }]];
  const s = pregame(match, log(...base));
  assert.ok(s.initiative && ['A', 'B'].includes(s.initiative.winner));
  assert.deepEqual(pregame(match, log(...base)).initiative, s.initiative);
  const winner = s.initiative.winner === 'A' ? 'h' : 'g', loser = winner === 'h' ? 'g' : 'h';
  assert.equal(pregame(match, log(...base, [loser, { type: 'PRE_FIRST', startFirst: true }])).phase, 'initiative', 'le perdant ne choisit pas');
  const after = pregame(match, log(...base, [winner, { type: 'PRE_FIRST', startFirst: false }]));
  assert.equal(after.phase, 'heroes');
  assert.equal(after.firstPlayer, s.initiative.winner === 'A' ? 'B' : 'A');
  assert.equal(after.turn, after.firstPlayer);
});

test('Héros : à tour de rôle, sans doublon ni héros d\'une autre faction, puis « prêt » des deux camps', () => {
  const base = [['h', faction('nain')], ['g', faction('scribs')], ['h', { type: 'PRE_ROLL' }]];
  const w = pregame(match, log(...base)).initiative.winner === 'A' ? 'h' : 'g';
  const o = w === 'h' ? 'g' : 'h';
  const mine = w === 'h' ? ['Faria', 'Baldur', 'Thorak'] : ['Sukel', 'Oka', 'Skara'];
  const theirs = w === 'h' ? ['Sukel', 'Oka', 'Skara'] : ['Faria', 'Baldur', 'Thorak'];
  const picks = [
    [w, { type: 'PRE_FIRST', startFirst: true }],
    [o, hero(theirs[0])], // pas son tour : ignoré
    [w, hero(theirs[0])], // pas sa faction : ignoré
    [w, hero(mine[0])], [o, hero(theirs[0])],
    [w, hero(mine[0])], // déjà pris : ignoré, c'est toujours son tour
    [w, hero(mine[1])], [o, hero(theirs[1])], [w, hero(mine[2])], [o, hero(theirs[2])],
  ];
  let s = pregame(match, log(...base, ...picks));
  assert.equal(s.phase, 'ready');
  assert.deepEqual(s.rosters[w === 'h' ? 'A' : 'B'], mine);
  assert.deepEqual(s.rosters[w === 'h' ? 'B' : 'A'], theirs);
  s = pregame(match, log(...base, ...picks, ['h', { type: 'PRE_READY', ready: true }], ['h', { type: 'PRE_READY', ready: false }], ['g', { type: 'PRE_READY', ready: true }]));
  assert.equal(s.phase, 'ready', 'un « prêt » annulé ne lance pas la partie');
  const full = log(...base, ...picks, ['h', { type: 'PRE_READY' }], ['g', { type: 'PRE_READY' }], ['h', { type: 'PLACE', heroId: 'x' }]);
  s = pregame(match, full);
  assert.equal(s.phase, 'play');
  assert.equal(s.used, full.length - 1, 'les entrées suivantes sont les actions de la partie');
});

test('Un inconnu dans le journal est ignoré', () => {
  assert.deepEqual(pregame(match, log(['x', faction('nain')])).factions, { A: null, B: null });
});
