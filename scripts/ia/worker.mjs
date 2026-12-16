/**
 * Fil de calcul de l'entraînement : reçoit une partie à jouer ({ id, teamA, teamB, mapId, seed, brainA, brainB })
 * et renvoie son résultat. brainX : { which: 'new' | 'old', weights, smart } — 'old' : le cerveau figé
 * (legacy/brain.mjs) ; 'new' : src/ai/brain.js avec les poids donnés.
 */
import { parentPort } from 'node:worker_threads';
import { readFileSync } from 'node:fs';
import { playMatch } from './match.mjs';
import * as NEW from '../../src/ai/brain.js';
import * as OLD from './legacy/brain.mjs';

const HEROES = JSON.parse(readFileSync(new URL('../../src/data/HerosData.json', import.meta.url))).HerosData;
const byName = (names) => names.map((n) => HEROES.find((h) => h.nom === n));
const brain = (b) => (b.which === 'old' ? { mod: OLD, level: 'difficile' } : { mod: NEW, weights: b.weights, smartPlacement: !!b.smart });

parentPort.on('message', (t) => {
  try {
    const r = playMatch({ teamA: byName(t.teamA), teamB: byName(t.teamB), mapId: t.mapId, seed: t.seed, brainA: brain(t.brainA), brainB: brain(t.brainB) });
    parentPort.postMessage({ ...t, ...r });
  } catch (e) {
    parentPort.postMessage({ ...t, error: String(e?.stack ?? e).slice(0, 500) });
  }
});
