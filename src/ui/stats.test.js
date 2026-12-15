import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addGame, normalizeStats, statsSummary, topOf } from './stats.js';

const hero = (nom, team, faction, extra = {}) => ({ nom, team, faction, ...extra });
const duel = (winner, mine, theirs, over = {}) => ({
  winner,
  heroes: [...mine.map(([n, f]) => hero(n, 'A', f)), ...theirs.map(([n, f]) => hero(n, 'B', f))],
  ...over,
});
const nains = [['Bawal', 'nain'], ['Durgo', 'nain'], ['Kili', 'nain']];
const elfes = [['Ilya', 'elfe'], ['Fenka', 'elfe'], ['Oka', 'elfe']];

test('statistiques vides ou anciennes : complétées', () => {
  assert.deepEqual(normalizeStats(null), { modes: { ia: 0, amis: 0, ligne: 0 }, played: {}, won: {}, faced: {}, heroes: {}, featDates: {} });
  assert.equal(normalizeStats({ modes: { ia: 2 } }).modes.amis, 0);
  assert.deepEqual(normalizeStats({ featDates: { recrue: '2026-12-15' } }).featDates, { recrue: '2026-12-15' }, 'les dates des hauts faits sont gardées');
});

test('duel contre l\'IA : factions jouée, gagnée, affrontée (une fois par duel), héros, sans leurres', () => {
  const g = duel('A', nains, elfes);
  g.heroes.push(hero('Leurre', 'A', 'kawap', { decoy: true }));
  const s = addGame(null, g, { mode: 'ia', me: 'A' });
  assert.deepEqual(s.modes, { ia: 1, amis: 0, ligne: 0 });
  assert.deepEqual(s.played, { nain: 1 });
  assert.deepEqual(s.won, { nain: 1 });
  assert.deepEqual(s.faced, { elfe: 1 });
  assert.deepEqual(s.heroes, { Bawal: 1, Durgo: 1, Kili: 1 });
  const lost = addGame(s, duel('A', nains, elfes), { mode: 'ia', me: 'B' }); // le joueur avait les elfes, et perd
  assert.deepEqual(lost.played, { nain: 1, elfe: 1 });
  assert.deepEqual(lost.won, { nain: 1 });
  assert.deepEqual(lost.faced, { elfe: 1, nain: 1 });
  assert.equal(lost.modes.ia, 2);
});

test('duel entre amis : seulement compté', () => {
  const s = addGame(null, duel('A', nains, elfes), { mode: 'amis' });
  assert.deepEqual(s.modes, { ia: 0, amis: 1, ligne: 0 });
  assert.deepEqual(s.played, {});
  assert.deepEqual(s.heroes, {});
});

test('podiums : du plus grand au plus petit, puis par nom, sans les zéros', () => {
  assert.deepEqual(topOf({ nain: 2, elfe: 5, gnome: 2, kawap: 0, drakko: 1 }, 3), [
    { key: 'elfe', count: 5 }, { key: 'gnome', count: 2 }, { key: 'nain', count: 2 },
  ]);
  assert.deepEqual(topOf(undefined, 3), []);
});

test('résumé : pourcentages, modes, duels d\'avant les statistiques', () => {
  let stats = null;
  for (let i = 0; i < 3; i++) stats = addGame(stats, duel(i ? 'A' : 'B', nains, elfes), { mode: 'ia', me: 'A' });
  stats = addGame(stats, duel('A', nains, elfes), { mode: 'amis' });
  const sum = statsSummary({ games: 7, wins: 4, stats }); // 4 duels contre l'IA joués avant les statistiques
  assert.equal(sum.winRate, 57);
  assert.equal(sum.lossRate, 43);
  assert.equal(sum.losses, 3);
  assert.deepEqual(sum.modes, { ia: 7, amis: 1, ligne: 0 });
  assert.equal(sum.legacyGames, 4);
  assert.deepEqual(sum.played, [{ key: 'nain', count: 3 }]);
  assert.deepEqual(sum.won, [{ key: 'nain', count: 2 }]);
  assert.equal(sum.heroes.length, 3);
  const none = statsSummary({});
  assert.equal(none.winRate + none.lossRate, 0);
  assert.equal(none.legacyGames, 0);
});
