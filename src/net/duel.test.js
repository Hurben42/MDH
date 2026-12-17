// Duel en ligne : le code d'invitation, et le journal d'actions remis dans l'ordre à la réception.
import test from 'node:test';
import assert from 'node:assert/strict';
import { actionInbox, cleanCode, codeFromAddress, CODE_ALPHABET } from './duel.js';

test('Code d\'invitation : minuscules, espaces, tirets et lien entier sont acceptés', () => {
  assert.equal(cleanCode('abc-def'), 'ABCDEF');
  assert.equal(cleanCode('  k7 m2 pq '), 'K7M2PQ');
  assert.equal(cleanCode('https://exemple.fr/?partie=K7M2PQ&reseau=local'), 'K7M2PQ');
  assert.equal(codeFromAddress('?partie=k7m2pq'), 'K7M2PQ');
  assert.equal(codeFromAddress('?demo=1'), '');
});

test('Code d\'invitation : jamais de caractère ambigu (I, O, 0, 1)', () => {
  for (const c of 'IO01') assert.ok(!CODE_ALPHABET.includes(c));
  assert.equal(cleanCode('IO01AB'), 'AB');
});

const row = (seq) => ({ seq, action: { type: `A${seq}` }, by: 'x' });

test('Journal : livré dans l\'ordre, même reçu dans le désordre ou en double', () => {
  const got = [];
  const inbox = actionInbox(0, (r) => got.push(r.seq));
  [row(2), row(1), row(1), row(3), row(2)].forEach((r) => inbox.push(r));
  assert.deepEqual(got, [1, 2, 3]);
  assert.equal(inbox.next, 4);
});

test('Journal : une action manquante est relue sur le serveur', async () => {
  const got = [], asked = [];
  const server = [row(1), row(2), row(3), row(4)];
  const inbox = actionInbox(1, (r) => got.push(r.seq), async (n) => { asked.push(n); return server.filter((r) => r.seq > n); });
  inbox.push(row(4)); // les actions 2 et 3 ne sont jamais arrivées
  await inbox.catchUp();
  assert.deepEqual(asked, [1]);
  assert.deepEqual(got, [2, 3, 4]);
});

test('Journal : une page rechargée rejoue tout ce qui a déjà été joué', async () => {
  const got = [];
  const inbox = actionInbox(0, (r) => got.push(r.seq), async () => [row(1), row(2), row(3)]);
  await inbox.catchUp();
  inbox.push(row(3)); // doublon du temps réel
  inbox.push(row(4));
  assert.deepEqual(got, [1, 2, 3, 4]);
});
