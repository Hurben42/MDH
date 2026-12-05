import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, skillBlocker } from './game.js';
import { grantXp, bonusXp } from './core.js';
import { initialUnlocked, skillRank } from './ranks.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const byName = (n) => HEROS.find((h) => h.nom === n);
const idx = (nom, comp) => byName(nom).competences.findIndex((c) => c.nom === comp);
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };

const map = {
  width: 12, height: 12, obstacles: [],
  startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) },
};

/** Partie en combat avec de vrais héros (progression non modifiée), A actif. */
function battle(a = ['Gramdah', 'Kaliana', 'Bawal'], b = ['Faria', 'Baldur', 'Thorak']) {
  let s = createGame({ teamA: a.map(byName), teamB: b.map(byName), map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i]}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i]}`, x: 11, y: i });
  }
  return s;
}

test('rangs : passive et 1-2 PE = I, 3 PE = II, 4-5 PE = III', () => {
  assert.equal(skillRank({ pe: 'Passif' }), 1);
  assert.equal(skillRank({ pe: '2 PE' }), 1);
  assert.equal(skillRank({ pe: '3 PE' }), 2);
  assert.equal(skillRank({ pe: '5 PE' }), 3);
});

test('compétences de départ : rang I, complétées jusqu\'à deux par les moins chères', () => {
  // Gramdah : 2, 4, 1, 3, 5 PE → Vent violent et Illumination.
  assert.deepEqual(initialUnlocked(byName('Gramdah').competences), [idx('Gramdah', 'Vent violent'), idx('Gramdah', 'Illumination')].sort());
  // Une seule compétence de rang I : la moins chère des autres est offerte.
  assert.deepEqual(initialUnlocked([{ pe: 'Passif' }, { pe: '5 PE' }, { pe: '3 PE' }]), [0, 2]);
  // Héros à 3 compétences bon marché : tout est acquis.
  assert.deepEqual(initialUnlocked(byName('Kaliana').competences), [0, 1, 2]);
});

test('une compétence verrouillée ne se lance pas', () => {
  let s = battle();
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Gramdah' });
  const colere = idx('Gramdah', 'Colère des dieux');
  assert.match(skillBlocker(s, getHero(s, 'A:Gramdah'), colere), /Verrouillée \(rang III\)/);
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: colere, cell: { x: 5, y: 1 } }), /Verrouillée/);
});

test('paliers d\'XP : 3 XP → rang II, 6 XP → rang III, la Maîtrise à 10 XP', () => {
  let s = structuredClone(battle());
  const g = getHero(s, 'A:Gramdah');
  grantXp(s, g, 3);
  assert.deepEqual(g.awaken, [2]);
  assert.ok(s.events.some((e) => e.type === 'awaken'));
  assert.throws(() => applyAction(s, { type: 'AWAKEN', heroId: 'A:Gramdah', index: idx('Gramdah', 'Colère des dieux') }), /rang III/);
  s = applyAction(s, { type: 'AWAKEN', heroId: 'A:Gramdah', index: idx('Gramdah', 'Purificateur') });
  assert.ok(getHero(s, 'A:Gramdah').unlocked.includes(idx('Gramdah', 'Purificateur')));
  assert.deepEqual(getHero(s, 'A:Gramdah').awaken, []);

  s = structuredClone(s);
  grantXp(s, getHero(s, 'A:Gramdah'), 3); // 6 XP
  s = applyAction(s, { type: 'AWAKEN', heroId: 'A:Gramdah', index: idx('Gramdah', 'Colère des dieux') });
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Gramdah' });
  assert.doesNotMatch(skillBlocker(s, getHero(s, 'A:Gramdah'), idx('Gramdah', 'Colère des dieux')) ?? '', /Verrouillée/);

  s = structuredClone(s);
  const g2 = getHero(s, 'A:Gramdah');
  g2.pv = 10;
  grantXp(s, g2, 4); // 10 XP
  assert.equal(g2.mastery, true);
  assert.equal(g2.stats.PV, byName('Gramdah').stats.PV + 1);
  assert.equal(g2.pv, 12, 'Maîtrise : soin de 2 PV');
});

test('orbes : 2 orbes éveillent un rang II, jamais un rang III', () => {
  let s = battle();
  s.orbs.A = 2;
  assert.throws(() => applyAction(s, { type: 'AWAKEN', heroId: 'A:Gramdah', index: idx('Gramdah', 'Colère des dieux'), source: 'orbs' }), /rang II/);
  s = applyAction(s, { type: 'AWAKEN', heroId: 'A:Gramdah', index: idx('Gramdah', 'Purificateur'), source: 'orbs' });
  assert.equal(s.orbs.A, 0);
  assert.ok(getHero(s, 'A:Gramdah').unlocked.includes(idx('Gramdah', 'Purificateur')));
  assert.throws(() => applyAction(s, { type: 'AWAKEN', heroId: 'A:Kaliana', index: 0, source: 'orbs' }), /déjà éveillée/);
});

test('XP de bonus : une fois par activation et par type', () => {
  const s = structuredClone(battle());
  const k = getHero(s, 'A:Kaliana');
  bonusXp(s, k, 'cond');
  bonusXp(s, k, 'cond');
  bonusXp(s, k, 'heal');
  assert.equal(k.xp, 2);
});
