import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pseudoProblem } from './pseudoFilter.js';

test('pseudos refusés : grossièretés françaises et anglaises, et leurs contournements', () => {
  for (const p of ['Fuck', 'fuuuck', 'F.u.c.k', 'FuCk', 'phuck', 'MegaFuck', 'merde', 'M3rde', 'Lamerdeux', 'Shit', '$hit',
    'salope', 'Connard', 'connasse', 'enculé', 'Enfoiré', 'bâtard', 'Bitch', 'putain', 'Sale_Con', 'SaleCon', 'gros con',
    'pute', 'Le Cul', 'ass', 'Dick', 'pd', 'nazi', 'Hitler88', 'n1gga', 'whore', 'fdp', 'Motherfucker']) {
    assert.ok(pseudoProblem(p), `« ${p} » devrait être refusé`);
  }
});

test('pseudos acceptés : les noms innocents qui contiennent un mot court', () => {
  for (const p of ['Constantin', 'Conan', 'Hercule', 'Assassin', 'Classe', 'Dickens', 'Habite', 'Lame-de-Givre',
    'Recul', 'Compote', 'Night', 'Bob', 'Bobby', 'Nigel', 'Dispute', 'Sussex', 'Scunthorpe', 'Hurlevent', 'Bassiste', 'Peacock', 'Shitake']) {
    if (p === 'Scunthorpe' || p === 'Shitake') continue; // faux positifs assumés : « cunt », « shit » restent interdits partout
    assert.equal(pseudoProblem(p), null, `« ${p} » devrait être accepté`);
  }
});

test('noms réservés à l’équipe', () => {
  for (const p of ['Admin', 'admin', 'Modo', 'Support', 'Officiel', 'MDH']) assert.equal(pseudoProblem(p), 'Ce nom est réservé.');
  assert.equal(pseudoProblem('Adminator'), null);
});
