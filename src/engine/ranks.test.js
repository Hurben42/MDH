import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, skillBlocker } from './game.js';
import { grantXp, bonusXp } from './core.js';
import { awakenOptions, initialUnlocked, skillRank } from './ranks.js';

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

test('orbes : elles n\'éveillent pas directement une compétence, même en nombre', () => {
  const s = battle();
  s.orbs.A = 10;
  assert.deepEqual(awakenOptions(getHero(s, 'A:Gramdah')), []);
  assert.throws(() => applyAction(s, { type: 'AWAKEN', heroId: 'A:Gramdah', index: idx('Gramdah', 'Purificateur'), source: 'orbs' }), /point d'éveil/);
  assert.equal(s.orbs.A, 10);
});

test('XP de bonus : une fois par activation et par type', () => {
  const s = structuredClone(battle());
  const k = getHero(s, 'A:Kaliana');
  bonusXp(s, k, 'cond');
  bonusXp(s, k, 'cond');
  bonusXp(s, k, 'heal');
  assert.equal(k.xp, 2);
});

test('éveil automatique : un point qui n\'a qu\'une compétence possible la débloque tout seul', () => {
  // Gramdah n'a qu'une compétence de rang II : à 3 XP, elle s'éveille sans rien demander.
  let s = structuredClone(battle());
  grantXp(s, getHero(s, 'A:Gramdah'), 3);
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Kaliana' });
  const g = getHero(s, 'A:Gramdah');
  assert.ok(g.unlocked.includes(idx('Gramdah', 'Purificateur')));
  assert.deepEqual(g.awaken, []);
  const ev = s.events.find((e) => e.type === 'awaken' && e.heroId === 'A:Gramdah');
  assert.deepEqual([ev.skill, ev.auto], [idx('Gramdah', 'Purificateur'), true]);

  // À 6 XP, deux ultimes restent : le joueur choisit. Une fois l'une prise, le point suivant n'a plus qu'un choix.
  s = structuredClone(s);
  grantXp(s, getHero(s, 'A:Gramdah'), 3);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  assert.deepEqual(getHero(s, 'A:Gramdah').awaken, [3]);
  s = applyAction(s, { type: 'AWAKEN', heroId: 'A:Gramdah', index: idx('Gramdah', 'Colère des dieux') });
  s = structuredClone(s);
  grantXp(s, getHero(s, 'A:Gramdah'), 4); // 10 XP : dernier point, dernière compétence
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'B:Faria' });
  const done = getHero(s, 'A:Gramdah');
  assert.equal(done.unlocked.length, done.competences.length);
  assert.deepEqual(done.awaken, []);
});

test('éveil automatique : avec deux compétences du même rang, le choix reste au joueur', () => {
  let s = structuredClone(battle());
  grantXp(s, getHero(s, 'A:Bawal'), 3); // Bawal a deux compétences de rang II
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Kaliana' });
  assert.deepEqual(getHero(s, 'A:Bawal').awaken, [2]);
  assert.deepEqual(awakenOptions(getHero(s, 'A:Bawal')).map((o) => [o.rank, o.byXp]), [[2, true], [2, true]]);
  // Sans point d'éveil, rien à éveiller.
  assert.deepEqual(awakenOptions(getHero(s, 'A:Gramdah')), []);
});

test('héros sans compétence de rang II (Brakkar) : rien à 3 XP, le point vient au palier de 6 XP', () => {
  let s = structuredClone(battle(['Brakkar', 'Kaliana', 'Bawal']));
  const b = getHero(s, 'A:Brakkar');
  assert.ok(!b.competences.some((c, i) => !b.unlocked.includes(i) && skillRank(c) === 2), 'aucun rang II verrouillé');
  grantXp(s, b, 3);
  assert.deepEqual(b.awaken, [], 'pas de point inutilisable');
  assert.match(s.log.at(-1).text, /aucune compétence de rang II/);
  assert.ok(!s.events.some((e) => e.type === 'awaken'), 'pas d\'annonce « Éveil ! »');
  // Ancienne partie avec un point de rang II déjà donné : il disparaît.
  b.awaken = [2];
  s = applyAction(s, { type: 'ACTIVATE', heroId: 'A:Kaliana' });
  assert.deepEqual(getHero(s, 'A:Brakkar').awaken, []);
  // À 6 XP, l'ultime est à portée : il s'éveille (seule compétence possible).
  s = structuredClone(s);
  grantXp(s, getHero(s, 'A:Brakkar'), 3);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  const done = getHero(s, 'A:Brakkar');
  assert.equal(done.unlocked.length, done.competences.length);
});
