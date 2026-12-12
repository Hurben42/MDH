import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { CREDITS, creditsByAuthor } from './credits.js';

const audio = (dir) => readdirSync(new URL(`../assets/${dir}/`, import.meta.url))
  .filter((f) => /\.(mp3|ogg|m4a|wav)$/.test(f)).map((f) => `${dir}/${f}`);

test('chaque musique et chaque effet du jeu a sa ligne de crédit, et rien de plus', () => {
  const files = [...audio('music'), ...audio('sfx')].sort();
  assert.deepEqual(CREDITS.map((c) => c.file).sort(), files);
});

test('chaque crédit a un titre, un usage, une licence et un lien Pixabay', () => {
  for (const c of CREDITS) {
    assert.ok(c.title && c.usage, c.file);
    assert.equal(c.license, 'Pixabay Content License', c.file);
    if (c.author) assert.match(c.url, /^https:\/\/pixabay\.com\/(music|sound-effects)\/[a-z0-9-]+-\d+\/$/, c.file);
    if (c.authorUrl) assert.match(c.authorUrl, /^https:\/\/pixabay\.com\/users\/[a-z0-9_-]+-\d+\/$/, c.file);
  }
});

test('regroupement par auteur : chaque piste une seule fois', () => {
  const groups = creditsByAuthor();
  assert.equal(groups.reduce((n, g) => n + g.tracks.length, 0), CREDITS.length);
  assert.equal(new Set(groups.map((g) => g.author)).size, groups.length);
});
