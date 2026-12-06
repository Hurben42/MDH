import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  createGame, applyAction, getHero, skillDef, skillTargets, skillBlocker, moveTargetCells, effStat,
  rangedTargets, RuleError, TEAM_PE,
} from './game.js';
import { SKILL_DEFS, skillKey } from './skillDefs.js';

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

/**
 * Partie en combat, A actif. `a` et `b` : listes de héros bruts ;
 * `pos` : { id: [x, y] } pour repositionner.
 */
function battle(a, b, pos = {}) {
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  for (let i = 0; i < 3; i++) {
    s = applyAction(s, { type: 'PLACE', heroId: `A:${a[i].nom}`, x: 0, y: i });
    s = applyAction(s, { type: 'PLACE', heroId: `B:${b[i].nom}`, x: 11, y: i });
  }
  for (const [id, [x, y]] of Object.entries(pos)) Object.assign(getHero(s, id), { x, y });
  // Ces tests portent sur les effets : toutes les compétences sont éveillées (la progression a ses propres tests).
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  return s;
}
const act = (s, id) => applyAction(s, { type: 'ACTIVATE', heroId: id });
const skillIndex = (raw, nom) => raw.competences.findIndex((c) => c.nom === nom);

test('chaque compétence des cartes a une traduction', () => {
  const missing = HEROS.flatMap((h) => h.competences.filter((c) => !SKILL_DEFS[skillKey(h.nom, c.nom)]).map((c) => `${h.nom}|${c.nom}`));
  assert.deepEqual(missing, []);
});

test('toutes les compétences actives se lancent sans planter', () => {
  const errors = [];
  for (const raw of HEROS) {
    raw.competences.forEach((c, index) => {
      const def = SKILL_DEFS[skillKey(raw.nom, c.nom)];
      if (def.manual || (def.passive && !def.activePassive)) return;
      // Le héros au centre, un ennemi adjacent, un allié adjacent.
      let s = battle([raw, plain('Allie'), plain('Allie2')], [plain('E1'), plain('E2'), plain('E3')], {
        [`A:${raw.nom}`]: [5, 5], 'A:Allie': [5, 6], 'A:Allie2': [0, 11], 'B:E1': [6, 5], 'B:E2': [8, 5], 'B:E3': [11, 11],
      });
      s = act(s, `A:${raw.nom}`);
      const h = getHero(s, `A:${raw.nom}`);
      const variant = def.variants ? 0 : undefined;
      const blocker = skillBlocker(s, h, index);
      if (blocker) { errors.push(`${raw.nom}|${c.nom} : ${blocker}`); return; }
      const targets = skillTargets(s, h, index, variant);
      const action = { type: 'USE_SKILL', index, variant };
      if (def.target === 'cell' || def.target === 'freeCell') action.cell = targets.find((t) => t.x === 6 && t.y === 5) ?? targets[0];
      else if (def.target !== 'self') action.targetId = targets.includes('B:E1') ? 'B:E1' : targets[0];
      if (def.moveTarget) action.cell2 = moveTargetCells(s, h, index, action.targetId)[0];
      if (def.sprits) action.sprits = targets.slice(0, def.sprits).map((c, i) => ({ x: c.x, y: c.y, kind: i % 2 ? 'air' : 'feu' }));
      try {
        const next = applyAction(s, action, dice(3, 5, 6, 2, 4, 1));
        assert.equal(next.pe.A, TEAM_PE - skillDef(h, index).cost, `${raw.nom}|${c.nom} : coût`);
      } catch (e) {
        errors.push(`${raw.nom}|${c.nom} : ${e.message}`);
      }
    });
  }
  assert.deepEqual(errors, []);
});

test('dégâts directs + condition, et une seule utilisation par activation', () => {
  const sukel = byName('Sukel');
  const i = skillIndex(sukel, 'Tempête de l\'ombre');
  let s = battle([sukel, plain('X'), plain('Y')], [plain('E', { ARMURE: 5 }), plain('F'), plain('G')], { 'A:Sukel': [3, 5], 'B:E': [6, 5], 'A:X': [11, 11], 'A:Y': [10, 11] });
  s = act(s, 'A:Sukel');
  s = applyAction(s, { type: 'USE_SKILL', index: i, targetId: 'B:E' });
  const e = getHero(s, 'B:E');
  assert.equal(e.pv, 17, '-3 PV directs, armure ignorée');
  assert.equal(e.arm, 5);
  assert.ok(e.conditions.some((c) => c.nom === 'Aveuglement'));
  assert.equal(s.pe.A, 5);
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: i, targetId: 'B:E' }), /Déjà utilisée/);
});

test('zone visée : jet de précision réussi, touche aussi les alliés', () => {
  const gramdah = byName('Gramdah');
  const i = skillIndex(gramdah, 'Colère des dieux');
  let s = battle([gramdah, plain('Ami'), plain('Y')], [plain('E'), plain('F'), plain('G')],
    { 'A:Gramdah': [2, 5], 'B:E': [6, 5], 'B:F': [7, 6], 'A:Ami': [5, 4], 'B:G': [9, 9] });
  s = act(s, 'A:Gramdah');
  s = applyAction(s, { type: 'USE_SKILL', index: i, cell: { x: 6, y: 5 } }, dice(5));
  assert.equal(getHero(s, 'B:E').pv, 17);
  assert.equal(getHero(s, 'B:F').pv, 17);
  assert.equal(getHero(s, 'A:Ami').pv, 17, 'tir ami : les AOE touchent tout le monde');
  assert.equal(getHero(s, 'B:G').pv, 20);
});

test('zone visée : précision ratée, la zone dévie', () => {
  const gramdah = byName('Gramdah');
  const i = skillIndex(gramdah, 'Colère des dieux');
  let s = battle([gramdah, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Gramdah': [2, 5], 'B:E': [6, 5], 'B:F': [9, 5] });
  s = act(s, 'A:Gramdah');
  // 1D6 = 1 (raté), 1D3 = 3 cases (la face « 5 » du générateur D6 donne 3 sur un D3), 1D4 = 1 (en avant, vers +x).
  s = applyAction(s, { type: 'USE_SKILL', index: i, cell: { x: 6, y: 5 } }, dice(1, 5, 1));
  assert.deepEqual(s.lastEvent.cell, { x: 9, y: 5 });
  assert.equal(getHero(s, 'B:E').pv, 20, 'la cible d\'origine est épargnée');
  assert.equal(getHero(s, 'B:F').pv, 17);
});

test('piège : se déclenche sur le premier ennemi qui y entre', () => {
  const trakna = byName('Trakna');
  const i = skillIndex(trakna, 'Piège de feu');
  let s = battle([trakna, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Trakna': [2, 5], 'B:E': [8, 5] });
  s = act(s, 'A:Trakna');
  s = applyAction(s, { type: 'USE_SKILL', index: i, cell: { x: 5, y: 5 } });
  assert.equal(s.traps.length, 1);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'MOVE', x: 4, y: 5 });
  const e = getHero(s, 'B:E');
  assert.equal(e.pv, 19);
  assert.ok(e.conditions.some((c) => c.nom === 'Brûlure'));
  assert.equal(s.traps.length, 0);
});

test('bonus temporaires : +MOUV pour le tour, malus ennemi jusqu\'à sa prochaine activation', () => {
  const kujom = byName('Kujom');
  let s = battle([kujom, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Kujom': [2, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Kujom');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(kujom, 'Migration') });
  assert.equal(effStat(getHero(s, 'A:Kujom'), 'MOUV'), 7);
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(kujom, 'Vol plané'), targetId: 'B:E' });
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), 1);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), 4, 'malus consommé à la fin de son activation');
  assert.equal(effStat(getHero(s, 'A:Kujom'), 'MOUV'), 7, 'le bonus dure jusqu\'à la fin du tour');
});

test('prochaine attaque préparée : +DMG et condition', () => {
  const galmir = byName('Galmir');
  let s = battle([galmir, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Galmir': [2, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Galmir');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(galmir, 'Flèche mortelle') });
  // 4 dés ATT : 4, 1, 1, 1 → 1 touche ; DEF 0. +1 DMG (une fois).
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(4, 1, 1, 1));
  const e = getHero(s, 'B:E');
  assert.equal(e.pv, 18);
  assert.ok(e.conditions.some((c) => c.nom === 'Poison'));
  assert.equal(getHero(s, 'A:Galmir').nextAttack, null);
});

test('« sur un dé réussi » une fois, « sur chaque dé réussi » par dé', () => {
  const baldur = byName('Baldur');
  let s = battle([baldur, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Baldur': [2, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Baldur');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(baldur, 'Tir frénétique') });
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(baldur, 'Combustion') });
  // 3 touches : 3 + 1 (une fois) + 3×1 (par dé) = 7.
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(4, 5, 4));
  assert.equal(getHero(s, 'B:E').pv, 13);
});

test('invisible : impossible à cibler jusqu\'à sa prochaine activation', () => {
  const marama = byName('Marama');
  let s = battle([marama, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Marama': [5, 5], 'B:E': [8, 5] });
  s = act(s, 'A:Marama');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(marama, 'Tapi dans l\'ombre') });
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E');
  assert.ok(!rangedTargets(s).some((t) => t.id === 'A:Marama'));
});

test('passives : Aura protectrice, Insaisissable, Regain victorieux', () => {
  const trakna = byName('Trakna');
  let s = battle([plain('Att', { ATT: 2 }), plain('X'), plain('Y')], [trakna, plain('F'), plain('G')], { 'A:Att': [5, 5], 'B:Trakna': [6, 5] });
  s = act(s, 'A:Att');
  // Deux 6 : critiques transformés en touches ; DEF de Trakna (2 dés) : 4, 4 → tout est paré.
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Trakna' }, dice(6, 6, 4, 4));
  assert.equal(s.lastEvent.crits, 0);
  assert.equal(getHero(s, 'B:Trakna').pv, 15);

  const bawal = byName('Bawal');
  s = battle([plain('Att'), plain('X'), plain('Y')], [bawal, plain('F'), plain('G')], { 'A:Att': [5, 5], 'B:Bawal': [6, 5] });
  s = act(s, 'A:Att');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Bawal' }, dice(5, 6, 6));
  assert.equal(s.lastEvent.type, 'dodge');
  assert.equal(s.lastEvent.die, 5);
  assert.equal(bawal.competences[s.lastEvent.skill].nom, 'insaisissable', 'la compétence est jointe pour l\'affichage');
  assert.equal(getHero(s, 'B:Bawal').pv, 15);
  // Esquive ratée : l'attaque passe, avec le jet d'esquive joint (affiché avant les dés d'attaque).
  s = battle([plain('Att'), plain('X'), plain('Y')], [bawal, plain('F'), plain('G')], { 'A:Att': [5, 5], 'B:Bawal': [6, 5] });
  s = act(s, 'A:Att');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Bawal' }, dice(4, 6, 6));
  assert.equal(s.lastEvent.type, 'attack');
  assert.deepEqual([s.lastEvent.dodge.die, s.lastEvent.dodge.success], [4, false], 'il faut 5+');

  const aata = byName('Aata');
  s = battle([aata, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Aata': [5, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Aata').pv = 10;
  s = act(s, 'A:Aata');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(6, 1, 1, 1));
  assert.equal(getHero(s, 'A:Aata').pv, 11);
});

test('passives de déplacement : Riposte rageuse et Bec et ongle', () => {
  const faria = byName('Faria');
  let s = battle([plain('Mover'), plain('X'), plain('Y')], [faria, plain('F'), plain('G')], { 'A:Mover': [3, 5], 'B:Faria': [6, 5] });
  s = act(s, 'A:Mover');
  s = applyAction(s, { type: 'MOVE', x: 4, y: 5 }, dice(4, 5));
  assert.equal(getHero(s, 'A:Mover').pv, 18, 'riposte 2D : deux touches');
  assert.ok(getHero(s, 'B:Faria').passiveUsed.includes('riposteRageuse'));
  // Le jet garde la compétence d'origine (pour l'afficher dans le panneau de dés).
  const faria2 = getHero(s, 'B:Faria');
  assert.equal(s.lastEvent.heroId, 'B:Faria');
  assert.equal(s.lastEvent.passive, true);
  assert.equal(faria2.competences[s.lastEvent.skill].nom, 'Riposte rageuse');
});

test('déplacements imposés : Grappin, Cri barbare, Mauvais présage', () => {
  const berim = byName('Berim');
  let s = battle([berim, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Berim': [2, 5], 'B:E': [5, 5] });
  s = act(s, 'A:Berim');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(berim, 'Grappin'), targetId: 'B:E' });
  const e = getHero(s, 'B:E');
  assert.deepEqual([e.x, e.y], [3, 5]);
  assert.equal(e.pv, 19);

  const thorak = byName('Thorak');
  s = battle([thorak, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Thorak': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Thorak');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(thorak, 'Cri barbare') });
  assert.deepEqual([getHero(s, 'B:E').x, getHero(s, 'B:E').y], [9, 5]);

  const frigg = byName('Frigg');
  s = battle([frigg, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Frigg': [4, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Frigg');
  const i = skillIndex(frigg, 'Mauvais présage');
  assert.ok(moveTargetCells(s, getHero(s, 'A:Frigg'), i, 'B:E').some((c) => c.x === 6 && c.y === 9));
  s = applyAction(s, { type: 'USE_SKILL', index: i, targetId: 'B:E', cell2: { x: 6, y: 9 } });
  assert.deepEqual([getHero(s, 'B:E').x, getHero(s, 'B:E').y], [6, 9]);
  assert.equal(s.pe.B, TEAM_PE - 1, 'Épuisement');
});

test('Tranchoir courroucé : passive à variantes, une fois par tour', () => {
  const aata = byName('Aata');
  const i = skillIndex(aata, 'Tranchoir courroucé');
  let s = battle([aata, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Aata': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Aata');
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: i, targetId: 'B:E' }), /option/);
  s = applyAction(s, { type: 'USE_SKILL', index: i, variant: 1, targetId: 'B:E' });
  assert.equal(getHero(s, 'B:E').pv, 19);
  assert.equal(s.pe.A, TEAM_PE, 'gratuit');
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: i, variant: 0, targetId: 'B:E' }), RuleError);
});

test('passive non automatisée : affichée mais pas lançable', () => {
  const marama = byName('Marama');
  const s = act(battle([marama, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')]), 'A:Marama');
  assert.match(skillBlocker(s, getHero(s, 'A:Marama'), skillIndex(marama, 'Sombre vengence')), /non automatisé/);
});

test('passives de mages : Afflux de mana et Gribouillage renforcent les sorts de dégâts', () => {
  const kaliana = byName('Kaliana');
  let s = battle([kaliana, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Kaliana': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Kaliana');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(kaliana, 'Rayon brûlant') });
  assert.equal(getHero(s, 'B:E').pv, 20 - 1 - 2, 'Rayon brûlant 1 + Afflux de mana 2');
  assert.equal(getHero(s, 'A:X').pv, 20, 'les alliés ne sont pas touchés');

  const sukel = byName('Sukel');
  s = battle([sukel, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Sukel': [5, 5], 'A:X': [5, 6], 'B:E': [8, 5] });
  s = act(s, 'A:Sukel');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(sukel, 'Tempête de l\'ombre'), targetId: 'B:E' });
  assert.equal(getHero(s, 'B:E').pv, 20 - 3 - 1, 'Tempête de l\'ombre 3 + Gribouillage 1 (allié à portée)');
});

test('le moteur reste pur avec les compétences', () => {
  const sukel = byName('Sukel');
  const s = act(battle([sukel, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Sukel': [5, 5], 'B:E': [6, 5] }), 'A:Sukel');
  const snap = JSON.stringify(s);
  applyAction(s, { type: 'USE_SKILL', index: skillIndex(sukel, 'Pluie contagieuse') });
  assert.equal(JSON.stringify(s), snap);
});

test('venin de Malfuri : 1D6 après chaque attaque, la cible est empoisonnée sur 4+', () => {
  const malfuri = byName('Malfuri');
  const run = (face) => {
    let s = battle([malfuri, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Malfuri': [5, 5], 'B:E': [6, 5] });
    s = act(s, 'A:Malfuri');
    s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(face));
    return getHero(s, 'B:E').conditions.some((c) => c.nom === 'Poison');
  };
  assert.equal(run(5), true, '5 au dé de venin : empoisonné');
  assert.equal(run(2), false, '2 au dé de venin : rien');
});

test('venin : le jet de chance est joint au jet d\'attaque pour le panneau de dés', () => {
  let s = battle([byName('Malfuri'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Malfuri': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Malfuri');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(5));
  assert.equal(s.lastEvent.type, 'attack');
  const [c] = s.lastEvent.chances;
  assert.deepEqual([c.heroId, c.targetId, c.passive, c.die, c.need, c.success], ['A:Malfuri', 'B:E', 'venin', 5, 4, true]);
  assert.ok(s.events.some((e) => e.type === 'chance'), 'repère pour retarder l\'affichage du poison');
});

test('Métamorphose (Malfuri, 3 PE) : +2 PV, +2 dés d\'ATT et +1 DEG sur chaque dé réussi jusqu\'à la fin du tour', () => {
  const malfuri = byName('Malfuri');
  let s = battle([malfuri, plain('X'), plain('Y')], [plain('E', { DEF: 0, ARMURE: 0 }), plain('F'), plain('G')], { 'A:Malfuri': [5, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Malfuri').pv -= 3;
  const pv = getHero(s, 'A:Malfuri').pv;
  const att = effStat(getHero(s, 'A:Malfuri'), 'ATT');
  s = act(s, 'A:Malfuri');
  const pe = s.pe.A;
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(malfuri, 'Métamorphose') });
  const m = getHero(s, 'A:Malfuri');
  assert.equal(s.pe.A, pe - 3, 'coûte 3 PE');
  assert.equal(m.pv, pv + 2, 'régénère 2 PV');
  assert.equal(effStat(m, 'ATT'), att + 2, '+2 dés d\'ATT');
  // Attaque au CàC : tous les dés à 5 (réussites), la cible ne pare rien.
  const before = getHero(s, 'B:E').pv;
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1));
  const hits = s.lastEvent.hits + s.lastEvent.crits;
  assert.equal(s.lastEvent.atkDice.length, att + 2);
  assert.ok(before - getHero(s, 'B:E').pv >= hits * 2 || !getHero(s, 'B:E').alive, '+1 DEG par dé réussi');
});
