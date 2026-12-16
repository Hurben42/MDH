// Les dix héros ajoutés (un par faction) : chaque mécanisme neuf de leurs compétences.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, heroOptions, moveOptions, skillTargets, effStat, rangedTargets, attackPreview, spikeTurnsLeft, startTdj } from './game.js';
import { addCondition, critFace, dotOf, castsMagic, rangedStat } from './core.js';
import { strike } from './combat.js';
import { initialUnlocked } from './ranks.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const byName = (n) => HEROS.find((h) => h.nom === n);
/** rng qui renvoie les faces de dés données (1-6), dans l'ordre (en boucle). */
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom, stats = {}) => ({
  nom, faction: 'test', role: 'Guerrier', competences: [],
  stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 0, PE: 3, ...stats },
});
const map = {
  width: 12, height: 12, obstacles: [],
  startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) },
};
function battle(a, b, pos = {}) {
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i].nom}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i].nom}`, x: 11, y: i });
  }
  for (const [id, [x, y]] of Object.entries(pos)) Object.assign(getHero(s, id), { x, y });
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  return s;
}
const act = (s, id) => applyAction(s, { type: 'ACTIVATE', heroId: id });
const skill = (nom, comp) => byName(nom).competences.findIndex((c) => c.nom === comp);
const use = (s, nom, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: skill(nom, comp), ...extra }, rng);
const foes = () => [plain('E'), plain('F'), plain('G')];
const friends = () => [plain('X'), plain('Y')];
const hasCond = (h, nom) => h.conditions.some((c) => c.nom === nom);

test('Venin du boa : 2 cibles au plus, un dé chacune (Antidote comme Morsure lente)', () => {
  let s = battle([byName('Maboa'), ...friends()], foes(), { 'A:Maboa': [1, 1], 'A:X': [9, 9], 'A:Y': [5, 5] });
  getHero(s, 'A:X').pv = 10; getHero(s, 'A:Y').pv = 10;
  s = act(s, 'A:Maboa');
  // 2 dés : 6 (X), 2 (Y, raté) ; le 3e dé n'est pas lancé.
  s = use(s, 'Maboa', 'Venin du boa', { variant: 0, targetIds: ['A:X', 'A:Y'] }, dice(6, 2, 5));
  assert.equal(getHero(s, 'A:X').pv, 11);
  assert.equal(getHero(s, 'A:Y').pv, 10);
  // Un seul allié choisi : un seul dé.
  let one = battle([byName('Maboa'), ...friends()], foes(), { 'A:Maboa': [1, 1], 'A:X': [9, 9] });
  getHero(one, 'A:X').pv = 10;
  one = act(one, 'A:Maboa');
  one = use(one, 'Maboa', 'Venin du boa', { variant: 0, targetIds: ['A:X'] }, dice(6, 6));
  assert.equal(getHero(one, 'A:X').pv, 11);

  let r = battle([byName('Maboa'), ...friends()], foes(), { 'A:Maboa': [1, 1], 'B:E': [10, 10], 'B:F': [10, 0] });
  r = act(r, 'A:Maboa');
  r = use(r, 'Maboa', 'Venin du boa', { variant: 1, targetIds: ['B:E', 'B:F'] }, dice(5, 1));
  assert.ok(getHero(r, 'B:E').conditions.some((c) => c.nom === 'Poison'));
  assert.ok(!getHero(r, 'B:F').conditions.some((c) => c.nom === 'Poison'));
});

test('Charognard : +1D contre un ennemi à la moitié de ses PV', () => {
  const s = battle([byName('Maboa'), ...friends()], foes(), { 'A:Maboa': [5, 5], 'B:E': [6, 5] });
  const m = getHero(s, 'A:Maboa'), e = getHero(s, 'B:E');
  const n = () => strike(s, m, e, { kind: 'melee', consumeNext: false }, dice(1)).atkDice.length;
  assert.equal(n(), 3);
  e.pv = 10;
  assert.equal(n(), 4);
});

test('Sonar révèle les invisibles ; Écholocation : jamais aveuglé, voit les invisibles de près', () => {
  let s = battle([byName('Tavaké'), ...friends()], foes(), { 'A:Tavaké': [1, 1], 'B:E': [9, 9], 'B:F': [3, 1] });
  getHero(s, 'B:E').invisible = true;
  getHero(s, 'B:F').invisible = true;
  s = act(s, 'A:Tavaké');
  assert.ok(rangedTargets(s).some((t) => t.id === 'B:F'), 'à 2 cases, il le voit');
  addCondition(s, getHero(s, 'A:Tavaké'), 'Aveuglement');
  assert.ok(!getHero(s, 'A:Tavaké').conditions.length);
  s = use(s, 'Tavaké', 'Sonar', { cell: { x: 9, y: 9 } });
  assert.equal(getHero(s, 'B:E').invisible, false);
});

test('Marteau consacré : le coup blesse, l\'allié le plus mal en point à 2 cases récupère 2 PV', () => {
  let s = battle([byName('Bromm'), ...friends()], foes(), { 'A:Bromm': [3, 3], 'A:X': [4, 4], 'A:Y': [9, 9], 'B:E': [3, 4] });
  getHero(s, 'A:X').pv = 10;
  getHero(s, 'A:Y').pv = 5; // plus mal en point, mais trop loin
  s = act(s, 'A:Bromm');
  s = use(s, 'Bromm', 'Marteau consacré', { targetId: 'B:E' }, dice(6));
  assert.ok(getHero(s, 'B:E').pv < 20, 'le coup blesse');
  assert.equal(getHero(s, 'A:X').pv, 12);
  assert.equal(getHero(s, 'A:Y').pv, 5);
});

test('Sceau du châtiment : le piège frappe le premier ennemi, dégâts compris', () => {
  let s = battle([byName('Bromm'), ...friends()], foes(), { 'A:Bromm': [3, 3], 'B:E': [6, 3] });
  s = act(s, 'A:Bromm');
  s = use(s, 'Bromm', 'Sceau du châtiment', { cell: { x: 5, y: 3 } });
  assert.equal(s.traps.at(-1).effects.some((e) => e.dmg === 2), true);
});

test('Esprit du vent : invisible, téléportation, jamais à 2 cases d\'un ennemi', () => {
  let s = battle([byName('Nahuk'), ...friends()], foes(), { 'A:Nahuk': [2, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Nahuk');
  s = use(s, 'Nahuk', 'Esprit du vent');
  const n = getHero(s, 'A:Nahuk');
  assert.ok(n.invisible && n.windWalk);
  const cells = [...moveOptions(s).values()];
  assert.ok(cells.length > 0);
  assert.ok(cells.every((c) => Math.max(Math.abs(c.x - 6), Math.abs(c.y - 5)) > 2));
  assert.equal(heroOptions(s).run, false);
});

test('Traqueur : +1D et +1 DMG en attaquant invisible', () => {
  const s = battle([byName('Nahuk'), ...friends()], foes(), { 'A:Nahuk': [5, 5], 'B:E': [6, 5] });
  const h = getHero(s, 'A:Nahuk'), e = getHero(s, 'B:E');
  const seen = strike(s, h, e, { kind: 'melee', consumeNext: false }, dice(4));
  h.invisible = true;
  const hidden = strike(s, h, e, { kind: 'melee', consumeNext: false }, dice(4));
  assert.equal(hidden.atkDice.length, seen.atkDice.length + 1);
  assert.equal(hidden.damage, seen.damage + 2);
});

test('Fenka : Visée mécanique (moitié des dés, critique 3+) et Vol à la tire', () => {
  let s = battle([byName('Fenka'), ...friends()], foes(), { 'A:Fenka': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Fenka');
  s = use(s, 'Fenka', 'Visée mécanique', { targetId: 'B:E' }, dice(3));
  assert.equal(s.lastEvent.atkDice.length, 2);
  assert.equal(s.lastEvent.crits, 2);
  // 10 - 2 (Visée) + 1 volé ; l'adversaire en perd 1.
  assert.deepEqual([s.pe.A, s.pe.B], [9, 9]);
});

test('Tapis dans l\'ombre : un critique sur un ennemi, +1D DEF tout le tour de jeu suivant (seulement le suivant)', () => {
  const endTdj = (s0) => {
    let s = s0;
    for (const id of ['A:Fenka', 'B:E', 'A:X', 'B:F', 'A:Y', 'B:G']) {
      if (getHero(s, id).activated) continue;
      s = applyAction(act(s, id), { type: 'END_ACTIVATION' });
    }
    return s.phase === 'CLEANUP' ? applyAction(s, { type: 'END_TDJ' }) : s;
  };
  let s = battle([byName('Fenka'), ...friends()], foes(), { 'A:Fenka': [5, 5], 'B:E': [6, 5] });
  const def0 = effStat(getHero(s, 'A:Fenka'), 'DEF');
  s = act(s, 'A:Fenka');
  s = use(s, 'Fenka', 'Visée mécanique', { targetId: 'B:E' }, dice(3));
  assert.ok(s.lastEvent.crits > 0);
  assert.equal(effStat(getHero(s, 'A:Fenka'), 'DEF'), def0, 'pas tout de suite');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = endTdj(s);
  assert.equal(s.tdj, 2);
  assert.equal(effStat(getHero(s, 'A:Fenka'), 'DEF'), def0 + 1, 'au tour de jeu suivant');
  assert.ok(getHero(s, 'A:Fenka').mods.some((m) => m.src === 'Tapis dans l\'ombre'));
  s = endTdj(s);
  assert.equal(effStat(getHero(s, 'A:Fenka'), 'DEF'), def0, 'et pas au-delà, sans nouveau critique');

  // Sans critique : rien.
  let r = battle([byName('Fenka'), ...friends()], foes(), { 'A:Fenka': [5, 5], 'B:E': [6, 5] });
  r = act(r, 'A:Fenka');
  r = applyAction(r, { type: 'MELEE', targetId: 'B:E' }, dice(4));
  assert.equal(r.lastEvent.crits, 0);
  r = applyAction(r, { type: 'END_ACTIVATION' });
  r = endTdj(r);
  assert.equal(effStat(getHero(r, 'A:Fenka'), 'DEF'), def0);
});

test('Fumigène à vapeur : Fenka traverse le décor de sa fumée', () => {
  let s = battle([byName('Fenka'), ...friends()], foes(), { 'A:Fenka': [2, 5] });
  s.map = { ...s.map, obstacles: [{ x: 3, y: 5 }, { x: 3, y: 4 }, { x: 3, y: 6 }, { x: 2, y: 4 }, { x: 2, y: 6 }, { x: 1, y: 4 }, { x: 1, y: 5 }, { x: 1, y: 6 }] };
  s = act(s, 'A:Fenka');
  assert.equal(moveOptions(s).size, 0, 'enfermée');
  s = use(s, 'Fenka', 'Fumigène à vapeur', { cell: { x: 2, y: 5 } });
  assert.ok(moveOptions(s).has('4,5'));
  assert.ok(!moveOptions(s).has('3,5'), 'elle ne s\'arrête pas dans un obstacle');
});

test('Étreinte des branches : la cible ne peut pas se désengager ; Bois sec : la brûlure coûte 2 PV', () => {
  let s = battle([byName('Vivécorce'), ...friends()], foes(), { 'A:Vivécorce': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Vivécorce');
  s = use(s, 'Vivécorce', 'Étreinte des branches', { targetId: 'B:E' });
  assert.equal(getHero(s, 'B:E').heldBy, 'A:Vivécorce');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E');
  assert.equal(heroOptions(s).disengage, false);
  assert.throws(() => applyAction(s, { type: 'DISENGAGE' }));

  const r = battle([byName('Vivécorce'), ...friends()], foes());
  const v = getHero(r, 'A:Vivécorce');
  addCondition(r, v, 'Brûlure');
  let t = r;
  for (const id of ['A:Vivécorce', 'B:E', 'A:X', 'B:F', 'A:Y', 'B:G']) t = applyAction(act(t, id), { type: 'END_ACTIVATION' });
  if (t.phase === 'CLEANUP') t = applyAction(t, { type: 'END_TDJ' });
  assert.equal(getHero(t, 'A:Vivécorce').pv, 12);
});

test('Lancer de tronc : le premier critique à distance du tour rapporte 2 XP', () => {
  const s = battle([byName('Vivécorce'), ...friends()], foes(), { 'A:Vivécorce': [2, 5], 'B:E': [6, 5] });
  const v = getHero(s, 'A:Vivécorce');
  strike(s, v, getHero(s, 'B:E'), { kind: 'ranged', consumeNext: false }, dice(6, 1, 1));
  assert.equal(v.xp, 2);
  strike(s, v, getHero(s, 'B:E'), { kind: 'ranged', consumeNext: false }, dice(6, 1, 1));
  assert.equal(v.xp, 3);
});

test('Mouza : critique sur 5+ (Étincelle)', () => {
  const s = battle([byName('Mouza'), ...friends()], foes());
  assert.equal(critFace(getHero(s, 'A:Mouza')), 5);
});

test('Ymir : stalagmites (il les traverse, Runes de givre), stalactites (Sang glacé), pas de course', () => {
  let s = battle([byName('Ymir'), ...friends()], foes(), { 'A:Ymir': [5, 5], 'B:E': [7, 5], 'B:F': [5, 7] });
  getHero(s, 'A:Ymir').pv = 20;
  s = act(s, 'A:Ymir');
  assert.equal(heroOptions(s).run, false);
  s = use(s, 'Ymir', 'Muraille de stalagmites');
  assert.equal(s.map.obstacles.filter((o) => o.kind === 'stalagmite').length, 8);
  assert.equal(getHero(s, 'A:Ymir').arm, 8);
  assert.ok(moveOptions(s).has('5,3'), 'il passe à travers ses stalagmites');
  assert.ok(!moveOptions(s).has('5,4'));
  s = use(s, 'Ymir', 'Chute de stalactites', { targetIds: ['B:E', 'B:F'] });
  assert.ok(['B:E', 'B:F'].every((id) => getHero(s, id).conditions.some((c) => c.nom === 'Immobilisation')));
  assert.equal(getHero(s, 'A:Ymir').pv, 24);
  // Une stalagmite abattue : un point d'armure de moins.
  s.map = { ...s.map, obstacles: s.map.obstacles.slice(1) };
  s = applyAction(s, { type: 'END_ACTIVATION' });
  assert.equal(getHero(s, 'A:Ymir').arm, 7);
});

test('Ernest : Insensible au charme, Morsure putride', () => {
  let s = battle([byName('Hotaru'), ...friends()], [byName('Ernest'), plain('F'), plain('G')], { 'A:Hotaru': [2, 5], 'B:Ernest': [5, 5] });
  s = act(s, 'A:Hotaru');
  s = use(s, 'Hotaru', 'Faux signal', { targetId: 'B:Ernest' });
  assert.deepEqual([getHero(s, 'B:Ernest').x, getHero(s, 'B:Ernest').y], [5, 5]);

  const r = battle([byName('Ernest'), ...friends()], foes(), { 'A:Ernest': [5, 5], 'B:E': [6, 5] });
  strike(r, getHero(r, 'A:Ernest'), getHero(r, 'B:E'), { kind: 'melee', consumeNext: false }, dice(5));
  assert.ok(getHero(r, 'B:E').conditions.some((c) => c.nom === 'Poison'));
});

test('Hotaru : Signal (+1D ATT pour ses alliés, plus d\'invisibilité), Synchronie, Toxines', () => {
  let s = battle([byName('Hotaru'), ...friends()], foes(), { 'A:Hotaru': [2, 5], 'A:X': [3, 5], 'A:Y': [3, 6], 'B:E': [6, 5] });
  getHero(s, 'B:E').invisible = true;
  s = act(s, 'A:Hotaru');
  assert.ok(!skillTargets(s, getHero(s, 'A:Hotaru'), skill('Hotaru', 'Signal')).includes('B:E'), 'invisible : pas visable');
  getHero(s, 'B:E').invisible = false;
  s = use(s, 'Hotaru', 'Signal', { targetId: 'B:E' });
  const x = getHero(s, 'A:X'), e = getHero(s, 'B:E');
  assert.equal(strike(s, x, e, { kind: 'melee', consumeNext: false }, dice(1)).atkDice.length, 3);
  s = use(s, 'Hotaru', 'Synchronie');
  assert.deepEqual([effStat(getHero(s, 'A:X'), 'DEF'), effStat(getHero(s, 'A:X'), 'ATT')], [1, 3]);
  // Elle en profite aussi : +1D ATT, SORT et DEF ; avec deux alliés, +1 DMG sur un dé réussi pour chacun.
  const hh = getHero(s, 'A:Hotaru');
  assert.deepEqual([effStat(hh, 'DEF'), effStat(hh, 'ATT'), effStat(hh, 'SORT')], [5, 3, 5]);
  assert.ok(hh.mods.some((m) => m.stat === 'DMG_ONCE') && getHero(s, 'A:X').mods.some((m) => m.stat === 'DMG_ONCE'));

  const r = battle([byName('Hotaru'), ...friends()], foes(), { 'A:Hotaru': [5, 5], 'B:E': [6, 5] });
  strike(r, getHero(r, 'B:E'), getHero(r, 'A:Hotaru'), { kind: 'melee', consumeNext: false }, dice(6));
  assert.ok(getHero(r, 'B:E').conditions.some((c) => c.nom === 'Poison'));
});

test('Hotaru : départ avec Signal et Synchronie ; Synchronie avec un seul allié (pas de +1 DMG), Éclair à 4 cases, Feu des lucioles, Veille vive', () => {
  const start = initialUnlocked(byName('Hotaru').competences).map((i) => byName('Hotaru').competences[i].nom);
  assert.deepEqual(start, ['Signal', 'Synchronie', 'Toxines']);
  let s = battle([byName('Hotaru'), ...friends()], foes(), { 'A:Hotaru': [2, 5], 'A:X': [3, 5], 'A:Y': [11, 0], 'B:E': [6, 5], 'B:F': [10, 9] });
  // Éclair coûte 3 PE : rang II, à éveiller (on éveille tout pour le test).
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  s = act(s, 'A:Hotaru');
  s = use(s, 'Hotaru', 'Synchronie');
  assert.equal(effStat(getHero(s, 'A:Hotaru'), 'DEF'), 5);
  assert.ok(!getHero(s, 'A:X').mods.some((m) => m.stat === 'DMG_ONCE'), 'un seul allié : pas de +1 DMG');
  s = use(s, 'Hotaru', 'Éclair');
  assert.ok(hasCond(getHero(s, 'B:E'), 'Aveuglement'), 'à 4 cases : aveuglé');

  // Feu des lucioles : 1 PV par état différent ; deux saignements comptent pour un ; Hotaru récupère 2 PV.
  let f = battle([byName('Hotaru'), ...friends()], foes(), { 'A:Hotaru': [2, 5], 'B:E': [6, 5] });
  f.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  const e = getHero(f, 'B:E');
  e.conditions.push({ nom: 'Saignement' }, { nom: 'Saignement' }, { nom: 'Poison' });
  e.mods.push({ stat: 'DEF', v: -1, until: 'tdj', src: 'test' }, { stat: 'ATT', v: 1, until: 'tdj', src: 'test' }, { stat: 'MOUV', v: 1, until: 'partie', src: 'Ciel étoilé', starAura: true });
  getHero(f, 'A:Hotaru').pv = 8;
  f = act(f, 'A:Hotaru');
  f = use(f, 'Hotaru', 'Feu des lucioles', { targetId: 'B:E' }, dice(1));
  assert.equal(getHero(f, 'B:E').pv, 20 - 4, 'saignement, poison, -DEF, +ATT ; pas l\'aura des étoiles');
  assert.equal(getHero(f, 'A:Hotaru').pv, 10);

  // Veille vive : protège l'allié adjacent sur 3+.
  const v = battle([byName('Hotaru'), ...friends()], foes(), { 'A:Hotaru': [2, 5], 'A:X': [3, 5] });
  addCondition(v, getHero(v, 'A:X'), 'Aveuglement', undefined, dice(3));
  assert.ok(!hasCond(getHero(v, 'A:X'), 'Aveuglement'), '3 : protégé');
});

test('Bois sec : la brûlure coûte 2 PV par tour à Vivécorce (et c\'est ce qu\'on affiche)', () => {
  const s = battle([byName('Vivécorce'), ...friends()], foes());
  assert.equal(dotOf(getHero(s, 'A:Vivécorce'), 'Brûlure'), 2);
  assert.equal(dotOf(getHero(s, 'A:X'), 'Brûlure'), 1);
  assert.equal(dotOf(getHero(s, 'A:Vivécorce'), 'Poison'), 1);
});

test('Poings de glace (Ymir) : rang I, +2 DMG par critique au corps à corps jusqu\'à la fin du tour', () => {
  const ymir = byName('Ymir');
  assert.equal(ymir.stats.ATT, 4);
  assert.equal(ymir.stats.CAC, 2);
  let s = battle([ymir, ...friends()], foes(), { 'A:Ymir': [3, 3], 'B:E': [4, 3] });
  const i = skill('Ymir', 'Poings de glace');
  s = act(s, 'A:Ymir');
  s = use(s, 'Ymir', 'Poings de glace');
  const y = getHero(s, 'A:Ymir'), e = getHero(s, 'B:E');
  // 2 critiques, sans défense : 2 + 2 × 2 = 6 dégâts.
  strike(s, y, e, { kind: 'melee', dice: 2, noDefense: true }, dice(6));
  assert.equal(e.pv, 14);
  assert.ok(initialUnlocked(ymir.competences).includes(i), 'acquise dès le début');
});

test('Hotaru lance des sorts : son attaque à distance est magique (SORT), pas un tir', () => {
  const s = battle([byName('Hotaru'), ...friends()], foes());
  const h = getHero(s, 'A:Hotaru');
  assert.equal(castsMagic(h), true);
  assert.equal(rangedStat(h), 'SORT');
});

test('Ymir : derrière sa muraille, le tir et la magie qui le visent lancent la moitié de leurs dés (arrondie au supérieur)', () => {
  const shooter = { ...plain('E'), stats: { ...plain('E').stats, TIR: 7, DIST: 6 } };
  let s = battle([byName('Ymir'), ...friends()], [shooter, plain('F'), plain('G')], { 'A:Ymir': [5, 5], 'B:E': [9, 5] });
  s = act(s, 'A:Ymir');
  const dice = (st) => {
    Object.assign(st, { currentPlayer: 'B', activeHeroId: 'B:E' });
    return attackPreview(st, 'A:Ymir', 'ranged').att;
  };
  assert.equal(dice(structuredClone(s)), 7);
  s = use(s, 'Ymir', 'Muraille de stalagmites');
  assert.equal(dice(structuredClone(s)), 4);
  getHero(s, 'B:E').stats.TIR = 6;
  assert.equal(dice(structuredClone(s)), 3);
  // Au corps à corps, rien ne change ; et sans stalagmite à son contact, le tir retrouve tous ses dés.
  const far = structuredClone(s);
  far.map.obstacles = far.map.obstacles.filter((o) => o.kind !== 'stalagmite');
  assert.equal(dice(far), 6);
  // Le jet lui-même : 3 dés lancés, pas 6.
  const live = structuredClone(s);
  Object.assign(live, { currentPlayer: 'B', activeHeroId: 'B:E' });
  let rolled = 0;
  strike(live, getHero(live, 'B:E'), getHero(live, 'A:Ymir'), { kind: 'ranged' }, () => { rolled += 1; return 0.01; });
  assert.ok(live.events?.some((e) => e.text === 'Muraille') ?? true);
  assert.ok(rolled >= 3 && rolled < 6 + effStat(getHero(live, 'A:Ymir'), 'DEF'), `dés lancés : ${rolled}`);
});

test('Dévians : Engelure, l\'ennemi qui leur inflige un critique perd 1 MOUV par critique, cumulé jusqu\'à la fin du tour de jeu', () => {
  for (const nom of ['Hönur', 'Virgil', 'Frigg', 'Ulf', 'Stig', 'Ymir', 'Grim', 'Snaer']) {
    const st = battle([byName(nom), ...friends()], foes(), {});
    assert.ok(getHero(st, `A:${nom}`).passives.includes('engelure'), nom);
  }
  let s = battle([byName('Stig'), ...friends()], foes(), { 'A:Stig': [5, 5], 'B:E': [5, 6] });
  Object.assign(s, { currentPlayer: 'B', activeHeroId: 'B:E' });
  const e = getHero(s, 'B:E'), stig = getHero(s, 'A:Stig');
  stig.pv = stig.stats.PV = 60;
  const before = effStat(e, 'MOUV');
  // Tous les dés à 6 : autant de critiques que de dés d'attaque.
  const r1 = strike(s, e, stig, { kind: 'melee', dice: 2 }, () => 0.999);
  assert.equal(r1.crits, 2);
  assert.equal(effStat(e, 'MOUV'), Math.max(0, before - 2));
  strike(s, e, stig, { kind: 'melee', dice: 1 }, () => 0.999);
  assert.equal(effStat(e, 'MOUV'), Math.max(0, before - 3), 'les pertes se cumulent');
  // Sans critique, rien.
  const n = e.mods.length;
  strike(s, e, stig, { kind: 'melee', dice: 2 }, () => 0.01);
  assert.equal(e.mods.length, n);
  // Fin du tour de jeu : le malus tombe.
  assert.ok(e.mods.filter((m) => m.src === 'Engelure').every((m) => m.until === 'tdj'));
});

test('Ymir : ses stalagmites fondent après 2 tours de jeu (celui de la pose et le suivant)', () => {
  let s = battle([byName('Ymir'), ...friends()], foes(), { 'A:Ymir': [5, 5] });
  s = act(s, 'A:Ymir');
  s = use(s, 'Ymir', 'Muraille de stalagmites');
  const spikes = (st) => st.map.obstacles.filter((o) => o.kind === 'stalagmite');
  assert.equal(spikes(s).length, 8);
  assert.equal(spikeTurnsLeft(s, spikes(s)[0]), 2);
  const t0 = s.tdj;
  const next = (st) => { const n = structuredClone(st); startTdj(n, () => 0.5); return n; };
  const s1 = next(s);
  assert.equal(s1.tdj, t0 + 1);
  assert.equal(spikes(s1).length, 8, 'encore là au tour suivant');
  assert.equal(spikeTurnsLeft(s1, spikes(s1)[0]), 1);
  const s2 = next(s1);
  assert.equal(spikes(s2).length, 0, 'fondues au début du tour d\'après');
  assert.equal(getHero(s2, 'A:Ymir').arm, 0, 'ses Runes de givre tombent avec elles');
});
