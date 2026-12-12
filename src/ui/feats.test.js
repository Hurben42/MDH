import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FEATS, duelFeats, featsXp, rankOf, unlockedFeats } from './feats.js';

const hero = (id, team, faction, alive = true) => ({ id, team, faction, alive });
const game = (over) => ({
  winner: 'A', endReason: 'ko', tdj: 5, banners: {},
  heroes: [hero('a1', 'A', 'nain'), hero('a2', 'A', 'nain'), hero('a3', 'A', 'nain'), hero('b1', 'B', 'elfe', false), hero('b2', 'B', 'elfe', false), hero('b3', 'B', 'elfe', false)],
  roundStats: { 1: { a1: { kills: 1 } }, 2: { a1: { kills: 2 }, a2: { healed: 12 } } },
  ...over,
});

test('identifiants des hauts faits uniques', () => {
  assert.equal(new Set(FEATS.map((f) => f.id)).size, FEATS.length);
});

test('victoire sans perte, en Difficile, avec une faction', () => {
  const got = duelFeats(game(), { me: 'A', level: 'difficile', totals: { games: 1, wins: 1 } });
  for (const id of ['premiere-victoire', 'victoire-difficile', 'sans-egratignure', 'faction-nain', 'massacre']) assert.ok(got.includes(id), id);
  assert.ok(!got.includes('tour-de-force')); // 1 puis 2 K.O. : jamais 3 dans le même tour
  assert.ok(!got.includes('eclair'));
});

test('exploits : tour de force, éclair, dernier debout ; rien de déjà acquis', () => {
  const g = game({ tdj: 3, roundStats: { 2: { a1: { kills: 2 }, a2: { kills: 1 } } } });
  g.heroes[1].alive = false; g.heroes[2].alive = false;
  const got = duelFeats(g, { me: 'A', level: 'normal', totals: { games: 4, wins: 2 }, owned: new Set(['premiere-victoire']) });
  for (const id of ['tour-de-force', 'eclair', 'dernier-debout', 'victoire-normal']) assert.ok(got.includes(id), id);
  assert.ok(!got.includes('premiere-victoire'));
});

test('défaite : pas de haut fait de victoire', () => {
  const got = duelFeats(game({ winner: 'B' }), { me: 'A', level: 'facile', totals: { games: 10, wins: 0 } });
  assert.ok(got.includes('duels-10'));
  assert.ok(!got.some((id) => id.startsWith('victoire') || id === 'premiere-victoire'));
});

test('leçons, XP et rangs', () => {
  const ids = unlockedFeats(['vétéran-inconnu', 'victoires-10'], ['but']);
  assert.ok(ids.has('lecon-but') && ids.has('victoires-10') && ids.size === 2);
  assert.equal(featsXp(ids), 30);
  assert.equal(rankOf(1).name, 'Recrue');
  assert.equal(rankOf(12).name, 'Chevalier');
  assert.equal(rankOf(80).name, 'Légende');
});
