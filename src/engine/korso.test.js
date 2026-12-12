// Korso (Nain) : Sabre et pistolet, Pied marin, Pillage, Supplice de la planche, Abordage, Barre toute !
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGame, applyAction, getHero, skillBlocker, skillTargets, skillDef, lootOptions, lootHero, moveTargetCells, drainAllyTargets } from './game.js';
import { TEAM_PE } from './core.js';

const HEROS = JSON.parse(readFileSync(new URL('../data/HerosData.json', import.meta.url))).HerosData;
const byName = (n) => HEROS.find((h) => h.nom === n);
const dice = (...faces) => { let i = 0; return () => (faces[i++ % faces.length] - 1) / 6 + 0.0001; };
const plain = (nom, stats = {}) => ({
  nom, faction: 'test', role: 'Guerrier', competences: [],
  stats: { PV: 20, ARMURE: 0, DEF: 0, MOUV: 4, ATT: 2, CAC: 1, DIST: 6, SORT: 0, PE: 3, ...stats },
});
const map = {
  width: 12, height: 12, obstacles: [],
  startZones: { A: [0, 1, 2].map((y) => ({ x: 0, y })), B: [0, 1, 2].map((y) => ({ x: 11, y })) },
};
function battle(pos = {}, enemy = {}, foe = null) {
  const a = [byName('Korso'), plain('X'), plain('Y')], b = [foe ?? plain('E', enemy), plain('F'), plain('G')];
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
const end = (s) => applyAction(s, { type: 'END_ACTIVATION' });
const skill = (comp) => byName('Korso').competences.findIndex((c) => c.nom === comp);
const use = (s, comp, extra = {}, rng = dice(6)) => applyAction(s, { type: 'USE_SKILL', index: skill(comp), ...extra }, rng);
const korso = (s) => getHero(s, 'A:Korso');
const E = (s) => getHero(s, 'B:E');
const at = { 'A:Korso': [5, 5], 'B:E': [6, 5] };

test('Sabre et pistolet : +1D à la seconde attaque quand il change d\'arme', () => {
  let s = act(battle({ 'A:Korso': [5, 5], 'B:E': [7, 5] }), 'A:Korso');
  s.pe.A = 9;
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(1));
  assert.equal(s.lastEvent.atkDice.length, 4);
  s = applyAction(s, { type: 'MOVE', x: 6, y: 5 });
  korso(s).attacked = false;
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  assert.equal(s.lastEvent.atkDice.length, 5);
});

test('Pied marin : un ennemi ne le repousse pas', () => {
  const pusher = { ...plain('E'), competences: byName('Toa').competences, nom: 'Toa' };
  let s = battle({ 'A:Korso': [5, 5], 'B:Toa': [7, 5] }, {}, pusher);
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  s = end(act(s, 'A:Korso'));
  s = act(s, 'B:Toa');
  s = applyAction(s, { type: 'USE_SKILL', index: byName('Toa').competences.findIndex((c) => c.nom === 'Remous'), targetId: 'A:Korso' }, dice(6));
  assert.deepEqual([korso(s).x, korso(s).y], [5, 5]);
});

test('Supplice de la planche : -2 PV et 2 cases de recul', () => {
  let s = act(battle(at), 'A:Korso');
  s = use(s, 'Supplice de la planche', { targetId: 'B:E' });
  assert.equal(E(s).pv, 18);
  assert.deepEqual([E(s).x, E(s).y], [8, 5]);
});

test('Abordage : il bondit au contact et frappe avec +1D', () => {
  let s = act(battle({ 'A:Korso': [5, 5], 'B:E': [8, 5] }), 'A:Korso');
  s = use(s, 'Abordage', { targetId: 'B:E' }, dice(1));
  assert.deepEqual([korso(s).x, korso(s).y], [7, 5]);
  assert.equal(s.lastEvent.atkDice.length, 5);
});

test('Barre toute ! : -2 PV et recul pour chaque ennemi à 2 cases', () => {
  let s = act(battle({ 'A:Korso': [5, 5], 'B:E': [6, 5], 'B:F': [5, 7], 'B:G': [9, 9] }), 'A:Korso');
  s.pe.A = 9;
  s = use(s, 'Barre toute !');
  assert.equal(E(s).pv, 18); assert.equal(getHero(s, 'B:F').pv, 18); assert.equal(getHero(s, 'B:G').pv, 20);
  assert.deepEqual([E(s).x, E(s).y], [8, 5]);
});

// Un ennemi qui porte les compétences d'un vrai héros, toutes éveillées ou seulement celles de départ.
function versus(nom, { all = true, pos = { 'A:Korso': [5, 5], [`B:${nom}`]: [6, 5] } } = {}) {
  const s = battle(pos, {}, byName(nom));
  if (!all) { const v = getHero(s, `B:${nom}`); v.unlocked = v.competences.map((_, i) => i).filter((i) => (parseInt(v.competences[i].pe, 10) || 0) <= 2); }
  return s;
}
const idx = (nom, comp) => byName(nom).competences.findIndex((c) => c.nom === comp);

test('Pillage : vole une compétence, au même coût, avec ses propres portées', () => {
  let s = act(versus('Toa'), 'A:Korso');
  const before = s.pe.A;
  s = use(s, 'Pillage', { loot: { heroId: 'B:Toa', index: idx('Toa', 'Remous') }, targetId: 'B:Toa' });
  assert.equal(s.pe.A, before - 2);
  assert.deepEqual([getHero(s, 'B:Toa').x, getHero(s, 'B:Toa').y], [8, 5]);
  assert.equal(korso(s).competences.length, byName('Korso').competences.length);
  assert.equal(skillBlocker(s, korso(s), skill('Pillage')), 'Déjà utilisée pendant cette activation.');
});

test('Pillage : jamais un rang supérieur au plus haut rang que Korso a éveillé', () => {
  let s = versus('Toa');
  const k = korso(s);
  const ranks = (unlocked) => { k.unlocked = unlocked; return lootOptions(s, k, getHero(s, 'B:Toa')).map((i) => byName('Toa').competences[i].nom); };
  const base = [0, 1, 2].filter((i) => i < 3);
  assert.deepEqual(ranks(base), ['Remous']);
  assert.deepEqual(ranks([...base, skill('Abordage')]), ['Remous', 'Chant de la conque']);
  // Marée de corail (rang III) repose sur les coraux de Toa : elle ne se vole pas, même rang III éveillé.
  assert.deepEqual(ranks([...base, skill('Abordage'), skill('Barre toute !')]), ['Remous', 'Chant de la conque']);
});

test('Pillage : ni passif, ni compétence non éveillée, ni allié, ni hors de portée', () => {
  let s = versus('Toa', { all: false });
  korso(s).unlocked = byName('Korso').competences.map((_, i) => i);
  assert.deepEqual(lootOptions(s, korso(s), getHero(s, 'B:Toa')).map((i) => byName('Toa').competences[i].nom), ['Remous']);
  assert.deepEqual(lootOptions(s, korso(s), getHero(s, 'A:X')), []);
  s = act(versus('Toa', { pos: { 'A:Korso': [0, 5], 'B:Toa': [9, 5], 'B:F': [11, 0], 'B:G': [11, 1] } }), 'A:Korso');
  assert.equal(skillBlocker(s, korso(s), skill('Pillage')), 'Aucun butin à portée.');
  assert.throws(() => use(s, 'Pillage', { loot: { heroId: 'B:Toa', index: idx('Toa', 'Remous') }, targetId: 'B:Toa' }));
});

test('Pillage : chaque compétence volable de chaque héros se lance sans planter, au bon coût', () => {
  const errors = [];
  let stolen = 0;
  for (const raw of HEROS) {
    if (raw.nom === 'Korso') continue;
    let base;
    try { base = act(versus(raw.nom), 'A:Korso'); } catch (e) { errors.push(`${raw.nom} : mise en place, ${e.message}`); continue; }
    base.pe.A = 9;
    getHero(base, `B:${raw.nom}`).conditions.push({ nom: 'Saignement' });
    for (const index of lootOptions(base, korso(base), getHero(base, `B:${raw.nom}`))) {
      const s = structuredClone(base);
      const loot = { heroId: `B:${raw.nom}`, index };
      const view = lootHero(s, korso(s), loot);
      const def = skillDef(view.hero, view.index);
      const label = `${raw.nom}|${def.comp.nom}`;
      if (skillBlocker(s, view.hero, view.index)) continue; // pas de cible dans cette mise en place : rien à lancer
      const targets = skillTargets(s, view.hero, view.index);
      const action = { type: 'USE_SKILL', index: skill('Pillage'), loot };
      if (def.target === 'cell' || def.target === 'freeCell') action.cell = targets.find((t) => t.x === 6 && t.y === 5) ?? targets[0];
      else if (def.target !== 'self') action.targetId = targets.includes(`B:${raw.nom}`) ? `B:${raw.nom}` : targets[0];
      if (def.moveTarget) action.cell2 = moveTargetCells(s, view.hero, view.index, action.targetId)[0];
      if (def.drainTo) action.allyId = drainAllyTargets(s, view.hero, view.index)[0];
      try {
        const next = applyAction(s, action, dice(3, 5, 6, 2, 4, 1));
        stolen++;
        const k = getHero(next, 'A:Korso');
        if (k.competences.length !== raw.competences.length && k.competences.length !== byName('Korso').competences.length) errors.push(`${label} : butin resté en main`);
        if (next.pe.A > 9 - def.cost + 1) errors.push(`${label} : coût ${9 - next.pe.A} au lieu de ${def.cost}`);
      } catch (e) { errors.push(`${label} : ${e.message}`); }
    }
  }
  assert.deepEqual(errors, []);
  assert.ok(stolen > 60, `${stolen} compétences volées`);
});
