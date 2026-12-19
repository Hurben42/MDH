import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  createGame, applyAction, getHero, breakableDunes, skillDef, skillTargets, areaCells, clipToRange, skillBlocker, moveTargetCells, effStat,
  rangedTargets, meleeTargets, healTargets, duneTargets, heroOptions, attackPreview, stancePending, escapeCells, moveOptions, movePath, RuleError, TEAM_PE,
  pickupOptions, portalOptions, drainAllyTargets, activeHero,
} from './game.js';
import { SKILL_DEFS, skillKey, innatePassives } from './skillDefs.js';
import { addCondition, critFace, spawnMinion } from './core.js';
import { initialUnlocked } from './ranks.js';
import { strike } from './combat.js';
import { duneMoveCells } from './skills.js';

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
  // Le Cycle des saisons des Elfes a ses propres tests (faction-mechanics.test.js) : pas de saison ici.
  s.heroes.forEach((h) => { delete h.elfSeason; });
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
      // Pillage (Korso) : il lui faut un butin, testé à part (korso.test.js).
      if (def.manual || def.stance || def.pillage || (def.passive && !def.activePassive)) return;
      // Le héros au centre, un ennemi adjacent, un allié adjacent.
      let s = battle([raw, plain('Allie'), plain('Allie2')], [plain('E1'), plain('E2'), plain('E3')], {
        [`A:${raw.nom}`]: [5, 5], 'A:Allie': [5, 6], 'A:Allie2': [0, 11], 'B:E1': [6, 5], 'B:E2': [8, 5], 'B:E3': [11, 11],
      });
      // Mise en terre : il lui faut une fosse voisine de la cible.
      if (def.bury) s.map = { ...s.map, obstacles: [{ x: 6, y: 4, low: true, kind: 'fosse', pit: true }] };
      // Marée de corail : il lui faut un corail de Toa en jeu.
      if (def.coralTide) s.map = { ...s.map, obstacles: [{ x: 4, y: 4, low: true, kind: 'corail', pit: true, coral: true, born: 1, owner: `A:${raw.nom}`, team: 'A' }] };
      // Grand cru : il lui faut une cible qui saigne.
      if (def.needsCond) getHero(s, 'B:E1').conditions.push({ nom: def.needsCond });
      if (def.prism) getHero(s, 'B:E1').conditions.push({ nom: 'Poison' }); // Prisme : la cible doit porter un état
      if (def.needs) getHero(s, `A:${raw.nom}`).battery = [6, 1]; // Besace d'Ohma : il lui faut des dés gardés
      // Bond d'ombre (Nakhoun) : depuis une nappe d'ombre.
      if (def.needsShadow) { const h = getHero(s, `A:${raw.nom}`); s.shadows = [{ id: 'ombre-test', team: 'A', x: h.x, y: h.y, owner: h.id, until: 9, seq: 1 }]; }
      // Le Compte est bon (Yupanki) : il lui faut six nœuds ; Fil rouge : un nœud à changer.
      if (def.needKnots || def.recolor) getHero(s, `A:${raw.nom}`).knots = ['R', 'V', 'B', 'R', 'V', 'B'].slice(0, def.needKnots ?? 1);
      if (def.maxPv) getHero(s, 'B:E1').pv = def.maxPv;
      // Folie furieuse : il faut avoir perdu des PV.
      if (def.effects?.some((e) => e.strike?.dice === 'LOST_PV')) getHero(s, `A:${raw.nom}`).pv -= 3;
      // Coup de corne (Kifaru) : il lui faut une cible qui a encore de l'armure.
      if (def.armoredOnly) getHero(s, 'B:E1').arm = 2;
      // Bac à sable (Séí) : il lui faut une de ses dunes.
      if (def.duneMove) s.map = { ...s.map, obstacles: [{ x: 3, y: 3, low: true, kind: 'dune', dune: true, owner: `A:${raw.nom}`, team: 'A' }] };
      // Détonateur (Zefyn) : il lui faut une de ses caisses, posée à un tour précédent.
      if (def.detonate) s.map = { ...s.map, obstacles: [{ x: 4, y: 4, low: true, kind: 'caisse', crate: 'melee', dune: true, tdj: 0, owner: `A:${raw.nom}`, team: 'A' }] };
      // Déjà-vu (Grim) : il lui faut une attaque subie pendant ce tour de jeu.
      if (def.dejaVu) getHero(s, 'B:E1').lastBlow = { tdj: s.tdj, dmg: 2 };
      // Œil d'Urd (Grim) : il lui faut un héros qui a quitté sa case du début du tour de jeu.
      if (def.rewind) getHero(s, 'B:E1').tdjStart = { x: 9, y: 9 };
      // Ressac et Maelström (Onu) : il lui faut une bulle d'air, ici autour de l'ennemi voisin.
      if (def.suck) s.glyphs = [{ id: 'bulle-test', team: 'A', owner: `A:${raw.nom}`, name: 'Bulle d\'air', x: 7, y: 5, cells: [6, 7, 8].flatMap((x) => [4, 5, 6].map((y) => ({ x, y }))), heal: 0, until: 9999, bubble: true }];
      // Renvoi (Félix) : il lui faut une invocation.
      if (def.dismiss) spawnMinion(s, getHero(s, `A:${raw.nom}`), 'revenant', { x: 4, y: 4 });
      // Embûche (Sobek) : il lui faut un changement de tour passé invisible.
      if (def.ambush) getHero(s, `A:${raw.nom}`).lurking = getHero(s, `A:${raw.nom}`).invisible = true;
      // Roulement final (Komoh) : il lui faut sa cadence.
      if (def.cadenceMin) getHero(s, `A:${raw.nom}`).cadence = 6;
      // Kosmo : trois étoiles alliées en jeu, deux reliées près du héros, une près de l'allié resté loin des ennemis.
      if (def.kosmo) {
        s.stars = [[4, 5], [4, 8], [1, 11]].map(([x, y], i) => ({ id: `star-${i}`, x, y, owner: `A:${raw.nom}`, team: 'A', nom: raw.nom, tdj: 0, seq: i, ...(def.needsHole ? { hole: true } : {}) }));
      }
      // Portail, Conjonction (Sirius) : personne au contact de l'allié à téléporter, un ennemi près de la deuxième étoile.
      if (def.kosmo === 'portal' || def.kosmo === 'conjunction') {
        Object.assign(getHero(s, 'B:E1'), { x: 9, y: 9 });
        Object.assign(getHero(s, 'B:E2'), { x: 5, y: 8 });
      }
      s = act(s, `A:${raw.nom}`);
      // Reflet sacrifié, Spores trompeuses : il leur faut le double de Wyrn en jeu.
      if (['guard', 'burst', 'swap'].includes(def.double)) {
        const w = getHero(s, `A:${raw.nom}`);
        s.heroes.push({ ...structuredClone(w), id: `${w.id}-double`, decoy: true, ownerId: w.id, x: 5, y: 4, passives: [] });
        w.double = true;
      }
      // Posture à choisir d'abord (Aata) : l'attaque gratuite, qui ne change rien au coût des compétences.
      if (stancePending(s)) s = applyAction(s, { type: 'CHOOSE_STANCE', variant: 0 });
      const h = getHero(s, `A:${raw.nom}`);
      if (def.face) h.face = def.face;
      // Mise à mort (Dzata) : il lui faut une proie.
      if (def.preyOnly) h.preyId = 'B:E1';
      const variant = def.variants ? 0 : undefined;
      const blocker = skillBlocker(s, h, index);
      if (blocker) { errors.push(`${raw.nom}|${c.nom} : ${blocker}`); return; }
      const targets = skillTargets(s, h, index, variant);
      const action = { type: 'USE_SKILL', index, variant };
      if (def.target === 'cell' || def.target === 'freeCell') action.cell = targets.find((t) => t.x === 6 && t.y === 5) ?? targets[0];
      else if (def.target !== 'self') action.targetId = targets.includes('B:E1') ? 'B:E1' : targets[0];
      // Conjonction (Sirius) : deux héros, chacun près d'une étoile différente.
      if (def.exact) { delete action.targetId; action.targetIds = ['A:Allie', 'B:E2']; }
      if (def.moveTarget) action.cell2 = moveTargetCells(s, h, index, action.targetId)[0];
      if (def.duneMove) action.cell2 = duneMoveCells(s, h)[0];
      // À la curée (Malkhor) : un allié est amené au contact de la cible pour pouvoir la frapper.
      if (def.allyStrike) {
        const foe = getHero(s, action.targetId), mate = s.heroes.find((x) => x.team === h.team && x.id !== h.id && x.alive && !x.minion && x.x != null);
        Object.assign(mate, { x: foe.x, y: foe.y + 1 });
      }
      if (def.drainTo) action.allyId = drainAllyTargets(s, h, index, action.targetId)[0];
      if (def.sprits) action.sprits = targets.slice(0, def.sprits).map((c, i) => ({ x: c.x, y: c.y, kind: i % 2 ? 'air' : 'feu' }));
      try {
        const next = applyAction(s, action, dice(3, 5, 6, 2, 4, 1));
        // Vol à la tire (Fenka) : en blessant au CàC, elle reprend 1 PE à l'adversaire.
        const stolen = next.pe.B < TEAM_PE && h.passives.includes('volALaTire') ? 1 : 0;
        // Échange (Zefyn) : plus cher sur un ennemi.
        const cost = def.enemyCost && action.targetId?.startsWith('B:') ? def.enemyCost : skillDef(h, index).cost;
        // Marchandage (Ohma) : un 6 de la besace contre +1 PE.
        const barter = (skillDef(h, index, action.variant).self ?? []).some((e) => e.barter === 6) ? 1 : 0;
        assert.equal(next.pe.A, TEAM_PE - cost + stolen + barter, `${raw.nom}|${c.nom} : coût`);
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

test('zone visée : touche aussi les alliés', () => {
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

test('zone visée : pas de jet de précision, la zone tombe toujours sur la case visée', () => {
  const gramdah = byName('Gramdah');
  const i = skillIndex(gramdah, 'Colère des dieux');
  let s = battle([gramdah, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Gramdah': [2, 5], 'B:E': [6, 5], 'B:F': [9, 5] });
  s = act(s, 'A:Gramdah');
  // Des 1 partout : autrefois une précision ratée et une zone déviée de 3 cases ; plus maintenant.
  s = applyAction(s, { type: 'USE_SKILL', index: i, cell: { x: 6, y: 5 } }, dice(1, 1, 1));
  assert.equal(getHero(s, 'B:E').pv, 17, 'la cible visée est touchée');
  assert.equal(getHero(s, 'B:F').pv, 20);
  assert.ok(!s.log.some((l) => /dévie/.test(l.text ?? l)), 'aucune déviation au journal');
});

test('zone visée : elle ne déborde jamais de la portée de la compétence', () => {
  const gramdah = byName('Gramdah');
  const i = skillIndex(gramdah, 'Colère des dieux');
  let s = battle([gramdah, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Gramdah': [2, 5], 'B:E': [8, 5], 'B:F': [9, 5] });
  s = act(s, 'A:Gramdah');
  const def = skillDef(getHero(s, 'A:Gramdah'), i);
  const cells = clipToRange(getHero(s, 'A:Gramdah'), def, areaCells(s, getHero(s, 'A:Gramdah'), def.area, { x: 8, y: 5 }));
  assert.ok(cells.length > 0 && cells.every((c) => Math.max(Math.abs(c.x - 2), Math.abs(c.y - 5)) <= 6));
  s = applyAction(s, { type: 'USE_SKILL', index: i, cell: { x: 8, y: 5 } }, dice(6));
  assert.ok(getHero(s, 'B:E').pv < 20, 'E, à portée, est touché');
  assert.equal(getHero(s, 'B:F').pv, 20, 'F, hors de portée, est épargné');
});

test('piège : -1 PV et effet aux ennemis dedans à la pose, puis l\'effet seul au premier ennemi qui y entre', () => {
  const trakna = byName('Trakna');
  const i = skillIndex(trakna, 'Piège de feu');
  // E est hors de la zone (2 × 2 en (5,5)-(6,6)), F est dedans.
  let s = battle([trakna, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Trakna': [2, 5], 'B:E': [8, 5], 'B:F': [6, 6] });
  s = act(s, 'A:Trakna');
  s = applyAction(s, { type: 'USE_SKILL', index: i, cell: { x: 5, y: 5 } });
  const f = getHero(s, 'B:F');
  assert.equal(f.pv, 19, 'à la pose : -1 PV');
  assert.ok(f.conditions.some((c) => c.nom === 'Brûlure'), 'à la pose : brûlure');
  assert.equal(getHero(s, 'B:E').pv, 20, 'hors de la zone : rien');
  assert.equal(s.traps.length, 1, 'le piège reste en place');
  assert.deepEqual(s.traps[0].effects, [{ cond: 'Brûlure' }], 'sans les dégâts');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'MOVE', x: 5, y: 5 });
  const e = getHero(s, 'B:E');
  assert.equal(e.pv, 20, 'au passage : pas de dégâts');
  assert.ok(e.conditions.some((c) => c.nom === 'Brûlure'), 'au passage : brûlure');
  assert.equal(s.traps.length, 0);
});

test('bonus temporaires : +MOUV pour le tour, malus ennemi jusqu\'à sa prochaine activation', () => {
  const kujom = byName('Kujom');
  let s = battle([kujom, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Kujom': [2, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Kujom');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(kujom, 'Migration') });
  // MOUV 5, +2 (Migration), +1 (Grande envolée : le cycle de l'oiseau des Scribs, au tour 1).
  assert.equal(effStat(getHero(s, 'A:Kujom'), 'MOUV'), 8);
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(kujom, 'Vol plané'), targetId: 'B:E' });
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), 1);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), 4, 'malus consommé à la fin de son activation');
  assert.equal(effStat(getHero(s, 'A:Kujom'), 'MOUV'), 8, 'le bonus dure jusqu\'à la fin du tour');
});

test('prochaine attaque préparée : +DMG et condition', () => {
  const galmir = byName('Galmir');
  let s = battle([galmir, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Galmir': [2, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Galmir');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(galmir, 'Flèche mortelle') });
  // 4 dés ATT : 4, 1, 1, 1 → 1 touche ; DEF 0. +1 DMG (une fois).
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(4, 1, 1, 1, 1));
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
  // 5D de tir (Visée ajustée relance un raté, encore raté), 3 touches : 3 + 1 (une fois) + 3×1 (par dé) = 7.
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(4, 5, 4, 1, 1, 1));
  assert.equal(getHero(s, 'B:E').pv, 13);
});

test('Brume (Baldur) : portée de la moitié de DIST, arrondie au-dessus', () => {
  const baldur = byName('Baldur');
  const at = (x) => battle([baldur, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Baldur': [2, 5], 'B:E': [x, 5] });
  const brume = { type: 'USE_SKILL', index: skillIndex(baldur, 'Brume'), targetId: 'B:E' };
  // DIST 6 : 3 cases au plus.
  assert.throws(() => applyAction(act(at(6), 'A:Baldur'), brume));
  const s = applyAction(act(at(5), 'A:Baldur'), brume);
  assert.ok(getHero(s, 'B:E').conditions.some((c) => c.nom === 'Aveuglement'));
});

test('Aveuglé : les compétences à la portée (Pétarade) sont bloquées, avec la raison', () => {
  const baldur = byName('Baldur');
  let s = battle([baldur, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Baldur': [2, 5], 'B:E': [4, 5] });
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  s = act(s, 'A:Baldur');
  getHero(s, 'A:Baldur').conditions.push({ nom: 'Aveuglement', turns: 1 });
  assert.match(skillBlocker(s, getHero(s, 'A:Baldur'), skillIndex(baldur, 'Pétarade')), /^Aveuglé/);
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
  assert.equal(getHero(s, 'B:Bawal').pv, 16);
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
  // Tranchoir courroucé : son effet du tour se choisit d'abord (ici celui qui garde les 4 dés d'ATT).
  s = applyAction(s, { type: 'CHOOSE_STANCE', variant: 1 });
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(6, 1, 1, 1));
  assert.equal(getHero(s, 'A:Aata').pv, 11);
});

test('passives de déplacement : Riposte rageuse et Bec et ongle', () => {
  const faria = byName('Faria');
  let s = battle([plain('Mover'), plain('X'), plain('Y')], [faria, plain('F'), plain('G')], { 'A:Mover': [2, 5], 'B:Faria': [5, 5] });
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

test('Tranchoir courroucé : un effet à choisir au début de l\'activation, pour l\'attaque au CàC du tour', () => {
  const aata = byName('Aata');
  const i = skillIndex(aata, 'Tranchoir courroucé');
  const start = () => act(battle([aata, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Aata': [5, 5], 'B:E': [6, 5] }), 'A:Aata');
  const melee = (s, rng) => applyAction(s, { type: 'MELEE', targetId: 'B:E' }, rng);

  // Tant que l'effet n'est pas choisi, rien d'autre n'est possible (sauf finir l'activation).
  let s = start();
  assert.ok(stancePending(s));
  assert.equal(heroOptions(s).stancePending, true);
  assert.equal(meleeTargets(s).length, 0);
  assert.throws(() => melee(s), /Choisissez d'abord/);
  assert.throws(() => applyAction(s, { type: 'MOVE', x: 5, y: 6 }), /Choisissez d'abord/);
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: i, variant: 0, targetId: 'B:E' }), RuleError, 'ce n\'est plus une compétence à lancer');
  assert.throws(() => applyAction(s, { type: 'CHOOSE_STANCE', variant: 7 }), /option/);
  assert.equal(applyAction(s, { type: 'END_ACTIVATION' }).activeHeroId, null);

  // 1) Attaque gratuite : l'attaque au CàC ne coûte rien et se lance à 3 dés (au lieu des 4 d'ATT).
  s = applyAction(s, { type: 'CHOOSE_STANCE', variant: 0 });
  assert.ok(!stancePending(s));
  assert.equal(s.pe.A, TEAM_PE, 'choisir est gratuit');
  assert.equal(heroOptions(s).stance.label, 'Attaque gratuite');
  assert.equal(heroOptions(s).meleeCost, 0);
  assert.equal(attackPreview(s, 'B:E', 'melee').att, 3);
  assert.throws(() => applyAction(s, { type: 'CHOOSE_STANCE', variant: 1 }), /déjà choisi/);
  s = melee(s, dice(4, 4, 4, 1, 1));
  assert.equal(s.lastEvent.atkDice.length, 3);
  assert.equal(s.pe.A, TEAM_PE, 'attaque gratuite');
  assert.throws(() => melee(s), /déjà attaqué/, 'pas une attaque en plus');

  // 2) -2 MOUV et -1 PV : en plus des dégâts, si l'attaque passe.
  s = applyAction(start(), { type: 'CHOOSE_STANCE', variant: 1 });
  s = melee(s, dice(4, 4, 4, 4, 1, 1));
  assert.equal(s.lastEvent.atkDice.length, 4);
  assert.equal(s.pe.A, TEAM_PE - 1);
  assert.equal(getHero(s, 'B:E').pv, 20 - 4 - 1);
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), plain('E').stats.MOUV - 2);
  // … et rien si elle est entièrement parée.
  s = applyAction(start(), { type: 'CHOOSE_STANCE', variant: 1 });
  s = melee(s, dice(1, 1, 1, 1, 1, 1));
  assert.equal(getHero(s, 'B:E').pv, 20);
  assert.equal(effStat(getHero(s, 'B:E'), 'MOUV'), plain('E').stats.MOUV);

  // 3) Attaque à 5D ATT pour 2 PE : 5 dés (au lieu des 4 d'ATT), et l'attaque coûte 2 PE.
  s = applyAction(start(), { type: 'CHOOSE_STANCE', variant: 2 });
  assert.equal(heroOptions(s).meleeCost, 2);
  assert.equal(attackPreview(s, 'B:E', 'melee').att, 5);
  s = melee(s, dice(1, 1, 1, 1, 1, 1, 1, 1));
  assert.equal(s.lastEvent.atkDice.length, 5);
  assert.equal(s.pe.A, TEAM_PE - 2);
  // Sans les 2 PE, l'attaque n'est pas proposée.
  s = applyAction(start(), { type: 'CHOOSE_STANCE', variant: 2 });
  s.pe.A = 1;
  assert.equal(heroOptions(s).melee, false);
  assert.throws(() => melee(s), RuleError);

  // L'effet ne dure que cette activation : il se rechoisit au tour suivant.
  s = applyAction(s, { type: 'END_ACTIVATION' });
  assert.equal(getHero(s, 'A:Aata').stance, null);
});

test('Poudre d\'escampette : 1D3, puis Marama se téléporte sur la case libre choisie', () => {
  const marama = byName('Marama');
  const i = skillIndex(marama, 'Poudre d\'escampette');
  const start = (pos = {}) => {
    const s = battle([marama, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Marama': [5, 5], 'B:E': [6, 5], 'A:X': [4, 4], ...pos });
    getHero(s, 'A:Marama').engagedWith = ['B:E'];
    getHero(s, 'B:E').engagedWith = ['A:Marama'];
    return act(s, 'A:Marama');
  };
  const cast = (s, face) => applyAction(s, { type: 'USE_SKILL', index: i }, dice(face));

  // Un 1 : elle quitte le corps à corps quoi qu'il en soit, et choisit parmi les cases libres du 3×3.
  let s = cast(start(), 1);
  let m = getHero(s, 'A:Marama');
  assert.deepEqual(m.escape, { index: i, range: 1, max: 3, disengaged: true });
  assert.equal(s.lastEvent.die, 1);
  assert.deepEqual(m.engagedWith, []);
  assert.deepEqual(getHero(s, 'B:E').engagedWith, []);
  assert.equal(s.pe.A, TEAM_PE - 2);
  assert.equal(escapeCells(s).length, 6, '8 cases autour, moins l\'ennemi et l\'allié');
  assert.ok(!escapeCells(s).some((c) => (c.x === 6 && c.y === 5) || (c.x === 4 && c.y === 4) || (c.x === 5 && c.y === 5)));

  // Tant que la case n'est pas choisie, rien d'autre n'est possible.
  assert.equal(heroOptions(s).escape.range, 1);
  assert.equal(heroOptions(s).walk, false);
  assert.equal(moveOptions(s).size, 0);
  assert.deepEqual(meleeTargets(s), []);
  assert.throws(() => applyAction(s, { type: 'MELEE', targetId: 'B:E' }), /prend la fuite/);
  assert.throws(() => applyAction(s, { type: 'ESCAPE_TO', x: 6, y: 5 }), RuleError, 'case occupée');
  assert.throws(() => applyAction(s, { type: 'ESCAPE_TO', x: 7, y: 5 }), RuleError, 'hors de la zone');

  // Une case en diagonale, même collée à l'ennemi : elle reste désengagée.
  s = applyAction(s, { type: 'ESCAPE_TO', x: 6, y: 6 });
  m = getHero(s, 'A:Marama');
  assert.deepEqual([m.x, m.y], [6, 6]);
  assert.equal(m.escape, null);
  assert.deepEqual(m.engagedWith, []);
  assert.throws(() => applyAction(s, { type: 'ESCAPE_TO', x: 7, y: 7 }), /pas en fuite/);
  assert.throws(() => cast(s, 1), RuleError, 'une seule fois par activation');

  // Un 3 : le carré de 7×7, par-dessus les obstacles et les héros.
  s = cast(start(), 5);
  assert.equal(getHero(s, 'A:Marama').escape.range, 3);
  assert.equal(escapeCells(s).length, 7 * 7 - 1 - 2);
  s = applyAction(s, { type: 'ESCAPE_TO', x: 8, y: 2 });
  assert.deepEqual([getHero(s, 'A:Marama').x, getHero(s, 'A:Marama').y], [8, 2]);

  // Un 2, dans un coin : le carré est rogné par le bord de la carte.
  s = cast(start({ 'A:Marama': [0, 11], 'B:E': [1, 11] }), 3);
  assert.equal(getHero(s, 'A:Marama').escape.range, 2);
  assert.equal(escapeCells(s).length, 3 * 3 - 1 - 1);

  // Finir l'activation sans choisir : la fuite est perdue, Marama reste où elle est.
  s = applyAction(s, { type: 'END_ACTIVATION' });
  assert.equal(getHero(s, 'A:Marama').escape, null);
  assert.deepEqual([getHero(s, 'A:Marama').x, getHero(s, 'A:Marama').y], [0, 11]);
});

test('Sombre vengeance : passive automatique ; l\'ennemi qui blesse Marama subit 2D ATT sans défense', () => {
  const marama = byName('Marama');
  let s = battle([marama, plain('X'), plain('Y')], [plain('E', { ATT: 8 }), plain('F'), plain('G')], { 'A:Marama': [5, 5], 'B:E': [6, 5] });
  assert.match(skillBlocker(act(s, 'A:Marama'), getHero(s, 'A:Marama'), skillIndex(marama, 'Sombre vengence')), /passive/);
  s.currentPlayer = 'B';
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:Marama' }, dice(6, 6, 6, 6, 6, 6, 6, 6, 1, 1, 1, 6, 6));
  assert.ok(getHero(s, 'A:Marama').pv < 11, 'Marama est blessée');
  assert.equal(getHero(s, 'B:E').pv, 18, 'deux 6 : -2 PV, sans défense');
});

test('Séí : deux dunes par lancer, Bac à sable répétable (2 PE à chaque fois) ; un héros imposant casse une dune voisine (1 PE, une fois par tour)', () => {
  const sei = byName('Séí');
  let s = battle([sei, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Séí': [5, 5], 'B:E1': [9, 9] });
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  s = act(s, 'A:Séí');
  const pe = s.pe.A;
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(sei, 'Dune'), cells: [{ x: 7, y: 5 }, { x: 7, y: 6 }] });
  assert.equal(s.map.obstacles.filter((o) => o.kind === 'dune').length, 2);
  assert.equal(s.pe.A, pe - 1, 'les deux dunes pour 1 PE');
  // Bac à sable : deux fois de suite dans la même activation.
  const bac = skillIndex(sei, 'Bac à sable');
  s = applyAction(s, { type: 'USE_SKILL', index: bac, cell: { x: 7, y: 5 }, cell2: { x: 5, y: 8 } });
  s = applyAction(s, { type: 'USE_SKILL', index: bac, cell: { x: 7, y: 6 }, cell2: { x: 4, y: 8 } });
  assert.deepEqual(s.map.obstacles.filter((o) => o.kind === 'dune').map((o) => [o.x, o.y]).sort(), [[4, 8], [5, 8]]);
  assert.equal(s.pe.A, pe - 1 - 4);
  assert.ok(duneMoveCells(s, getHero(s, 'A:Séí')).every((c) => Math.max(Math.abs(c.x - 5), Math.abs(c.y - 5)) <= 4));
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: bac, cell: { x: 5, y: 8 }, cell2: { x: 11, y: 11 } }), /4 cases/);

  // Héros imposant ennemi au contact d'une dune : il la casse pour 1 PE, une seule fois par tour.
  const big = { ...plain('Gros'), taille: 'imposant' };
  let g = battle([plain('A1'), plain('A2'), plain('A3')], [big, plain('E2'), plain('E3')], { 'B:Gros': [5, 7] });
  g.map = { ...g.map, obstacles: [{ x: 5, y: 8, low: true, kind: 'dune', dune: true, owner: 'A:Séí', team: 'A' }, { x: 4, y: 8, low: true, kind: 'dune', dune: true, owner: 'A:Séí', team: 'A' }] };
  g.currentPlayer = 'B';
  g = act(g, 'B:Gros');
  assert.deepEqual(breakableDunes(g).length, 2);
  const peB = g.pe.B;
  g = applyAction(g, { type: 'BREAK_DUNE', x: 5, y: 8 });
  assert.equal(g.map.obstacles.filter((o) => o.kind === 'dune').length, 1);
  assert.equal(g.pe.B, peB - 1);
  assert.deepEqual(breakableDunes(g), [], 'une fois par tour');
  assert.throws(() => applyAction(g, { type: 'BREAK_DUNE', x: 4, y: 8 }), /déjà cassé/);
  // Un héros normal ne peut pas.
  let n = battle([plain('A1'), plain('A2'), plain('A3')], [plain('Petit'), plain('E2'), plain('E3')], { 'B:Petit': [5, 7] });
  n.map = { ...n.map, obstacles: [{ x: 5, y: 8, low: true, kind: 'dune', dune: true, owner: 'A:Séí', team: 'A' }] };
  n.currentPlayer = 'B';
  n = act(n, 'B:Petit');
  assert.throws(() => applyAction(n, { type: 'BREAK_DUNE', x: 5, y: 8 }), /imposant/);
});

test('Marama : Folie furieuse (autant de dés que de PV perdus, sans critique) et Pluie sanglante (+2D, +2 DMG par critique)', () => {
  const marama = byName('Marama');
  assert.deepEqual([marama.stats.PV, marama.stats.ARMURE, marama.stats.CAC], [14, 2, 1]);
  let s = battle([marama, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Marama': [5, 5], 'B:E': [6, 5] });
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  s = act(s, 'A:Marama');
  assert.match(skillBlocker(s, getHero(s, 'A:Marama'), skillIndex(marama, 'Folie furieuse')), /aucun PV/);
  getHero(s, 'A:Marama').pv = 8;
  const f = applyAction(s, { type: 'USE_SKILL', index: skillIndex(marama, 'Folie furieuse'), targetId: 'B:E' }, dice(6));
  assert.equal(f.lastEvent.atkDice.length, 6, '14 - 8 = 6 PV perdus : 6 dés');
  assert.equal(f.lastEvent.crits, 0, 'aucun critique');
  const b = applyAction(s, { type: 'USE_SKILL', index: skillIndex(marama, 'Pluie sanglante'), targetId: 'B:E' }, dice(6, 1, 1, 1, 1, 1, 1));
  assert.equal(b.lastEvent.atkDice.length, 4 + 2);
  assert.equal(getHero(b, 'B:E').pv, 20 - 3, 'un critique : 1 + 2 DMG');
});

test('passives de mages : Afflux de mana et Gribouillage renforcent les sorts de dégâts', () => {
  const kaliana = byName('Kaliana');
  let s = battle([kaliana, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Kaliana': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Kaliana');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(kaliana, 'Rayon brûlant') });
  assert.equal(getHero(s, 'B:E').pv, 20 - 1 - 1, 'Rayon brûlant 1 + Afflux de mana 1');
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

test('Métamorphose (Malfuri, 4 PE) : +2 PV, +2 dés d\'ATT et +1 DEG sur chaque dé réussi jusqu\'à la fin du tour', () => {
  const malfuri = byName('Malfuri');
  let s = battle([malfuri, plain('X'), plain('Y')], [plain('E', { DEF: 0, ARMURE: 0 }), plain('F'), plain('G')], { 'A:Malfuri': [5, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Malfuri').pv -= 3;
  const pv = getHero(s, 'A:Malfuri').pv;
  const att = effStat(getHero(s, 'A:Malfuri'), 'ATT');
  s = act(s, 'A:Malfuri');
  const pe = s.pe.A;
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(malfuri, 'Métamorphose') });
  const m = getHero(s, 'A:Malfuri');
  assert.equal(s.pe.A, pe - 4, 'coûte 4 PE');
  assert.equal(m.pv, pv + 2, 'régénère 2 PV');
  assert.equal(effStat(m, 'ATT'), att + 2, '+2 dés d\'ATT');
  // Attaque au CàC : tous les dés à 5 (réussites), la cible ne pare rien.
  const before = getHero(s, 'B:E').pv;
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1));
  const hits = s.lastEvent.hits + s.lastEvent.crits;
  assert.equal(s.lastEvent.atkDice.length, att + 2);
  assert.ok(before - getHero(s, 'B:E').pv >= hits * 2 || !getHero(s, 'B:E').alive, '+1 DEG par dé réussi');
});

test('soins et compétences : les héros ne coupent pas la vue, le décor si', () => {
  const nerdael = byName('Nerdaël');
  const sleep = skillIndex(nerdael, 'Sommeil réparateur'), speed = skillIndex(nerdael, 'Rapidité féline');
  // Nerdaël, un ennemi juste devant elle, puis l'allié à soigner derrière lui, sur la même ligne.
  const setup = () => battle([nerdael, plain('Allie'), plain('Allie2')], [plain('E1'), plain('E2'), plain('E3')], {
    'A:Nerdaël': [5, 5], 'B:E1': [6, 5], 'A:Allie': [7, 5], 'A:Allie2': [0, 11], 'B:E2': [8, 5],
  });
  let s = act(setup(), 'A:Nerdaël');
  const me = getHero(s, 'A:Nerdaël');
  assert.ok(healTargets(s).some((h) => h.id === 'A:Allie'), 'le Soin passe par-dessus le héros');
  assert.ok(skillTargets(s, me, sleep).includes('A:Allie'), 'la compétence de soin aussi');
  assert.ok(skillTargets(s, me, speed).includes('A:Allie'), 'toute compétence passe par-dessus les héros');
  assert.ok(!rangedTargets(s).some((h) => h.id === 'B:E2'), 'une attaque à distance reste gênée');
  s = applyAction(s, { type: 'HEAL', targetId: 'A:Allie' }, dice(6, 6, 6, 6));

  // Un décor sur la ligne coupe toujours la vue du soin.
  const walled = setup();
  walled.map = { ...walled.map, obstacles: [{ x: 6, y: 6 }] };
  Object.assign(getHero(walled, 'A:Allie'), { x: 7, y: 7 });
  Object.assign(getHero(walled, 'B:E1'), { x: 10, y: 10 });
  const w = act(walled, 'A:Nerdaël');
  assert.ok(!healTargets(w).some((h) => h.id === 'A:Allie'), 'le décor coupe la vue du Soin');
  assert.ok(!skillTargets(w, getHero(w, 'A:Nerdaël'), sleep).includes('A:Allie'), 'et celle de la compétence de soin');
});

test('renforts Gnomes : Brumin inébranlable, Groum immunisé, flaque et drain', () => {
  const brumin = byName('Brumin'), groum = byName('Groum'), thorak = byName('Thorak'), sukel = byName('Sukel');
  const idx = (raw, nom) => skillIndex(raw, nom);

  // Cri barbare (Thorak) repousse les ennemis autour de lui : Brumin ne bouge pas, l'autre ennemi si.
  let s = battle([thorak, plain('A2'), plain('A3')], [brumin, plain('E2'), plain('E3')], {
    'A:Thorak': [5, 5], 'B:Brumin': [6, 5], 'B:E2': [5, 6],
  });
  s = act(s, 'A:Thorak');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(thorak, 'Cri barbare') });
  assert.deepEqual([getHero(s, 'B:Brumin').x, getHero(s, 'B:Brumin').y], [6, 5], 'Brumin reste en place');
  assert.notDeepEqual([getHero(s, 'B:E2').x, getHero(s, 'B:E2').y], [5, 6], 'un autre héros est repoussé');

  // Pluie contagieuse (Sukel) empoisonne tout le monde autour : pas Groum.
  s = battle([sukel, plain('A2'), plain('A3')], [groum, plain('E2'), plain('E3')], {
    'A:Sukel': [5, 5], 'B:Groum': [6, 5], 'B:E2': [4, 5],
  });
  s = act(s, 'A:Sukel');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(sukel, 'Pluie contagieuse') });
  assert.ok(!getHero(s, 'B:Groum').conditions.some((c) => c.nom === 'Poison'), 'Groum n\'est pas empoisonné');
  assert.ok(getHero(s, 'B:E2').conditions.some((c) => c.nom === 'Poison'));

  // Flaque gluante : immobilise toujours, empoisonne sur 4+ seulement.
  const flaque = (die) => {
    let g = battle([groum, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], {
      'A:Groum': [5, 5], 'B:E1': [7, 5],
    });
    g = act(g, 'A:Groum');
    g = applyAction(g, { type: 'USE_SKILL', index: idx(groum, 'Flaque gluante'), cell: { x: 7, y: 5 } }, dice(die));
    return getHero(g, 'B:E1').conditions.map((c) => c.nom);
  };
  assert.deepEqual(flaque(3), ['Immobilisation']);
  assert.deepEqual(flaque(4).sort(), ['Immobilisation', 'Poison']);

  // Drain mécanique : l'ennemi visé perd 2 PV, l'allié choisi (à 4 cases de Groum au plus, lui compris) les récupère.
  const drain = idx(groum, 'Drain mécanique');
  s = battle([groum, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], {
    'A:Groum': [5, 5], 'A:A2': [5, 6], 'A:A3': [10, 5], 'B:E1': [8, 5],
  });
  getHero(s, 'A:A2').pv -= 3; getHero(s, 'A:Groum').pv -= 3;
  s = act(s, 'A:Groum');
  const e1 = getHero(s, 'B:E1').pv;
  assert.deepEqual(drainAllyTargets(s, activeHero(s), drain).sort(), ['A:A2', 'A:Groum']); // A3 est à 5 cases
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: drain, targetId: 'B:E1', allyId: 'A:A3' }), /allié/);
  const g2 = applyAction(s, { type: 'USE_SKILL', index: drain, targetId: 'B:E1', allyId: 'A:A2' });
  assert.equal(getHero(g2, 'B:E1').pv, e1 - 2);
  assert.equal(getHero(g2, 'A:A2').pv, getHero(s, 'A:A2').pv + 2);
  const g3 = applyAction(s, { type: 'USE_SKILL', index: drain, targetId: 'B:E1', allyId: 'A:Groum' });
  assert.equal(getHero(g3, 'A:Groum').pv, getHero(s, 'A:Groum').pv + 2);
});

test('renforts Nalga : Kraama (danse, pas de l\'ombre) et Vanatü (carapace, marées, frappe du sol, donnant donnant)', () => {
  const kraama = byName('Kraama'), vanatu = byName('Vanatü'), sukel = byName('Sukel');
  const idx = (raw, nom) => skillIndex(raw, nom);
  const withSkills = (s, id) => { const h = getHero(s, id); h.unlocked = h.competences.map((_, i) => i); return s; };

  // Danse des abysses : -2 PV à chaque ennemi de la zone 4 × 4, Kraama ne change pas de case. La zone ne déborde
  // pas de la portée (3 cases) : E3, dans le carré mais à 4 cases, est épargné.
  let s = battle([kraama, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], {
    'A:Kraama': [2, 5], 'B:E1': [5, 5], 'B:E2': [4, 6], 'B:E3': [6, 6],
  });
  const pv = (id) => getHero(s, id).pv;
  const before = [pv('B:E1'), pv('B:E2'), pv('B:E3')];
  s = act(withSkills(s, 'A:Kraama'), 'A:Kraama');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(kraama, 'Danse des abysses'), cell: { x: 5, y: 5 } });
  assert.deepEqual([pv('B:E1'), pv('B:E2'), pv('B:E3')], [before[0] - 2, before[1] - 2, before[2]]);
  assert.deepEqual([getHero(s, 'A:Kraama').x, getHero(s, 'A:Kraama').y], [2, 5]);

  // Pas de l'ombre : quitte le corps à corps.
  s = battle([kraama, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Kraama': [5, 5], 'B:E1': [6, 5] });
  getHero(s, 'A:Kraama').engagedWith = ['B:E1']; getHero(s, 'B:E1').engagedWith = ['A:Kraama'];
  s = act(s, 'A:Kraama');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(kraama, 'Pas de l\'ombre'), cell: { x: 5, y: 2 } });
  assert.deepEqual([getHero(s, 'A:Kraama').x, getHero(s, 'A:Kraama').y], [5, 2]);
  assert.deepEqual(getHero(s, 'A:Kraama').engagedWith, []);

  // Pas de l'ombre : ni le décor ni les héros ne gênent. Kraama est emmuré (décor de trois côtés, un ennemi du
  // quatrième) et passe quand même derrière le mur ; seule une case occupée ou de décor est refusée à l'arrivée.
  s = battle([kraama, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Kraama': [5, 5], 'B:E1': [5, 4] });
  s.map = { ...s.map, obstacles: [{ x: 6, y: 5 }, { x: 4, y: 5 }, { x: 5, y: 6 }, { x: 6, y: 6 }, { x: 6, y: 4 }] };
  s = act(s, 'A:Kraama');
  const pas = (cell) => applyAction(s, { type: 'USE_SKILL', index: idx(kraama, 'Pas de l\'ombre'), cell });
  assert.throws(() => pas({ x: 6, y: 5 }), 'pas sur un élément de décor');
  assert.throws(() => pas({ x: 5, y: 4 }), 'pas sur un héros');
  assert.throws(() => pas({ x: 9, y: 5 }), 'pas à plus de 3 cases');
  s = pas({ x: 8, y: 5 });
  assert.deepEqual([getHero(s, 'A:Kraama').x, getHero(s, 'A:Kraama').y], [8, 5], 'derrière le mur');

  // Force des marées : Pluie contagieuse (Sukel) empoisonne sur 1-3, pas sur 4+.
  const poisoned = (die) => {
    let g = battle([sukel, plain('A2'), plain('A3')], [vanatu, plain('E2'), plain('E3')], { 'A:Sukel': [5, 5], 'B:Vanatü': [6, 5] });
    g = act(g, 'A:Sukel');
    g = applyAction(g, { type: 'USE_SKILL', index: idx(sukel, 'Pluie contagieuse') }, dice(die));
    return getHero(g, 'B:Vanatü').conditions.some((c) => c.nom === 'Poison');
  };
  assert.equal(poisoned(3), true);
  assert.equal(poisoned(4), false);

  // Carapace de récif : un tir est annulé sur 5+.
  const archer = { ...plain('Archer'), stats: { ...plain('Archer').stats, TIR: 4, DIST: 5 } };
  s = battle([archer, plain('A2'), plain('A3')], [vanatu, plain('E2'), plain('E3')], { 'A:Archer': [2, 5], 'B:Vanatü': [6, 5] });
  s = act(s, 'A:Archer');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Vanatü' }, dice(5));
  assert.equal(s.lastEvent.type, 'dodge');
  assert.equal(getHero(s, 'B:Vanatü').pv, vanatu.stats.PV);

  // Frappe du sol : l'attaque de base touche aussi l'autre ennemi à son allonge (critiques : 6).
  s = battle([vanatu, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], {
    'A:Vanatü': [5, 5], 'B:E1': [6, 5], 'B:E2': [5, 7], 'B:E3': [11, 11],
  });
  const e = [pv('B:E1'), pv('B:E2'), pv('B:E3')];
  s = act(s, 'A:Vanatü');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(6));
  assert.ok(pv('B:E1') < e[0] && pv('B:E2') < e[1], 'les deux ennemis à portée sont touchés');
  assert.equal(pv('B:E3'), e[2]);

  // Donnant donnant : -2 PV par ennemi de la zone, autant de PV rendus à chaque allié de la zone.
  s = battle([vanatu, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], {
    'A:Vanatü': [5, 5], 'A:A2': [4, 5], 'A:A3': [11, 0], 'B:E1': [6, 5], 'B:E2': [5, 7], 'B:E3': [11, 11],
  });
  getHero(s, 'A:A2').pv -= 5; getHero(s, 'A:A3').pv -= 5;
  const a = [pv('A:A2'), pv('A:A3')];
  s = act(withSkills(s, 'A:Vanatü'), 'A:Vanatü');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(vanatu, 'Donnant donnant') });
  assert.equal(pv('A:A2'), a[0] + 4, '2 ennemis × 2 PV rendus à l\'allié de la zone');
  assert.equal(pv('A:A3'), a[1], 'un allié hors zone ne reçoit rien');
});

test('renforts Kawap : Krimah (bouclier vivant, brise-armure, sans XP) et Séí (dune, tempête, sablier fêlé)', () => {
  const krimah = byName('Krimah'), sei = byName('Séí'), sukel = byName('Sukel');
  const idx = (raw, nom) => skillIndex(raw, nom);
  const armored = { ...plain('Cuirassé'), stats: { ...plain('Cuirassé').stats, ARMURE: 6 } };

  // Bouclier vivant : l'allié adjacent (diagonale comprise) est protégé sur 5+, pas sur 4 ; Krimah, lui, ne l'est pas.
  const hitAlly = (die) => {
    let g = battle([plain('A1'), plain('A2'), plain('A3')], [krimah, plain('E2'), plain('E3')], {
      'A:A1': [5, 5], 'B:E2': [6, 5], 'B:Krimah': [7, 6],
    });
    g = act(g, 'A:A1');
    g = applyAction(g, { type: 'MELEE', targetId: 'B:E2' }, dice(die, 6, 6, 1));
    return getHero(g, 'B:E2').pv;
  };
  assert.equal(hitAlly(5), 20, 'attaque absorbée');
  assert.ok(hitAlly(4) < 20, 'jet raté : l\'attaque passe');
  let s = battle([plain('A1'), plain('A2'), plain('A3')], [krimah, plain('E2'), plain('E3')], { 'A:A1': [5, 5], 'B:Krimah': [6, 5] });
  s = act(s, 'A:A1');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Krimah' }, dice(6));
  assert.ok(getHero(s, 'B:Krimah').pv < krimah.stats.PV, 'Krimah ne se protège pas lui-même');

  // Les dégâts d'une compétence sont absorbés aussi, mais pas ses états (Tempête de l'ombre : -3 PV et aveuglement).
  s = battle([sukel, plain('A2'), plain('A3')], [krimah, plain('E2'), plain('E3')], { 'A:Sukel': [3, 5], 'B:E2': [6, 5], 'B:Krimah': [7, 5] });
  s = act(s, 'A:Sukel');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(sukel, 'Tempête de l\'ombre'), targetId: 'B:E2' }, dice(5));
  assert.equal(getHero(s, 'B:E2').pv, 20);
  assert.ok(getHero(s, 'B:E2').conditions.some((c) => c.nom === 'Aveuglement'));

  // Brise-armure : toute l'armure d'un ennemi voisin, diagonale comprise. Krimah ne gagne jamais d'XP.
  s = battle([krimah, plain('A2'), plain('A3')], [armored, plain('E2'), plain('E3')], { 'A:Krimah': [5, 5], 'B:Cuirassé': [6, 6] });
  s = act(s, 'A:Krimah');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(krimah, 'Brise-armure'), targetId: 'B:Cuirassé' });
  assert.equal(getHero(s, 'B:Cuirassé').arm, 0);
  // L'armure revient à la fin du tour de jeu.
  const fullArm = getHero(s, 'B:Cuirassé').stats.ARM;
  s = applyAction(s, { type: 'END_ACTIVATION' });
  for (let guard = 0; s.tdj === 1 && guard < 10; guard++) {
    const next = s.heroes.find((x) => x.alive && x.team === s.currentPlayer && !x.activated);
    s = applyAction(applyAction(s, { type: 'ACTIVATE', heroId: next.id }), { type: 'END_ACTIVATION' });
  }
  assert.equal(s.tdj, 2);
  assert.equal(getHero(s, 'B:Cuirassé').arm, fullArm);
  s = battle([krimah, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Krimah': [5, 5], 'B:E1': [6, 5] });
  s = act(s, 'A:Krimah');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(6));
  assert.equal(getHero(s, 'A:Krimah').xp, 0, 'un critique ne lui rapporte pas d\'XP');

  // Dune : la case devient un obstacle bas ; on ne s'y pose pas, on ne la traverse pas, elle ne coupe pas la vue.
  s = battle([sei, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Séí': [5, 5], 'B:E1': [9, 5] });
  s = act(s, 'A:Séí');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(sei, 'Dune'), cell: { x: 7, y: 5 } });
  assert.deepEqual(s.map.obstacles.filter((o) => o.dune).map((o) => [o.x, o.y, o.low]), [[7, 5, true]]);
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: idx(sei, 'Dune'), cell: { x: 7, y: 5 } }));
  // Son camp ne peut pas abattre sa dune par mégarde.
  Object.assign(getHero(s, 'A:Séí'), { x: 6, y: 5 });
  assert.deepEqual(duneTargets(s), [], 'Séí n\'attaque pas sa propre dune');
  // Tempête de sable : aveuglement aux ennemis à 2 cases.
  s = battle([sei, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Séí': [5, 5], 'B:E1': [7, 5], 'B:E2': [9, 5] });
  s = act(s, 'A:Séí');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(sei, 'Tempête de sable') });
  assert.ok(getHero(s, 'B:E1').conditions.some((c) => c.nom === 'Aveuglement'));
  assert.ok(!getHero(s, 'B:E2').conditions.some((c) => c.nom === 'Aveuglement'));

  // Attaquer une dune : un dé réussi la détruit, sinon elle reste ; l'attaque de l'activation est consommée.
  const strikeDune = (die) => {
    let g = battle([plain('A1'), plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:A1': [5, 5] });
    g.map = { ...g.map, obstacles: [{ x: 6, y: 5, low: true, kind: 'dune', dune: true }] };
    g = act(g, 'A:A1');
    assert.deepEqual(duneTargets(g), [{ x: 6, y: 5, kind: 'melee' }]);
    g = applyAction(g, { type: 'ATTACK_DUNE', x: 6, y: 5 }, dice(die));
    assert.equal(getHero(g, 'A:A1').attacked, true);
    return g.map.obstacles.length;
  };
  assert.equal(strikeDune(4), 0);
  assert.equal(strikeDune(3), 1);

  // Sablier fêlé : un critique subi, même à distance, coûte 1 orbe à l'équipe de Séí.
  const archer = { ...plain('Archer'), stats: { ...plain('Archer').stats, TIR: 4, DIST: 5 } };
  s = battle([archer, plain('A2'), plain('A3')], [sei, plain('E2'), plain('E3')], { 'A:Archer': [2, 5], 'B:Séí': [6, 5] });
  s.orbs = { ...s.orbs, B: 2 };
  s = act(s, 'A:Archer');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Séí' }, dice(6, 6, 6, 6, 1, 1, 1));
  assert.equal(s.orbs.B, 1);
});

test('renforts Nécro : Philipp (entrave sur 5+, insensible aux états, +1 PV par activation)', () => {
  const philipp = byName('Philipp'), sukel = byName('Sukel');
  const idx = (raw, nom) => skillIndex(raw, nom);
  const rooted = (g, id = 'B:E1') => getHero(g, id).conditions.some((c) => c.nom === 'Immobilisation');
  const setup = () => act(battle([philipp, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], {
    'A:Philipp': [3, 5], 'B:E1': [7, 5], 'B:E2': [8, 6], 'A:A2': [0, 10], 'A:A3': [0, 11],
  }), 'A:Philipp');

  assert.equal(effStat(getHero(setup(), 'A:Philipp'), 'DIST'), 5);
  // Attaque de base : le jet d'entrave suit l'attaque.
  assert.ok(rooted(applyAction(setup(), { type: 'RANGED', targetId: 'B:E1' }, dice(5))), '5+ : immobilisé');
  assert.ok(!rooted(applyAction(setup(), { type: 'RANGED', targetId: 'B:E1' }, dice(4))), '4 : rien');
  // Dard spectral : -1 PV, immobilisation sur 5+.
  let s = applyAction(setup(), { type: 'USE_SKILL', index: idx(philipp, 'Dard spectral'), targetId: 'B:E1' }, dice(5));
  assert.equal(getHero(s, 'B:E1').pv, 19);
  assert.ok(rooted(s));
  assert.ok(!rooted(applyAction(setup(), { type: 'USE_SKILL', index: idx(philipp, 'Dard spectral'), targetId: 'B:E1' }, dice(4))));
  // Essaim d'aiguillons : 3 × 3, -2 PV chacun, sans immobilisation (même sur un 6).
  s = applyAction(setup(), { type: 'USE_SKILL', index: idx(philipp, 'Essaim d\'aiguillons'), cell: { x: 7, y: 5 } }, dice(6));
  assert.deepEqual([getHero(s, 'B:E1').pv, getHero(s, 'B:E2').pv], [18, 18]);
  assert.ok(!rooted(s, 'B:E1') && !rooted(s, 'B:E2'));
  // Clouage d'âme : -2 PV et immobilisation certaine (1 tour, comme d'habitude).
  s = applyAction(setup(), { type: 'USE_SKILL', index: idx(philipp, 'Clouage d\'âme'), targetId: 'B:E1' }, dice(1));
  assert.equal(getHero(s, 'B:E1').pv, 18);
  assert.equal(getHero(s, 'B:E1').conditions.find((c) => c.nom === 'Immobilisation').turns, 1);

  // Âme en paix : les dégâts passent (Voile raté sur 1 ; -3 PV, +1 du Gribouillage de Sukel), pas l'aveuglement.
  s = battle([sukel, plain('A2'), plain('A3')], [philipp, plain('E2'), plain('E3')], { 'A:Sukel': [3, 5], 'B:Philipp': [6, 5] });
  s = act(s, 'A:Sukel');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(sukel, 'Tempête de l\'ombre'), targetId: 'B:Philipp' }, dice(1));
  assert.equal(getHero(s, 'B:Philipp').pv, 7);
  assert.deepEqual(getHero(s, 'B:Philipp').conditions, []);
  // +1 PV au début de son activation, sans dépasser son maximum.
  s = battle([philipp, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')]);
  getHero(s, 'A:Philipp').pv = 5;
  assert.equal(getHero(act(s, 'A:Philipp'), 'A:Philipp').pv, 6);
  s = battle([philipp, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')]);
  assert.equal(getHero(act(s, 'A:Philipp'), 'A:Philipp').pv, 11);
});

test('renforts Nécro : Oktav (lanterne, fosses, coup de pelle, mise en terre)', () => {
  const oktav = byName('Oktav');
  const idx = (nom) => skillIndex(oktav, nom);
  const team = () => [oktav, plain('A2'), plain('A3')], foes = () => [plain('E1'), plain('E2'), plain('E3')];

  // Lanterne : +3 PV (maximum et compteur) à l'allié voisin, diagonale comprise ; rien pour Oktav ni pour l'allié éloigné.
  let s = battle(team(), foes(), { 'A:Oktav': [5, 5], 'A:A2': [6, 6], 'A:A3': [0, 11] });
  s = act(s, 'A:A2');
  assert.deepEqual([getHero(s, 'A:A2').pv, getHero(s, 'A:A2').stats.PV], [23, 23]);
  assert.equal(getHero(s, 'A:A3').pv, 20);
  assert.equal(getHero(s, 'A:Oktav').pv, 14);
  // Dans la lumière, l'aveuglement est ignoré ; il reprend dès qu'on en sort, et les 3 PV repartent.
  getHero(s, 'A:A2').conditions.push({ nom: 'Aveuglement', turns: 2 });
  assert.equal(effStat(getHero(s, 'A:A2'), 'DIST'), 6);
  s = applyAction(s, { type: 'MOVE', x: 8, y: 6 });
  assert.deepEqual([getHero(s, 'A:A2').pv, getHero(s, 'A:A2').stats.PV], [20, 20]);
  assert.equal(effStat(getHero(s, 'A:A2'), 'DIST'), 0);
  // Un allié blessé ne descend pas sous 1 PV en sortant.
  s = battle(team(), foes(), { 'A:Oktav': [5, 5], 'A:A2': [6, 6], 'A:A3': [0, 11] });
  s = act(s, 'A:A2');
  getHero(s, 'A:A2').pv = 2;
  s = applyAction(s, { type: 'MOVE', x: 8, y: 6 });
  assert.equal(getHero(s, 'A:A2').pv, 1);

  // Fosse : obstacle bas ; la sixième comble la plus ancienne.
  const pit = (x, y) => ({ x, y, low: true, kind: 'fosse', pit: true, owner: 'A:Oktav' });
  s = battle(team(), foes(), { 'A:Oktav': [5, 5], 'B:E1': [9, 5] });
  s = act(s, 'A:Oktav');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Fosse'), cell: { x: 7, y: 5 } });
  assert.deepEqual(s.map.obstacles.map((o) => [o.x, o.y, o.low, o.kind]), [[7, 5, true, 'fosse']]);
  assert.deepEqual(duneTargets(s), [], 'une fosse ne s\'attaque pas');
  assert.equal(getHero(s, 'A:Oktav').xp, 1, 'creuser rapporte 1 XP');
  // Oktav et ses alliés traversent ses fosses sans s'y arrêter ; elles bloquent les ennemis.
  s = battle(team(), foes(), { 'A:Oktav': [5, 5], 'A:A2': [5, 7] });
  s.map = { ...s.map, obstacles: [pit(6, 5)] };
  s = act(s, 'A:Oktav');
  assert.ok(moveOptions(s).has('7,5') && !moveOptions(s).has('6,5'));
  assert.deepEqual(movePath(s, 7, 5), [{ x: 6, y: 5 }, { x: 7, y: 5 }]);
  assert.deepEqual(movePath(s, 6, 5), []);
  s = applyAction(s, { type: 'MOVE', x: 7, y: 5 });
  assert.deepEqual([getHero(s, 'A:Oktav').x, getHero(s, 'A:Oktav').y], [7, 5]);
  s = battle(team(), foes(), { 'A:Oktav': [0, 0], 'A:A2': [5, 5], 'B:E1': [5, 9] });
  s.map = { ...s.map, obstacles: [pit(6, 5)] };
  s = act(s, 'A:A2');
  assert.deepEqual(movePath(s, 7, 5), [{ x: 6, y: 5 }, { x: 7, y: 5 }], 'un allié traverse la fosse');
  assert.ok(!moveOptions(s).has('6,5'), 'sans s\'y arrêter');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s.map = { ...s.map, obstacles: [pit(5, 8)] };
  s = act(s, 'B:E1');
  assert.notDeepEqual(movePath(s, 5, 7), [{ x: 5, y: 8 }, { x: 5, y: 7 }], 'un ennemi contourne la fosse');
  s = battle(team(), foes(), { 'A:Oktav': [5, 5] });
  s.map = { ...s.map, obstacles: [pit(1, 8), pit(2, 8), pit(3, 8), pit(4, 8), pit(5, 9)] };
  s = act(s, 'A:Oktav');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Fosse'), cell: { x: 5, y: 7 } });
  assert.deepEqual(s.map.obstacles.map((o) => [o.x, o.y]), [[2, 8], [3, 8], [4, 8], [5, 9], [5, 7]]);
  // Jusqu'à 3 fosses d'un coup, où il veut à portée (pas forcément voisines) ; au-delà de 5 en jeu, les plus anciennes se comblent.
  s = battle(team(), foes(), { 'A:Oktav': [5, 5], 'B:E1': [9, 5] });
  s.map = { ...s.map, obstacles: [pit(1, 8), pit(2, 8), pit(3, 8), pit(4, 9)] };
  s = act(s, 'A:Oktav');
  const xp = getHero(s, 'A:Oktav').xp;
  const dig = (cells) => applyAction(s, { type: 'USE_SKILL', index: idx('Fosse'), cells });
  assert.throws(() => dig([{ x: 6, y: 6 }, { x: 7, y: 6 }, { x: 6, y: 7 }, { x: 7, y: 7 }]), /de 1 à 3/);
  assert.throws(() => dig([{ x: 7, y: 7 }, { x: 8, y: 7 }]), /à portée/);
  s = dig([{ x: 7, y: 5 }, { x: 3, y: 5 }, { x: 5, y: 7 }]);
  assert.deepEqual(s.map.obstacles.map((o) => [o.x, o.y]), [[3, 8], [4, 9], [7, 5], [3, 5], [5, 7]]);
  assert.equal(getHero(s, 'A:Oktav').xp, xp + 1, '1 XP par lancer');

  // Coup de pelle : la cible blessée recule de 2 cases ; une attaque ratée ne la déplace pas.
  const shovel = (...faces) => {
    let g = battle(team(), foes(), { 'A:Oktav': [5, 5], 'B:E1': [6, 5] });
    g = act(g, 'A:Oktav');
    return getHero(applyAction(g, { type: 'USE_SKILL', index: idx('Coup de pelle'), targetId: 'B:E1' }, dice(...faces)), 'B:E1');
  };
  assert.equal(shovel(6).x, 8);
  assert.ok(shovel(6).pv < 20);
  assert.deepEqual([shovel(1).x, shovel(1).pv], [6, 20]);

  // Mise en terre : seulement sur un ennemi voisin d'une fosse ; -4 PV, immobilisation, fosse comblée.
  s = battle(team(), foes(), { 'A:Oktav': [5, 5], 'B:E1': [7, 5], 'B:E2': [5, 8] });
  s.map = { ...s.map, obstacles: [pit(8, 6)] };
  s = act(s, 'A:Oktav');
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Oktav'), idx('Mise en terre')), ['B:E1']);
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Mise en terre'), targetId: 'B:E1' });
  assert.equal(getHero(s, 'B:E1').pv, 16);
  assert.ok(getHero(s, 'B:E1').conditions.some((c) => c.nom === 'Immobilisation'));
  assert.deepEqual(s.map.obstacles, []);
});

test('renforts Nains : Frym (rage dévorante, sang bouillant, cœur de braise, cornes et souffle du balrog)', () => {
  const frym = byName('Frym'), slam = byName('Slam');
  const idx = (nom) => skillIndex(frym, nom);
  const team = () => [frym, plain('A2'), plain('A3')], foes = () => [plain('E1'), plain('E2'), plain('E3')];
  const melee = (pv, ...faces) => {
    let g = battle(team(), foes(), { 'A:Frym': [5, 5], 'B:E1': [6, 5] });
    if (pv) getHero(g, 'A:Frym').pv = pv;
    g = act(g, 'A:Frym');
    return applyAction(g, { type: 'MELEE', targetId: 'B:E1' }, dice(...faces));
  };
  // Rage dévorante : -1 PV par attaque au corps à corps, touchée ou non, sans passer par l'armure.
  assert.deepEqual([getHero(melee(0, 1), 'A:Frym').pv, getHero(melee(0, 1), 'A:Frym').arm], [13, 6]);
  assert.equal(getHero(melee(0, 6), 'A:Frym').pv, 13);
  assert.equal(getHero(melee(1, 1), 'A:Frym').alive, false, 'la rage peut le mettre hors de combat');
  // Sang bouillant : 6 dés au-dessus de 7 PV, 8 dés à 7 PV ou moins (chaque 4 = 1 touche sans défense).
  assert.equal(getHero(melee(8, 4), 'B:E1').pv, 14);
  assert.equal(getHero(melee(7, 4), 'B:E1').pv, 12);

  // Cœur de braise : le Fracas de Slam (critique au corps à corps) ne l'immobilise pas.
  let s = battle([slam, plain('A2'), plain('A3')], [frym, plain('E2'), plain('E3')], { 'A:Slam': [5, 5], 'B:Frym': [6, 5], 'B:E2': [7, 5] });
  s = act(s, 'A:Slam');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Frym' }, dice(6, 6, 6, 6, 6, 1, 1, 1));
  assert.ok(getHero(s, 'B:E2').conditions.some((c) => c.nom === 'Immobilisation'));
  assert.deepEqual(getHero(s, 'B:Frym').conditions, []);

  // Hache embrasée : la prochaine attaque brûle.
  s = battle(team(), foes(), { 'A:Frym': [5, 5], 'B:E1': [6, 5] });
  s = act(s, 'A:Frym');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Hache embrasée') });
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(4));
  assert.ok(getHero(s, 'B:E1').conditions.some((c) => c.nom === 'Brûlure'));
  assert.equal(getHero(s, 'B:E1').pv, 14, '6 touches, sans bonus de dégâts');
  // … et elle critique sur 5+.
  s = battle(team(), foes(), { 'A:Frym': [5, 5], 'B:E1': [6, 5] });
  s = act(s, 'A:Frym');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Hache embrasée') });
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(5));
  assert.equal(s.lastEvent.crits, 6, 'les 5 sont des critiques');

  // Cornes du balrog : charge au contact (2 cases au plus), attaque à 6 dés, repousse de 2 cases, et la rage se paie.
  s = battle(team(), foes(), { 'A:Frym': [3, 5], 'B:E1': [5, 5] });
  s = act(s, 'A:Frym');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Cornes du balrog'), targetId: 'B:E1' }, dice(4));
  assert.deepEqual([getHero(s, 'A:Frym').x, getHero(s, 'B:E1').x, getHero(s, 'B:E1').pv, getHero(s, 'A:Frym').pv], [4, 7, 14, 13]);
  // Trop loin (à 3 cases) : hors de portée.
  s = battle(team(), foes(), { 'A:Frym': [3, 5], 'B:E1': [6, 5] });
  s = act(s, 'A:Frym');
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: idx('Cornes du balrog'), targetId: 'B:E1' }, dice(4)));

  // Souffle du balrog : ligne de 4 cases, -3 PV et brûlure aux ennemis, alliés épargnés.
  s = battle(team(), foes(), { 'A:Frym': [3, 5], 'A:A2': [6, 5], 'B:E1': [5, 5], 'B:E2': [7, 5], 'B:E3': [8, 5] });
  s = act(s, 'A:Frym');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Souffle du balrog'), cell: { x: 4, y: 5 } });
  assert.deepEqual(['A:A2', 'B:E1', 'B:E2', 'B:E3'].map((id) => getHero(s, id).pv), [20, 17, 17, 20]);
  assert.ok(getHero(s, 'B:E2').conditions.some((c) => c.nom === 'Brûlure'));
});

test('renforts Nains : Merlo (main-crochet, vendange, tournée générale, vin renversé, grand cru)', () => {
  const merlo = byName('Merlo');
  const idx = (nom) => skillIndex(merlo, nom);
  const team = () => [merlo, plain('A2'), plain('A3')], foes = () => [plain('E1'), plain('E2'), plain('E3')];
  const bleeds = (g, id = 'B:E1') => getHero(g, id).conditions.some((c) => c.nom === 'Saignement');
  const hook = (...faces) => {
    let g = battle(team(), foes(), { 'A:Merlo': [5, 5], 'B:E1': [6, 5] });
    g = act(g, 'A:Merlo');
    return applyAction(g, { type: 'MELEE', targetId: 'B:E1' }, dice(...faces));
  };
  // Main-crochet : saignement sur 4+ ; Vendange : ce sang rend 1 PE (attaque à 1 PE, donc retour à 10).
  let s = hook(4);
  assert.ok(bleeds(s));
  assert.equal(s.pe.A, TEAM_PE);
  s = hook(3);
  assert.ok(!bleeds(s));
  assert.equal(s.pe.A, TEAM_PE - 1);

  // Tournée générale : +1D ATT aux alliés voisins, diagonale comprise ; ni Merlo ni l'allié éloigné.
  s = battle(team(), foes(), { 'A:Merlo': [5, 5], 'A:A2': [6, 6], 'A:A3': [8, 5] });
  s = act(s, 'A:Merlo');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Tournée générale') });
  assert.deepEqual(['A:A2', 'A:A3', 'A:Merlo'].map((id) => effStat(getHero(s, id), 'ATT')), [3, 2, 5]);
  // … et la prochaine attaque des alliés servis critique sur 5+ (pas celle de l'allié éloigné, ni de Merlo).
  assert.deepEqual(['A:A2', 'A:A3', 'A:Merlo'].map((id) => getHero(s, id).nextAttack?.critMin ?? 6), [5, 6, 6]);

  // … et elle reste permise après une course (soutien), contrairement à la bouteille.
  s = battle(team(), foes(), { 'A:Merlo': [5, 5], 'A:A2': [6, 6], 'B:E1': [8, 5] });
  s = act(s, 'A:Merlo');
  getHero(s, 'A:Merlo').ran = true;
  assert.equal(skillBlocker(s, getHero(s, 'A:Merlo'), idx('Tournée générale')), null);
  assert.ok(skillBlocker(s, getHero(s, 'A:Merlo'), idx('Cadavre de bouteille')));

  // Vin renversé : ligne de 3 cases, 1 PE perdu par ennemi touché.
  s = battle(team(), foes(), { 'A:Merlo': [5, 5], 'B:E1': [6, 5], 'B:E2': [8, 5], 'B:E3': [9, 5] });
  s = act(s, 'A:Merlo');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Vin renversé'), cell: { x: 6, y: 5 } });
  assert.equal(s.pe.B, TEAM_PE - 2);

  // Grand cru : seulement sur une cible qui saigne ; -3 PV et +3 PV pour Merlo.
  s = battle(team(), foes(), { 'A:Merlo': [5, 5], 'B:E1': [6, 5] });
  getHero(s, 'A:Merlo').pv = 10;
  s = act(s, 'A:Merlo');
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Merlo'), idx('Grand cru')), []);
  getHero(s, 'B:E1').conditions.push({ nom: 'Saignement' });
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Grand cru'), targetId: 'B:E1' });
  assert.deepEqual([getHero(s, 'B:E1').pv, getHero(s, 'A:Merlo').pv], [17, 13]);

  // Cadavre de bouteille (rang I, acquise d'office) : à 3 cases au plus, -1 PV et saignement, pour 2 PE ; pas de Vendange.
  s = battle(team(), foes(), { 'A:Merlo': [5, 5], 'B:E1': [8, 5], 'B:E2': [9, 9] });
  s = act(s, 'A:Merlo');
  assert.ok(getHero(s, 'A:Merlo').unlocked.includes(idx('Cadavre de bouteille')));
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Merlo'), idx('Cadavre de bouteille')), ['B:E1']);
  const pvBefore = getHero(s, 'B:E1').pv;
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Cadavre de bouteille'), targetId: 'B:E1' });
  assert.equal(getHero(s, 'B:E1').pv, pvBefore - 1);
  assert.ok(bleeds(s));
  assert.equal(s.pe.A, TEAM_PE - 2);
});

test('renforts Scribs : Blac (rature, sans arme, désengagement gratuit) et Oka (plumage de l\'oracle, lames)', () => {
  const blac = byName('Blac'), oka = byName('Oka'), kujom = byName('Kujom'), philipp = byName('Philipp'), merlo = byName('Merlo');
  const idx = (raw, nom) => skillIndex(raw, nom);

  // Sans arme : aucune cible au corps à corps, même au contact. Feuille volante : se désengager est gratuit.
  let s = battle([blac, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Blac': [5, 5], 'B:E1': [6, 5] });
  getHero(s, 'A:Blac').engagedWith = ['B:E1'];
  getHero(s, 'B:E1').engagedWith = ['A:Blac'];
  s = act(s, 'A:Blac');
  assert.deepEqual(meleeTargets(s), []);
  assert.throws(() => applyAction(s, { type: 'MELEE', targetId: 'B:E1' }));
  assert.equal(heroOptions(s, 'A:Blac').disengageCost, 0);
  s = applyAction(s, { type: 'DISENGAGE' });
  assert.equal(s.pe.A, TEAM_PE);
  assert.deepEqual(getHero(s, 'A:Blac').engagedWith, []);

  // Rature en défense : l'ennemi qui vise Blac relance son bon jet d'attaque (6, 6 puis 1, 1), une fois par tour de jeu.
  s = battle([plain('A1'), plain('A2'), plain('A3')], [blac, plain('E2'), plain('E3')], { 'A:A1': [5, 5], 'B:Blac': [6, 5] });
  s = act(s, 'A:A1');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Blac' }, dice(6, 6, 1, 1, 1, 1));
  assert.equal(getHero(s, 'B:Blac').pv, 10);
  assert.ok(getHero(s, 'B:Blac').passiveUsed.includes('rature'));
  // Un jet médiocre (moins de la moitié de réussites) ne la déclenche pas.
  s = battle([plain('A1', { ATT: 3 }), plain('A2'), plain('A3')], [blac, plain('E2'), plain('E3')], { 'A:A1': [5, 5], 'B:Blac': [6, 5] });
  s = act(s, 'A:A1');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Blac' }, dice(4, 1, 1, 1, 1));
  assert.ok(!getHero(s, 'B:Blac').passiveUsed.includes('rature'));
  // Rature en attaque : l'ennemi relance son bon jet de défense (6, 6 puis 1, 1) : les 6 touches passent.
  s = battle([blac, plain('A2'), plain('A3')], [plain('E1', { DEF: 2 }), plain('E2'), plain('E3')], { 'A:Blac': [3, 5], 'B:E1': [7, 5] });
  s = act(s, 'A:Blac');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E1' }, dice(4, 4, 4, 4, 4, 4, 6, 6, 1, 1));
  assert.equal(getHero(s, 'B:E1').pv, 14);

  // Biffure : -2D DEF (Point final, le KO, a son propre test).
  s = battle([blac, plain('A2'), plain('A3')], [plain('E1', { DEF: 3 }), plain('E2'), plain('E3')], { 'A:Blac': [3, 5], 'B:E1': [7, 5] });
  s = act(s, 'A:Blac');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(blac, 'Biffure'), targetId: 'B:E1' });
  assert.equal(effStat(getHero(s, 'B:E1'), 'DEF'), 1);

  // Plumage de l'oracle : à distance, les critiques deviennent des touches simples.
  s = battle([kujom, plain('A2'), plain('A3')], [oka, plain('E2'), plain('E3')], { 'A:Kujom': [3, 5], 'B:Oka': [7, 5] });
  s = act(s, 'A:Kujom');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Oka' }, dice(6, 6, 6, 1, 1, 1, 1));
  assert.equal(s.lastEvent.crits, 0);
  assert.equal(getHero(s, 'B:Oka').pv, 9);
  // … et l'attaque à distance ne lui inflige aucun état (aiguillons de Philipp réussis sur 4).
  s = battle([philipp, plain('A2'), plain('A3')], [oka, plain('E2'), plain('E3')], { 'A:Philipp': [3, 5], 'B:Oka': [7, 5] });
  s = act(s, 'A:Philipp');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Oka' }, dice(4));
  assert.deepEqual(getHero(s, 'B:Oka').conditions, []);
  assert.equal(getHero(s, 'B:Oka').shotGuard, undefined);
  // Au corps à corps, le plumage ne joue pas : le crochet de Merlo le fait saigner.
  s = battle([merlo, plain('A2'), plain('A3')], [oka, plain('E2'), plain('E3')], { 'A:Merlo': [5, 5], 'B:Oka': [6, 5] });
  s = act(s, 'A:Merlo');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Oka' }, dice(4));
  assert.ok(getHero(s, 'B:Oka').conditions.some((c) => c.nom === 'Saignement'));

  // Coupe-papier ignore l'armure ; Verdict gravé : 6 dés, critiques sur 5+ ; Vol silencieux : 5 cases, même engagé.
  const cut = (nom, ...faces) => {
    let g = battle([oka, plain('A2'), plain('A3')], [plain('E1', { ARMURE: 5 }), plain('E2'), plain('E3')], { 'A:Oka': [5, 5], 'B:E1': [6, 5] });
    g = act(g, 'A:Oka');
    return applyAction(g, { type: 'USE_SKILL', index: idx(oka, nom), targetId: 'B:E1' }, dice(...faces));
  };
  s = cut('Coupe-papier', 4);
  assert.deepEqual([getHero(s, 'B:E1').pv, getHero(s, 'B:E1').arm], [16, 5]);
  s = cut('Verdict gravé', 5);
  assert.equal(s.lastEvent.crits, 6);
  s = battle([oka, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Oka': [5, 5], 'B:E1': [6, 5] });
  getHero(s, 'A:Oka').engagedWith = ['B:E1'];
  getHero(s, 'B:E1').engagedWith = ['A:Oka'];
  s = act(s, 'A:Oka');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(oka, 'Vol silencieux'), cell: { x: 10, y: 5 } });
  assert.deepEqual([getHero(s, 'A:Oka').x, getHero(s, 'A:Oka').y], [10, 5]);
});

test('renforts Elfes : Wyrn et son double (leurre, force doublée, volte-face, spores, essaim)', () => {
  const wyrn = byName('Wyrn');
  const idx = (nom) => skillIndex(wyrn, nom);
  const setup = () => {
    let s = battle([wyrn, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Wyrn': [5, 5], 'B:E1': [6, 5], 'B:E2': [6, 2] });
    s = act(s, 'A:Wyrn');
    return applyAction(s, { type: 'USE_SKILL', index: idx('Dédoublement'), cell: { x: 6, y: 4 } });
  };
  const double = (s) => s.heroes.find((h) => h.decoy);

  // Dédoublement : le double apparaît sur la case voisine, hors de l'équipe ; un seul à la fois.
  let s = setup();
  assert.deepEqual([double(s).x, double(s).y, double(s).id], [6, 4, 'A:Wyrn-double']);
  assert.equal(s.pe.A, TEAM_PE - 2);
  assert.ok(getHero(s, 'A:Wyrn').doubleChoice);
  assert.match(skillBlocker(s, getHero(s, 'A:Wyrn'), idx('Dédoublement')), /déjà en jeu/);
  // Le joueur choisit le vrai : ici Wyrn prend la case du double, sans rien coûter.
  const swapped = applyAction(s, { type: 'CHOOSE_REAL', swap: true });
  assert.deepEqual([getHero(swapped, 'A:Wyrn').x, getHero(swapped, 'A:Wyrn').y, double(swapped).x, double(swapped).y], [6, 4, 5, 5]);
  assert.equal(swapped.pe.A, TEAM_PE - 2);
  assert.throws(() => applyAction(swapped, { type: 'CHOOSE_REAL', swap: true }));

  // Un ennemi touche le vrai Wyrn : le double disparaît.
  {
    const hit = applyAction(s, { type: 'CHOOSE_REAL', swap: false });
    strike(hit, getHero(hit, 'B:E1'), getHero(hit, 'A:Wyrn'), { kind: 'melee', dice: 3, noDefense: true }, dice(6));
    assert.ok(!double(hit), 'le double s\'est brisé');
    assert.equal(getHero(hit, 'A:Wyrn').double, false);
  }
  // Force du double : 3D ATT deviennent 6D au corps à corps tant que le double est là.
  s = applyAction(s, { type: 'CHOOSE_REAL', swap: false });
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 6);
  assert.equal(getHero(s, 'B:E1').pv, 14);
  // Le double montre les mêmes jauges que Wyrn.
  getHero(s, 'A:Wyrn').pv = 9;
  s = applyAction(s, { type: 'END_ACTIVATION' });
  assert.equal(double(s).pv, 9);

  // Le double pare avec 3 dés de DEF : une touche parée ne le fait pas disparaître.
  {
    let p = act(s, 'B:E1');
    p = applyAction(p, { type: 'MELEE', targetId: 'A:Wyrn-double' }, dice(4, 1, 1, 4, 1, 1));
    assert.ok(double(p), 'touche parée : le double reste');
  }
  // Un ennemi touche le double (un critique) : aucun dégât, le double disparaît, Wyrn retombe à 3D.
  s = act(s, 'B:E1');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:Wyrn-double' }, dice(6));
  assert.equal(double(s), undefined);
  assert.equal(getHero(s, 'A:Wyrn').pv, 9);
  assert.equal(getHero(s, 'A:Wyrn').double, false);
  assert.deepEqual(getHero(s, 'B:E1').engagedWith.filter((id) => id.endsWith('-double')), []);

  // Reflet sacrifié (2 PE) : la première attaque ennemie sur Wyrn frappe le double, qui disparaît ; la suivante passe.
  s = setup();
  s = applyAction(s, { type: 'CHOOSE_REAL', swap: false });
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Reflet sacrifié') });
  assert.equal(s.pe.A, TEAM_PE - 4);
  assert.ok(getHero(s, 'A:Wyrn').mirrorGuard);
  assert.match(skillBlocker(s, getHero(s, 'A:Wyrn'), idx('Reflet sacrifié')), /déjà/);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E1');
  const wyrnPv = getHero(s, 'A:Wyrn').pv;
  s = applyAction(s, { type: 'MELEE', targetId: 'A:Wyrn' }, dice(6, 6, 6, 1, 1, 1));
  assert.equal(getHero(s, 'A:Wyrn').pv, wyrnPv, 'Wyrn ne subit rien');
  assert.equal(double(s), undefined, 'le double s\'est sacrifié');
  assert.equal(getHero(s, 'A:Wyrn').mirrorGuard, undefined);

  // Spores trompeuses : -2 PV et aveuglement autour du double, qui disparaît.
  s = setup();
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Spores trompeuses') });
  assert.equal(getHero(s, 'B:E1').pv, 18);
  assert.ok(getHero(s, 'B:E1').conditions.some((c) => c.nom === 'Aveuglement'));
  assert.equal(double(s), undefined);
  assert.match(skillBlocker(s, getHero(s, 'A:Wyrn'), idx('Reflet sacrifié')), /Aucun double/);

  // Essaim de papillons : E1 au contact de Wyrn, E2 au contact du double seulement ; chacun subit 6D.
  s = setup();
  Object.assign(getHero(s, 'B:E2'), { x: 6, y: 3 });
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Essaim de papillons') }, dice(4));
  assert.deepEqual([getHero(s, 'B:E1').pv, getHero(s, 'B:E2').pv], [14, 14]);

  // Deux corps : chacun marche de son côté (une fois par activation), une seule attaque pour les deux.
  s = setup();
  s = applyAction(s, { type: 'CHOOSE_REAL', swap: false });
  s = applyAction(s, { type: 'SELECT_BODY', double: true });
  assert.equal(heroOptions(s).moveBody, 'double');
  s = applyAction(s, { type: 'MOVE', x: 6, y: 1 });
  assert.deepEqual([double(s).x, double(s).y, getHero(s, 'A:Wyrn').x, getHero(s, 'A:Wyrn').y], [6, 1, 5, 5]);
  assert.equal(heroOptions(s).moveBody, 'real', 'après sa marche, la main revient au vrai Wyrn');
  assert.throws(() => applyAction(applyAction(s, { type: 'SELECT_BODY', double: true }), { type: 'MOVE', x: 7, y: 1 }), /déjà déplacé/);
  // Le double, au contact de E2, attaque pour Wyrn ; ensuite plus aucune attaque, même au contact de E1.
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E2' }, dice(4));
  assert.equal(getHero(s, 'B:E2').pv, 14);
  assert.throws(() => applyAction(s, { type: 'MELEE', targetId: 'B:E1' }), /déjà attaqué/);
  // Le vrai Wyrn garde sa propre marche (il était engagé par E1 : il se désengage d'abord).
  getHero(s, 'A:Wyrn').engagedWith = [];
  getHero(s, 'B:E1').engagedWith = [];
  s = applyAction(s, { type: 'MOVE', x: 3, y: 5 });
  assert.deepEqual([getHero(s, 'A:Wyrn').x, getHero(s, 'A:Wyrn').y, double(s).x, double(s).y], [3, 5, 6, 1]);

  // Volte-face (rang III) : le vrai et le faux échangent leurs places.
  s = setup();
  s = applyAction(s, { type: 'CHOOSE_REAL', swap: false });
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Volte-face') });
  assert.deepEqual([getHero(s, 'A:Wyrn').x, getHero(s, 'A:Wyrn').y, double(s).x, double(s).y], [6, 4, 5, 5]);

  // Une zone ennemie dissipe le double sans le blesser ; Wyrn hors de combat, le double disparaît.
  s = setup();
  s = applyAction(s, { type: 'END_ACTIVATION' });
  getHero(s, 'A:Wyrn').pv = 0;
  getHero(s, 'A:Wyrn').alive = false;
  s = act(s, 'B:E3');
  assert.equal(double(s), undefined);
  assert.equal(s.heroes.length, 6);
});

test('renforts Elfes : Elowen (garde du loup, appel de la meute, œil du chasseur, lâcher le loup)', () => {
  const elowen = byName('Elowen'), nerdael = byName('Nerdaël');
  const idx = (nom) => skillIndex(elowen, nom);

  // Garde du loup : l'ennemi qui s'arrête à son contact est mordu (2D), une fois par tour de jeu.
  let s = battle([plain('Mover'), plain('X'), plain('Y')], [elowen, plain('F'), plain('G')], { 'A:Mover': [3, 5], 'B:Elowen': [5, 5] });
  s = act(s, 'A:Mover');
  s = applyAction(s, { type: 'MOVE', x: 4, y: 5 }, dice(4, 5));
  assert.equal(getHero(s, 'A:Mover').pv, 18);
  assert.ok(getHero(s, 'B:Elowen').passiveUsed.includes('gardeDuLoup'));

  // Appel de la meute : +1D ATT à un allié. Lâcher le loup : -3 PV et immobilisation.
  s = battle([elowen, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Elowen': [3, 5], 'A:A2': [3, 6], 'B:E1': [7, 5] });
  s = act(s, 'A:Elowen');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Appel de la meute'), targetId: 'A:A2' });
  assert.equal(effStat(getHero(s, 'A:A2'), 'ATT'), 3);
  // … l'immobilisation se joue sur 4+ : ratée sur 3, réussie sur 4.
  const wolf = (face) => applyAction(s, { type: 'USE_SKILL', index: idx('Lâcher le loup'), targetId: 'B:E1' }, dice(face));
  assert.deepEqual([getHero(wolf(3), 'B:E1').pv, effStat(getHero(wolf(3), 'B:E1'), 'MOUV') > 0], [17, true]);
  assert.deepEqual([getHero(wolf(4), 'B:E1').pv, effStat(getHero(wolf(4), 'B:E1'), 'MOUV')], [17, 0]);
  s = wolf(4);

  // Œil du chasseur : les 5 deviennent des critiques, à l'attaque…
  s = battle([elowen, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Elowen': [3, 5], 'B:E1': [7, 5] });
  s = act(s, 'A:Elowen');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Œil du chasseur'), targetId: 'A:Elowen' });
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E1' }, dice(5));
  assert.equal(s.lastEvent.crits, 4);
  // … comme au soin (Nerdaël : chaque 5 rend 2 PV au lieu de 1).
  s = battle([elowen, nerdael, plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Elowen': [3, 5], 'A:Nerdaël': [3, 6], 'A:A3': [3, 7] });
  getHero(s, 'A:A3').pv = 5;
  s = act(s, 'A:Elowen');
  s = applyAction(s, { type: 'USE_SKILL', index: idx('Œil du chasseur'), targetId: 'A:Nerdaël' });
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E1');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'A:Nerdaël');
  const dice5 = effStat(getHero(s, 'A:Nerdaël'), 'SORT');
  s = applyAction(s, { type: 'HEAL', targetId: 'A:A3' }, dice(5));
  assert.equal(s.lastEvent.crits, dice5);
  assert.equal(getHero(s, 'A:A3').pv, 5 + 2 * dice5);
});

test('renforts Drakko : Kalha (crevasse, massue, éruption) et Flink (vol, souffle, tourbillon, lame ensorcelée)', () => {
  const kalha = byName('Kalha'), flink = byName('Flink');
  const idx = (raw, nom) => skillIndex(raw, nom);

  // Crevasse de lave : ligne de 2 cases, -1 PV et brûlure. Aura protectrice : pas de critique contre elle.
  let s = battle([kalha, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Kalha': [5, 5], 'B:E1': [6, 5], 'B:E2': [7, 5] });
  s = act(s, 'A:Kalha');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(kalha, 'Crevasse de lave'), cell: { x: 6, y: 5 } });
  assert.deepEqual([getHero(s, 'B:E1').pv, getHero(s, 'B:E2').pv], [19, 19]);
  assert.ok(getHero(s, 'B:E2').conditions.some((c) => c.nom === 'Brûlure'));
  // Coup de massue : 6D, la cible blessée recule de 2 cases.
  Object.assign(getHero(s, 'B:E2'), { x: 10, y: 10 });
  s = applyAction(s, { type: 'USE_SKILL', index: idx(kalha, 'Coup de massue'), targetId: 'B:E1' }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 6);
  assert.equal(getHero(s, 'B:E1').pv, 13);
  assert.equal(getHero(s, 'B:E1').x, 8);
  // Éruption : -2 PV, brûlure et recul d'1 case autour d'elle (diagonales comprises).
  s = battle([kalha, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Kalha': [5, 5], 'B:E1': [6, 5], 'B:E2': [4, 4] });
  s = act(s, 'A:Kalha');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(kalha, 'Éruption') });
  assert.deepEqual([getHero(s, 'B:E1').pv, getHero(s, 'B:E2').pv], [18, 18]);
  assert.equal(getHero(s, 'B:E1').x, 7);
  s = battle([plain('A1'), plain('A2'), plain('A3')], [kalha, plain('E2'), plain('E3')], { 'A:A1': [5, 5], 'B:Kalha': [6, 5] });
  s = act(s, 'A:A1');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Kalha' }, dice(6, 6, 1, 1));
  assert.equal(s.lastEvent.crits, 0);

  // Ailes du démon : Flink passe par-dessus un mur de héros et d'obstacles, mais reste soumis à l'engagement.
  s = battle([flink, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Flink': [5, 5], 'B:E1': [6, 5], 'B:E2': [6, 4], 'B:E3': [6, 6] });
  s.map = { ...s.map, obstacles: [{ x: 5, y: 4 }, { x: 5, y: 6 }, { x: 4, y: 5 }] };
  s = act(s, 'A:Flink');
  assert.ok(moveOptions(s).has('8,5'));
  assert.ok(!moveOptions(s).has('6,5'), 'il se pose sur une case libre');
  const flown = applyAction(s, { type: 'MOVE', x: 8, y: 5 });
  assert.deepEqual([getHero(flown, 'A:Flink').x, getHero(flown, 'A:Flink').y], [8, 5]);
  getHero(s, 'A:Flink').engagedWith = ['B:E1'];
  assert.throws(() => applyAction(s, { type: 'MOVE', x: 8, y: 5 }));

  // Souffle de bannissement : -1D ATT, -1D DEF et recul d'1 case sur la ligne.
  s = battle([flink, plain('A2'), plain('A3')], [plain('E1', { DEF: 2 }), plain('E2'), plain('E3')], { 'A:Flink': [5, 5], 'B:E1': [6, 5] });
  s = act(s, 'A:Flink');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(flink, 'Souffle de bannissement'), cell: { x: 6, y: 5 } });
  const e1 = getHero(s, 'B:E1');
  assert.deepEqual([effStat(e1, 'ATT'), effStat(e1, 'DEF'), e1.x], [1, 1, 7]);

  // Tourbillon de colère : 2 × 2, -2 PV à tous (alliés compris), -1 PE par équipe touchée et non par héros.
  s = battle([flink, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Flink': [3, 5], 'A:A2': [6, 6], 'B:E1': [6, 5], 'B:E2': [7, 5] });
  s = act(s, 'A:Flink');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(flink, 'Tourbillon de colère'), cell: { x: 6, y: 5 } });
  assert.deepEqual(['B:E1', 'B:E2', 'A:A2'].map((id) => getHero(s, id).pv), [18, 18, 18]);
  assert.deepEqual([s.pe.A, s.pe.B], [TEAM_PE - 3 - 1, TEAM_PE - 1]);

  // Lame ensorcelée : 8D, Flink récupère les PV retirés.
  s = battle([flink, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Flink': [5, 5], 'B:E1': [6, 5] });
  getHero(s, 'A:Flink').pv = 4;
  s = act(s, 'A:Flink');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(flink, 'Lame ensorcelée'), targetId: 'B:E1' }, dice(4));
  assert.equal(getHero(s, 'B:E1').pv, 12);
  assert.equal(getHero(s, 'A:Flink').pv, 12);
  // C'est sa dernière attaque : plus d'attaque de base ni de compétence qui blesse ; le Souffle (sans dégâts) reste permis.
  assert.deepEqual(meleeTargets(s), []);
  assert.match(skillBlocker(s, getHero(s, 'A:Flink'), idx(flink, 'Tourbillon de colère')), /dernière attaque/);
  assert.doesNotMatch(skillBlocker(s, getHero(s, 'A:Flink'), idx(flink, 'Souffle de bannissement')) ?? '', /dernière attaque/);
});

test('renforts Dévian : Ulf (poings glacés, un-deux, uppercut, heure du gel) et Stig (rage des dieux, faux)', () => {
  const ulf = byName('Ulf'), stig = byName('Stig');
  const idx = (raw, nom) => skillIndex(raw, nom);

  // Poings glacés : immobilisation sur 3+ seulement (plus d'aveuglement), sans dégât. Un-deux : le coup de poing suivant a 6D.
  let s = battle([ulf, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Ulf': [5, 5], 'B:E1': [6, 5] });
  s = act(s, 'A:Ulf');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(ulf, 'Poings glacés'), targetId: 'B:E1' }, dice(2));
  assert.deepEqual(getHero(s, 'B:E1').conditions, [], 'sur 2 : raté');
  s = battle([ulf, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Ulf': [5, 5], 'B:E1': [6, 5] });
  s = act(s, 'A:Ulf');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(ulf, 'Poings glacés'), targetId: 'B:E1' }, dice(3));
  const e1 = getHero(s, 'B:E1');
  assert.deepEqual([e1.pv, effStat(e1, 'MOUV'), e1.conditions.map((c) => c.nom)], [20, 0, ['Immobilisation']]);
  assert.ok(getHero(s, 'A:Ulf').unDeux);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 6);
  assert.equal(getHero(s, 'A:Ulf').unDeux, false);
  // Sans compétence avant : 4D. Le bonus ne survit pas à l'activation.
  s = battle([ulf, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Ulf': [5, 5], 'B:E1': [6, 5] });
  s = act(s, 'A:Ulf');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 4);
  // Attaque magique à distance : 6D de SORT, portée 4.
  s = battle([ulf, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Ulf': [3, 5], 'B:E1': [7, 5] });
  s = act(s, 'A:Ulf');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E1' }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 6);
  // Uppercut givré : 6D, -2 MOUV, la cible blessée recule de 2 cases.
  s = battle([ulf, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Ulf': [5, 5], 'B:E1': [6, 5] });
  s = act(s, 'A:Ulf');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(ulf, 'Uppercut givré'), targetId: 'B:E1' }, dice(4));
  assert.deepEqual([getHero(s, 'B:E1').pv, getHero(s, 'B:E1').x, effStat(getHero(s, 'B:E1'), 'MOUV')], [14, 8, 2]);
  // L'heure du gel : 3 × 3, -3 PV et immobilisation.
  s = battle([ulf, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Ulf': [3, 5], 'B:E1': [6, 5], 'B:E2': [7, 6] });
  s = act(s, 'A:Ulf');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(ulf, 'L\'heure du gel'), cell: { x: 6, y: 5 } }, dice(6));
  assert.deepEqual([getHero(s, 'B:E1').pv, getHero(s, 'B:E2').pv, effStat(getHero(s, 'B:E2'), 'MOUV')], [17, 17, 0]);

  // Rage des dieux : 4D tant qu'il a perdu moins de 5 PV, 6D ensuite ; +2 DEG sur un critique, une fois par tour.
  s = battle([stig, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Stig': [5, 5], 'B:E1': [6, 5] });
  getHero(s, 'A:Stig').pv = 10;
  s = act(s, 'A:Stig');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(6));
  assert.equal(s.lastEvent.atkDice.length, 4);
  assert.equal(getHero(s, 'B:E1').pv, 16);
  s = battle([stig, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Stig': [5, 5], 'B:E1': [6, 5] });
  getHero(s, 'A:Stig').pv = 9;
  s = act(s, 'A:Stig');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(6));
  assert.equal(s.lastEvent.atkDice.length, 6);
  assert.equal(getHero(s, 'B:E1').pv, 20 - 6 - 2);
  assert.ok(getHero(s, 'A:Stig').passiveUsed.includes('rageDesDieux'));
  // Mort blanche, même tour : 8D sans armure, mais plus de +2 DEG ; la cible tombe, Stig récupère 3 PV.
  getHero(s, 'B:E1').arm = 3;
  s = applyAction(s, { type: 'USE_SKILL', index: idx(stig, 'Mort blanche'), targetId: 'B:E1' }, dice(6));
  assert.equal(s.lastEvent.atkDice.length, 8);
  assert.deepEqual([getHero(s, 'B:E1').pv, getHero(s, 'B:E1').arm], [4, 3]);

  // Fauchaison : chaque ennemi à son allonge (2) subit une attaque. Morsure du gel : -1 PV et -3 MOUV à 3 cases.
  s = battle([stig, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Stig': [5, 5], 'B:E1': [6, 5], 'B:E2': [5, 7], 'B:E3': [5, 2] });
  s = act(s, 'A:Stig');
  s = applyAction(s, { type: 'USE_SKILL', index: idx(stig, 'Fauchaison') }, dice(4));
  assert.deepEqual(['B:E1', 'B:E2', 'B:E3'].map((id) => getHero(s, id).pv), [16, 16, 20]);
  s = applyAction(s, { type: 'USE_SKILL', index: idx(stig, 'Morsure du gel'), targetId: 'B:E3' });
  assert.deepEqual([getHero(s, 'B:E3').pv, effStat(getHero(s, 'B:E3'), 'MOUV')], [19, 1]);
});

test('Blac : Point final met KO un ennemi à 4 PV ou moins, et seulement lui', () => {
  const blac = byName('Blac');
  const idx = skillIndex(blac, 'Point final');
  let s = battle([blac, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Blac': [5, 5], 'B:E1': [5, 8], 'B:E2': [7, 5], 'B:E3': [0, 11] });
  Object.assign(getHero(s, 'B:E1'), { pv: 4, arm: 3 });
  getHero(s, 'B:E2').pv = 5;
  getHero(s, 'A:Blac').unlocked = blac.competences.map((_, i) => i);
  s = act(s, 'A:Blac');
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Blac'), idx), ['B:E1']);
  s = applyAction(s, { type: 'USE_SKILL', index: idx, targetId: 'B:E1' });
  assert.equal(getHero(s, 'B:E1').alive, false);
  assert.equal(getHero(s, 'B:E2').pv, 5);
});

test('Wyrn : son double agrandit sa case (il frappe depuis l\'un ou l\'autre corps, à 6 dés)', () => {
  const wyrn = byName('Wyrn');
  let s = battle([wyrn, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Wyrn': [5, 5], 'B:E1': [7, 4], 'B:E2': [0, 11] });
  s = act(s, 'A:Wyrn');
  // Sans double, E1 (à 3 cases) est hors d'allonge.
  assert.deepEqual(meleeTargets(s).map((e) => e.id), []);
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(wyrn, 'Dédoublement'), cell: { x: 6, y: 4 } });
  s = applyAction(s, { type: 'CHOOSE_REAL', swap: false });
  // Le double, en (6,4), touche E1 en (7,4) : Wyrn frappe depuis lui, avec ses 6 dés, et reste à sa place.
  assert.deepEqual(meleeTargets(s).map((e) => e.id), ['B:E1']);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(4));
  assert.equal(s.lastEvent.atkDice.length, 6);
  assert.ok(getHero(s, 'B:E1').pv < 20);
  assert.deepEqual([getHero(s, 'A:Wyrn').x, getHero(s, 'A:Wyrn').y], [5, 5]);
  assert.ok(getHero(s, 'A:Wyrn').engagedWith.includes('B:E1'));
});

test('Wyrn dédoublé : les deux corps ramassent les orbes, aucun ne prend la bannière ni un portail', () => {
  const wyrn = byName('Wyrn');
  let s = battle([wyrn, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Wyrn': [5, 5], 'B:E1': [10, 10] });
  s.map = {
    ...s.map,
    portals: [{ id: 'P1', x: 5, y: 7, to: 'P2' }, { id: 'P2', x: 9, y: 1, to: 'P1' }],
    bases: [{ team: 'A', x: 0, y: 11 }, { team: 'B', x: 9, y: 4 }],
  };
  s.banners = { B: { team: 'B', x: 9, y: 4, state: 'base', carrier: null, heldBy: null } };
  s = act(s, 'A:Wyrn');
  // Seul : la bannière voisine et le portail voisin lui sont permis.
  const alone = structuredClone(s);
  Object.assign(getHero(alone, 'A:Wyrn'), { x: 8, y: 4 });
  assert.ok(pickupOptions(alone).some((p) => p.kind === 'banner'));
  Object.assign(getHero(alone, 'A:Wyrn'), { x: 5, y: 6 });
  assert.deepEqual(portalOptions(alone).map((p) => p.id), ['P1']);
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(wyrn, 'Dédoublement'), cell: { x: 6, y: 4 } });
  s = applyAction(s, { type: 'CHOOSE_REAL', swap: false });
  const d = s.heroes.find((h) => h.decoy);
  // Orbe près du double seulement : elle se ramasse quand même, l'animation part du double.
  s.groundOrbs = [{ x: 7, y: 4, n: 1 }];
  assert.deepEqual(pickupOptions(s), [{ kind: 'orbs', x: 7, y: 4, n: 1 }]);
  const picked = applyAction(s, { type: 'PICKUP', x: 7, y: 4 });
  assert.equal(picked.orbs.A, s.orbs.A + 1);
  assert.equal(picked.events.find((e) => e.type === 'orbPickup').heroId, d.id);
  // Bannière à côté du double, portail à côté du vrai : refusés tant que le double est en jeu.
  Object.assign(d, { x: 8, y: 4 });
  s.groundOrbs = [];
  assert.deepEqual(pickupOptions(s), []);
  assert.throws(() => applyAction(s, { type: 'PICKUP', x: 9, y: 4 }), RuleError);
  Object.assign(getHero(s, 'A:Wyrn'), { x: 5, y: 6 });
  assert.deepEqual(portalOptions(s), []);
  assert.throws(() => applyAction(s, { type: 'ENTER_PORTAL', x: 5, y: 7 }), /dédoublé/);
});

test('Posture guerrière (Krimah, rang I) : +5 armure et sorts ignorés sur 5+, jusqu\'à la fin du tour de jeu', () => {
  const krimah = byName('Krimah');
  const comp = krimah.competences.find((c) => c.nom === 'Posture guerrière');
  assert.deepEqual([comp.pe, comp.rang], ['2 PE', 1]);
  let s = battle([krimah, plain('A2'), plain('A3')], [byName('Sukel'), plain('E2'), plain('E3')], { 'A:Krimah': [5, 5], 'B:Sukel': [8, 5] });
  s = act(s, 'A:Krimah');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(krimah, 'Posture guerrière') });
  const k = () => getHero(s, 'A:Krimah');
  assert.deepEqual([k().arm, k().stats.ARM], [5, 5]);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  // L'attaque magique de Sukel : le jet de posture (6) l'ignore.
  s = applyAction(applyAction(s, { type: 'ACTIVATE', heroId: 'B:Sukel' }), { type: 'RANGED', targetId: 'A:Krimah' }, dice(6, 6, 6, 6, 6));
  assert.equal(s.lastEvent.type, 'chance');
  assert.equal(s.lastEvent.chances[0].passive, 'Posture guerrière');
  assert.deepEqual([k().pv, k().arm], [15, 5]);
  s = applyAction(s, { type: 'END_ACTIVATION' });
  for (let guard = 0; s.tdj === 1 && guard < 10; guard++) {
    const next = s.heroes.find((x) => x.alive && x.team === s.currentPlayer && !x.activated);
    s = applyAction(applyAction(s, { type: 'ACTIVATE', heroId: next.id }), { type: 'END_ACTIVATION' });
  }
  assert.equal(s.tdj, 2);
  assert.deepEqual([k().arm, k().stats.ARM, k().mods.some((m) => m.stat === 'VEIL')], [0, 0, false]);
});

test('Planté totémique (Kaliana, rang II) : un totem par tour, un par type, bonus à 2 cases, 1 PV', () => {
  const kaliana = byName('Kaliana');
  const comp = kaliana.competences.find((c) => c.nom === 'Planté totémique');
  assert.deepEqual([comp.pe, comp.rang], ['3 PE', 2]);
  const i = skillIndex(kaliana, 'Planté totémique');
  let s = battle([kaliana, plain('A2'), plain('A3')], [plain('E1', { ATT: 3 }), plain('E2'), plain('E3')],
    { 'A:Kaliana': [5, 5], 'A:A2': [8, 5], 'A:A3': [9, 5], 'B:E1': [6, 7] });
  s = act(s, 'A:Kaliana');
  s = applyAction(s, { type: 'USE_SKILL', index: i, variant: 0, cell: { x: 6, y: 5 } });
  const att = (id) => effStat(getHero(s, id), 'ATT') - getHero(s, id).stats.ATT;
  // Feu : +1 ATT aux alliés à 2 cases ou moins du totem (6, 5), pas au-delà, pas à l'ennemi.
  assert.deepEqual([att('A:Kaliana'), att('A:A2'), att('A:A3'), att('B:E1')], [1, 1, 0, 0]);
  assert.ok(s.map.obstacles.some((o) => o.kind === 'totem' && o.totem === 'feu' && o.x === 6 && o.y === 5));
  // Un seul totem par tour de jeu.
  assert.match(skillBlocker(s, getHero(s, 'A:Kaliana'), i) ?? '', /Un seul totem par tour/);
  // Tour de jeu suivant : un deuxième, pas du même type ; les deux restent.
  getHero(s, 'A:Kaliana').totemTdj = 0;
  getHero(s, 'A:Kaliana').skillsUsed = [];
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: i, variant: 0, cell: { x: 4, y: 5 } }), /déjà en jeu/);
  s = applyAction(s, { type: 'USE_SKILL', index: i, variant: 3, cell: { x: 4, y: 5 } });
  assert.equal(s.map.obstacles.filter((o) => o.totem).length, 2);
  assert.equal(effStat(getHero(s, 'A:Kaliana'), 'DEF') - getHero(s, 'A:Kaliana').stats.DEF, 1);
  // 1 PV : l'ennemi l'abat d'une attaque qui touche ; l'allié ne peut pas l'attaquer.
  assert.ok(!duneTargets(s).length, 'Kaliana n\'attaque pas ses totems');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:E1');
  Object.assign(getHero(s, 'B:E1'), { x: 6, y: 6 });
  assert.ok(duneTargets(s).some((d) => d.x === 6 && d.y === 5));
  s = applyAction(s, { type: 'ATTACK_DUNE', x: 6, y: 5 }, dice(6));
  assert.ok(!s.map.obstacles.some((o) => o.totem === 'feu'));
  assert.equal(att('A:A2'), 0, 'le bonus tombe avec le totem');
});

test('Totem de foudre : +1 dégât par critique', () => {
  const kaliana = byName('Kaliana');
  let s = battle([kaliana, plain('A2', { ATT: 2 }), plain('A3')], [plain('E1'), plain('E2'), plain('E3')],
    { 'A:Kaliana': [5, 5], 'A:A2': [6, 6], 'B:E1': [7, 6] });
  s = act(s, 'A:Kaliana');
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(kaliana, 'Planté totémique'), variant: 2, cell: { x: 5, y: 6 } });
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = applyAction(applyAction(s, { type: 'ACTIVATE', heroId: 'B:E2' }), { type: 'END_ACTIVATION' });
  s = act(s, 'A:A2');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E1' }, dice(6, 1));
  // 1 critique : 1 + 1 (foudre).
  assert.equal(getHero(s, 'B:E1').pv, 18);
});

test('Porte étendard : +1D ATT à Hönur et aux alliés proches ; +1 DMG/dé à Hönur seulement si un allié en profite', () => {
  const honur = byName('Hönur');
  const idx = skillIndex(honur, 'Porte étendard');
  const team = () => [honur, plain('A2'), plain('A3')], foes = () => [plain('E1'), plain('E2'), plain('E3')];
  const mod = (g, id, stat) => getHero(g, id).mods.filter((m) => m.stat === stat).reduce((n, m) => n + m.v, 0);

  // Un allié à 3 cases, l'autre trop loin : Hönur et A2 gagnent +1D ATT, Hönur +1 DMG par dé réussi.
  let s = battle(team(), foes(), { 'A:Hönur': [5, 5], 'A:A2': [8, 5], 'A:A3': [5, 10] });
  s = act(s, 'A:Hönur');
  s = applyAction(s, { type: 'USE_SKILL', index: idx });
  assert.deepEqual(['A:Hönur', 'A:A2', 'A:A3'].map((id) => mod(s, id, 'ATT')), [1, 1, 0]);
  assert.equal(mod(s, 'A:Hönur', 'DMG_EACH'), 1);

  // Aucun allié dans la zone : Hönur garde son +1D ATT, sans le bonus de dégâts.
  s = battle(team(), foes(), { 'A:Hönur': [5, 5], 'A:A2': [10, 5], 'A:A3': [5, 10] });
  s = act(s, 'A:Hönur');
  s = applyAction(s, { type: 'USE_SKILL', index: idx });
  assert.equal(mod(s, 'A:Hönur', 'ATT'), 1);
  assert.equal(mod(s, 'A:Hönur', 'DMG_EACH'), 0);
});

test('zone au sol (Danse de la lune) : toute case à portée se vise, sans ligne de vue, sauf un bloquant', () => {
  const sono = byName('Sono');
  const idx = skillIndex(sono, 'Danse de la lune');
  let s = battle([sono, plain('Allie'), plain('Allie2')], [plain('E1'), plain('E2'), plain('E3')], {
    'A:Sono': [5, 5], 'A:Allie': [0, 11], 'A:Allie2': [1, 11], 'B:E1': [11, 11], 'B:E2': [10, 11], 'B:E3': [9, 11],
  });
  // Un mur juste à droite du lanceur masque les cases derrière lui.
  s.map = { ...s.map, obstacles: [{ x: 6, y: 5, type: 'rock' }, { x: 6, y: 4, type: 'rock' }, { x: 6, y: 6, type: 'rock' }] };
  s = act(s, 'A:Sono');
  const h = getHero(s, 'A:Sono');
  const cells = skillTargets(s, h, idx).cells ?? skillTargets(s, h, idx);
  const has = (x, y) => cells.some((c) => c.x === x && c.y === y);
  assert.ok(has(7, 5), 'case derrière le mur, sans ligne de vue');
  assert.ok(has(5, 5), 'case du lanceur');
  assert.ok(!has(6, 5), 'case bloquante');
});

// ---------------------------------------------------------------------------
// Passifs de rôle (1D6, 4+)
// ---------------------------------------------------------------------------

const withRole = (role, nom, stats) => ({ ...plain(nom, stats), role });
const hasCond = (h, nom) => h.conditions.some((c) => c.nom === nom);

test('passifs de rôle : chaque rôle a le sien, archers et chasseurs partagent Regard perçant, Guerrière = Guerrier', () => {
  for (const raw of HEROS) assert.equal(innatePassives(raw).filter((p) => p.role).length, 1, raw.nom);
  assert.equal(innatePassives(byName('Koav'))[0].id, 'roleTireur');
  assert.equal(innatePassives(byName('Kujom'))[0].id, 'roleTireur');
  assert.equal(innatePassives(byName('Shinzu'))[0].id, 'roleGuerrier');
});

test('Regard perçant, Esprit libre, Accoutumance : l\'état visé est ignoré sur 4+', () => {
  const cases = [['Archer', 'Aveuglement'], ['Chasseur', 'Aveuglement'], ['Mage', 'Immobilisation'], ['Assassin', 'Poison']];
  for (const [role, cond] of cases) {
    for (const [face, resists] of [[4, true], [3, false]]) {
      const s = battle([withRole(role, 'X'), plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')]);
      const x = getHero(s, 'A:X');
      addCondition(s, x, cond, undefined, dice(face));
      assert.equal(hasCond(x, cond), !resists, `${role} / ${cond} / ${face}`);
    }
  }
  // Un autre état prend sans jet.
  const s = battle([withRole('Mage', 'X'), plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')]);
  addCondition(s, getHero(s, 'A:X'), 'Aveuglement', undefined, dice(6));
  assert.ok(hasCond(getHero(s, 'A:X'), 'Aveuglement'));
});

test('Veille : un soutien adjacent protège un allié d\'un état sur 4+, pas à distance', () => {
  for (const [pos, face, protectedOk] of [[[1, 0], 4, true], [[1, 1], 4, true], [[1, 0], 3, false], [[5, 5], 6, false]]) {
    const s = battle([plain('X'), withRole('Soutien', 'S'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:X': [0, 0], 'A:S': pos });
    addCondition(s, getHero(s, 'A:X'), 'Poison', undefined, dice(face));
    assert.equal(hasCond(getHero(s, 'A:X'), 'Poison'), !protectedOk, `${pos} / ${face}`);
  }
});

test('Encaisseur : le tank ignore le premier point de dégât d\'une attaque sur 4+', () => {
  for (const [face, pv] of [[4, 19], [3, 18]]) {
    const s = battle([withRole('Archer', 'X'), plain('A2'), plain('A3')], [withRole('Tank', 'T', { DEF: 0 }), plain('E2'), plain('E3')]);
    const r = strike(s, getHero(s, 'A:X'), getHero(s, 'B:T'), { kind: 'melee' }, dice(5, 5, face));
    assert.equal(getHero(s, 'B:T').pv, pv, `jet ${face}`);
    assert.equal(s.lastEvent.chances.at(-1).passive, 'roleTank');
    assert.equal(r.damage, pv === 19 ? 1 : 2);
  }
});

test('Brise-garde : le guerrier ignore 1 point d\'armure au corps à corps sur 4+, pas à distance', () => {
  for (const [kind, face, pv, arm] of [['melee', 4, 19, 1], ['melee', 3, 20, 0], ['ranged', 4, 20, 0]]) {
    const s = battle([plain('X'), plain('A2'), plain('A3')], [withRole('Archer', 'T', { DEF: 0, ARMURE: 2 }), plain('E2'), plain('E3')]);
    strike(s, getHero(s, 'A:X'), getHero(s, 'B:T'), { kind, dice: 2 }, dice(5, 5, face));
    const t = getHero(s, 'B:T');
    assert.deepEqual([t.pv, t.arm], [pv, arm], `${kind} / ${face}`);
  }
});

test('Tempête de sable (Séí) : carré de 5 × 5, -1 PV par dune du plateau à chaque ennemi dedans, toutes les dunes disparaissent', () => {
  const sei = byName('Séí');
  // E1 dans un coin du carré (diagonale à 2 cases), E2 juste en dehors.
  let s = battle([sei, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Séí': [5, 5], 'B:E1': [7, 7], 'B:E2': [8, 5] });
  s.heroes.forEach((h) => { h.unlocked = h.competences.map((_, i) => i); });
  s.map = { ...s.map, obstacles: [
    { x: 5, y: 7, low: true, kind: 'dune', dune: true, owner: 'A:Séí', team: 'A' },
    { x: 1, y: 1, low: true, kind: 'dune', dune: true, owner: 'A:Séí', team: 'A' },
    { x: 9, y: 9, low: true, kind: 'dune', dune: true, owner: 'A:Séí', team: 'A' },
  ] };
  const pv = (id) => getHero(s, id).pv;
  const [e1, e2] = [pv('B:E1'), pv('B:E2')];
  s = act(s, 'A:Séí');
  s = applyAction(s, { type: 'USE_SKILL', index: sei.competences.findIndex((c) => c.nom === 'Tempête de sable') }, dice(1));
  assert.equal(e1 - pv('B:E1'), 3, 'trois dunes sur le plateau : -3 PV');
  assert.ok(getHero(s, 'B:E1').conditions.some((c) => c.nom === 'Aveuglement'));
  assert.equal(pv('B:E2'), e2, 'hors de la tempête : rien');
  assert.deepEqual(s.map.obstacles.filter((o) => o.dune), [], 'toutes les dunes ont disparu');
});

test('sorts : les héros ne coupent pas la vue de l\'attaque magique ni des compétences, seulement du tir', () => {
  const philipp = byName('Philipp');
  const dart = skillIndex(philipp, 'Dard spectral');
  // Philipp, son allié juste devant lui, puis l'ennemi derrière, sur la même ligne.
  const s = act(battle([philipp, plain('Allie'), plain('Allie2')], [plain('E1'), plain('E2'), plain('E3')], {
    'A:Philipp': [5, 5], 'A:Allie': [6, 5], 'B:E1': [7, 5], 'A:Allie2': [0, 11], 'B:E2': [11, 0], 'B:E3': [11, 11],
  }), 'A:Philipp');
  assert.ok(rangedTargets(s).some((h) => h.id === 'B:E1'), 'l\'attaque magique passe par-dessus l\'allié');
  assert.ok(skillTargets(s, getHero(s, 'A:Philipp'), dart).includes('B:E1'), 'Dard spectral aussi');
  // Un décor sur la ligne coupe toujours la vue.
  const walled = { ...s, map: { ...s.map, obstacles: [...s.map.obstacles, { x: 6, y: 5 }] } };
  Object.assign(getHero(walled, 'A:Allie'), { x: 6, y: 7 });
  assert.ok(!rangedTargets(walled).some((h) => h.id === 'B:E1'), 'le décor coupe la vue');
});

test('Allonge (Thorak) : allonge de 3 cases jusqu\'à la fin du tour, au-delà du plafond habituel de 2', () => {
  const thorak = byName('Thorak');
  let s = battle([thorak, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Thorak': [5, 5], 'B:E': [8, 5] });
  s = act(s, 'A:Thorak');
  assert.equal(effStat(getHero(s, 'A:Thorak'), 'CAC'), 1);
  assert.deepEqual(meleeTargets(s).map((h) => h.id), []);
  s = applyAction(s, { type: 'USE_SKILL', index: skillIndex(thorak, 'Allonge') });
  assert.equal(effStat(getHero(s, 'A:Thorak'), 'CAC'), 3);
  assert.deepEqual(meleeTargets(s).map((h) => h.id), ['B:E'], 'ennemi à 3 cases à portée');
  // Aveuglé : il ne frappe plus qu'au contact, même avec l'Allonge.
  getHero(s, 'A:Thorak').conditions.push({ nom: 'Aveuglement', turns: 1 });
  assert.equal(effStat(getHero(s, 'A:Thorak'), 'CAC'), 1);
});

test('accoutumance : 3 fois la même entrave, et le héros y résiste jusqu\'à la fin de la partie (pas le poison)', () => {
  let s = battle([plain('X'), plain('Y'), plain('Z')], [plain('E'), plain('F'), plain('G')]);
  const e = () => getHero(s, 'B:E');
  for (let i = 1; i <= 3; i++) {
    e().conditions = [];
    addCondition(s, e(), 'Immobilisation', undefined, dice(1));
    assert.ok(e().conditions.some((c) => c.nom === 'Immobilisation'), `immobilisation n° ${i}`);
    assert.equal(e().condCount.Immobilisation, i);
  }
  e().conditions = [];
  addCondition(s, e(), 'Immobilisation', undefined, dice(1));
  assert.deepEqual(e().conditions, [], 'la 4e ne prend plus');
  assert.equal(e().condCount.Immobilisation, 3);
  // Chaque entrave se compte à part : l'aveuglement prend encore.
  addCondition(s, e(), 'Aveuglement', undefined, dice(1));
  assert.ok(e().conditions.some((c) => c.nom === 'Aveuglement'));
  // Épuisement aussi : après 3, plus de PE perdu.
  for (let i = 0; i < 3; i++) addCondition(s, e(), 'Epuisement', undefined, dice(1));
  const pe = s.pe.B;
  addCondition(s, e(), 'Epuisement', undefined, dice(1));
  assert.equal(s.pe.B, pe);
  // Poison : jamais d'accoutumance.
  for (let i = 0; i < 5; i++) { e().conditions = []; addCondition(s, e(), 'Poison', undefined, dice(1)); }
  assert.ok(e().conditions.some((c) => c.nom === 'Poison'));
  assert.equal(e().condCount.Poison, undefined);
});

test('malus jumeau : le même état, pas plus long, ne prend pas et ne compte pas pour l\'accoutumance', () => {
  const s = battle([plain('X'), plain('Y'), plain('Z')], [plain('E'), plain('F'), plain('G')]);
  const e = getHero(s, 'B:E');
  addCondition(s, e, 'Aveuglement', 1, dice(1));
  addCondition(s, e, 'Aveuglement', 1, dice(1));
  assert.equal(e.conditions.filter((c) => c.nom === 'Aveuglement').length, 1);
  assert.equal(e.condCount.Aveuglement, 1, 'le jumeau ne compte pas');
  // Plus long : il prolonge l'état (et compte).
  addCondition(s, e, 'Aveuglement', 2, dice(1));
  assert.equal(e.conditions.find((c) => c.nom === 'Aveuglement').turns, 2);
  assert.equal(e.condCount.Aveuglement, 2);
});

test('Âme de l\'ours (Malfuri) : passif de rang III, verrouillé au départ ; éveillé, +1D ATT et critique sur 5+', () => {
  const raw = HEROS.find((h) => h.nom === 'Malfuri'), i = raw.competences.findIndex((c) => c.nom === 'Âme de l\'ours');
  let s = battle([raw, plain('A2'), plain('A3')], [plain('E1'), plain('E2'), plain('E3')], { 'A:Malfuri': [5, 5] });
  const m = () => getHero(s, 'A:Malfuri');
  // Au départ d'une vraie partie, il est verrouillé (le banc d'essai, lui, éveille tout : on le referme).
  assert.ok(!initialUnlocked(raw.competences).includes(i));
  m().unlocked = m().unlocked.filter((x) => x !== i);
  assert.deepEqual([effStat(m(), 'ATT'), critFace(m())], [raw.stats.ATT, 6]);
  m().awaken = [3];
  s = applyAction(s, { type: 'AWAKEN', heroId: 'A:Malfuri', index: i });
  assert.deepEqual([m().unlocked.includes(i), effStat(m(), 'ATT'), critFace(m())], [true, raw.stats.ATT + 1, 5]);
});
