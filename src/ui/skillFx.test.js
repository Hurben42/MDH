import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SKILL_FX, AREA_FX, FX_STYLE, FX_FRAME_MS, FX_TOTAL_MS, fxFrame, skillFx } from './skillFx.js';
import { SKILL_DEFS } from '../engine/skillDefs.js';

const meta = JSON.parse(readFileSync(new URL('../assets/fx/fx.json', import.meta.url)));

test('un effet joue ses images dans l\'ordre puis s\'efface', () => {
  assert.equal(fxFrame(-1), null);
  assert.equal(fxFrame(0).index, 0);
  assert.equal(fxFrame(FX_FRAME_MS[0] + 1).index, 1);
  assert.equal(fxFrame(FX_FRAME_MS[0] + FX_FRAME_MS[1] + 1).index, 2);
  const end = fxFrame(FX_TOTAL_MS - 1);
  assert.equal(end.index, 4);
  assert.ok(end.alpha < 0.05);
  assert.equal(fxFrame(FX_TOTAL_MS), null);
});

test('un effet ne secoue le plateau qu\'autour de son apogée', () => {
  assert.equal(fxFrame(10).shake, 0);
  assert.ok(fxFrame(FX_FRAME_MS[0] + FX_FRAME_MS[1] + 5).shake > 0.9);
  assert.equal(fxFrame(FX_TOTAL_MS - 10).shake, 0);
});

test('chaque compétence reliée à un effet a une zone ou une cible, et l\'effet est découpé', () => {
  for (const [key, fx] of Object.entries(SKILL_FX)) {
    const def = SKILL_DEFS[key];
    assert.ok(def?.area || def?.passive === 'briseGlaciale' || ['enemy', 'self', 'ally', 'allyOrSelf'].includes(def?.target), `${key} n'a ni zone ni cible`);
    assert.ok(meta[fx], `effet ${fx} absent de fx.json`);
    assert.ok(FX_STYLE[fx], `effet ${fx} sans mise en scène`);
  }
  assert.equal(skillFx('Aata', 'Saccageur'), 'seisme');
  assert.equal(skillFx('Aata', 'Rage'), undefined);
});

test('une zone sans compétence (Sprit, Fracas) prend le premier effet qui a ses images', () => {
  for (const list of Object.values(AREA_FX)) assert.ok(list.some((fx) => meta[fx] && FX_STYLE[fx]));
  assert.equal(skillFx('Alfred', 'Sprit de feu', (fx) => !!meta[fx]), 'sprit-feu');
  assert.equal(skillFx('Alfred', 'Sprit de feu', (fx) => fx !== 'sprit-feu'), 'brasier');
  assert.equal(skillFx('Slam', 'Fracas', (fx) => !!meta[fx]), 'seisme');
});
