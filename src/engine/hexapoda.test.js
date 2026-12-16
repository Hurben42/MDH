import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addCondition, addMod } from './core.js';
import { createGame, applyAction, getHero, effStat, hasCondition, heroOptions, skillTargets, skillBlocker, RuleError } from './game.js';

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

/** Partie en combat, A actif, toutes les compétences éveillées ; `pos` : { id: [x, y] }. */
function battle(a, b, pos = {}) {
  let s = createGame({ teamA: a, teamB: b, map });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, dice(6, 6, 1, 1));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true }, dice(1)); // Insecti-cycle : départ sur la Couvée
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

test('Hexapoda : huit héros, le passif d\'armée Essaim pour chacun', () => {
  const hexa = HEROS.filter((h) => h.faction === 'hexapoda').map((h) => h.nom);
  assert.deepEqual(hexa.sort(), ['Akito', 'Hotaru', 'Jindo', 'Kumado', 'Mitsuki', 'Shinzu', 'Sono', 'Wagu']);
  assert.ok(battle([byName('Kumado'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')]).heroes[0].passives.includes('essaim'));
  assert.ok(battle([byName('Hotaru'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')]).heroes[0].passives.includes('essaim'));
  const s = battle([byName('Akito'), byName('Shinzu'), byName('Jindo')], [plain('E'), plain('F'), plain('G')]);
  for (const id of ['A:Akito', 'A:Shinzu', 'A:Jindo']) assert.ok(getHero(s, id).passives.includes('essaim'), id);
  assert.deepEqual([getHero(s, 'A:Akito').stats.PV, getHero(s, 'A:Akito').stats.ARM], [15, 10]);
});

test('Essaim : +1D ATT au corps à corps quand un autre Hexapoda touche aussi la cible', () => {
  const run = (shinzuAt) => {
    let s = battle([byName('Jindo'), byName('Shinzu'), plain('X')], [plain('E'), plain('F'), plain('G')],
      { 'A:Jindo': [5, 5], 'A:Shinzu': shinzuAt, 'B:E': [6, 5] });
    s = act(s, 'A:Jindo');
    s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(2));
    return s.lastEvent.atkDice.length;
  };
  assert.equal(run([2, 2]), 6);
  assert.equal(run([7, 6]), 7);
});

test('Rempart : jusqu\'à la fin du tour, chaque attaque contre l\'allié frappe Akito sur 3+', () => {
  let s = battle([byName('Akito'), plain('X'), plain('Y')], [plain('E', { ATT: 3 }), plain('F', { ATT: 3 }), plain('G')],
    { 'A:Akito': [1, 9], 'A:X': [5, 5], 'B:E': [6, 5], 'B:F': [4, 5] });
  s = act(s, 'A:Akito');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Akito', 'Rempart'), targetId: 'A:X' });
  assert.equal(getHero(s, 'A:X').rempartBy, 'A:Akito');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  // Première attaque : Rempart sur 3, réussi : Akito prend le coup.
  s = act(s, 'B:E');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:X' }, dice(3, 6, 6, 6));
  assert.equal(s.lastEvent.targetId, 'A:Akito');
  assert.equal(s.lastEvent.chances[0].passive, 'Rempart');
  assert.equal(getHero(s, 'A:X').pv, 20);
  assert.ok(getHero(s, 'A:Akito').arm < 10);
  assert.equal(getHero(s, 'A:X').rempartBy, 'A:Akito');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  // Deuxième attaque, même tour : Rempart sur 2, raté : l'allié est touché.
  s = act(s, 'A:Y');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:F');
  s = applyAction(s, { type: 'MELEE', targetId: 'A:X' }, dice(2, 6, 6, 6, 1, 1, 1));
  assert.equal(s.lastEvent.targetId, 'A:X');
  assert.equal(s.lastEvent.chances[0].success, false);
  assert.ok(getHero(s, 'A:X').pv < 20 || getHero(s, 'A:X').arm < getHero(s, 'A:X').stats.ARM);
});

test('Rempart prend fin avec le tour de jeu', () => {
  let s = battle([byName('Akito'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')],
    { 'A:Akito': [1, 9], 'A:X': [5, 5] });
  s = act(s, 'A:Akito');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Akito', 'Rempart'), targetId: 'A:X' });
  const tdj = s.tdj;
  for (let i = 0; i < 12 && s.tdj === tdj; i++) {
    const h = s.heroes.find((x) => x.alive && !x.activated && x.team === s.currentPlayer);
    // L'Insecti-cycle ouvre la fenêtre de fin de tour (changement de cycle encore possible).
    if (s.phase === 'CLEANUP') s = applyAction(s, { type: 'END_TDJ' });
    else if (s.activeHeroId) s = applyAction(s, { type: 'END_ACTIVATION' });
    else if (h) { s = act(s, h.id); s = applyAction(s, { type: 'END_ACTIVATION' }); }
    else break;
  }
  assert.equal(s.tdj, tdj + 1);
  assert.equal(getHero(s, 'A:X').rempartBy, undefined);
});

test('après une course : Rempart reste possible, pas les compétences qui blessent, attaquent ou préparent une attaque', () => {
  let s = battle([byName('Akito'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')],
    { 'A:Akito': [5, 6], 'A:X': [5, 5], 'B:E': [6, 6] });
  s = act(s, 'A:Akito');
  s = applyAction(s, { type: 'START_RUN' }, dice(3));
  const akito = getHero(s, 'A:Akito');
  assert.equal(akito.ran, true);
  assert.equal(skillBlocker(s, akito, skill('Akito', 'Rempart')), null);
  assert.match(skillBlocker(s, akito, skill('Akito', 'Yorikiri')), /course/);
  assert.match(skillBlocker(s, akito, skill('Akito', 'Étau')), /course/);
  assert.ok(heroOptions(s).peLeft > 0);
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Akito', 'Rempart'), targetId: 'A:X' });
  assert.equal(getHero(s, 'A:X').rempartBy, 'A:Akito');
});

test('Rempart déclenché : Akito gagne 1 XP et reprend 1 armure, sans dépasser son maximum', () => {
  const setup = (arm) => {
    let s = battle([byName('Akito'), plain('X'), plain('Y')], [plain('E', { ATT: 1 }), plain('F'), plain('G')],
      { 'A:Akito': [1, 9], 'A:X': [5, 5], 'B:E': [6, 5] });
    getHero(s, 'A:Akito').arm = arm;
    s = act(s, 'A:Akito');
    s = applyAction(s, { type: 'USE_SKILL', index: skill('Akito', 'Rempart'), targetId: 'A:X' });
    s = applyAction(s, { type: 'END_ACTIVATION' });
    const xp = getHero(s, 'A:Akito').xp;
    s = act(s, 'B:E');
    // Rempart réussi (4), puis attaque ratée (1 dé, un 1) : seul l'effet du Rempart compte.
    s = applyAction(s, { type: 'MELEE', targetId: 'A:X' }, dice(4, 1));
    const a = getHero(s, 'A:Akito');
    return [a.xp - xp, a.arm];
  };
  assert.deepEqual(setup(7), [1, 8]);
  assert.deepEqual(setup(10), [1, 10]);
});

test('Pattes collantes : l\'ennemi qui s\'éloigne de Shinzu, son joueur choisit qu\'elle le suive', () => {
  let s = battle([plain('X'), plain('Y'), plain('Z')], [byName('Shinzu'), plain('F'), plain('G')],
    { 'A:X': [5, 5], 'B:Shinzu': [6, 5] });
  s = act(s, 'A:X');
  s = applyAction(s, { type: 'MOVE', x: 2, y: 5 });
  assert.deepEqual(s.sticky, { heroId: 'B:Shinzu', targetId: 'A:X' });
  assert.throws(() => applyAction(s, { type: 'END_ACTIVATION' }), RuleError);
  s = applyAction(s, { type: 'STICKY_FOLLOW', follow: true });
  const g = getHero(s, 'B:Shinzu');
  assert.ok(Math.max(Math.abs(g.x - 2), Math.abs(g.y - 5)) <= 1);
  assert.equal(s.sticky, null);
  assert.ok(g.passiveUsed.includes('pattesCollantes'));
});

test('Pattes collantes : refuser laisse Shinzu en place, et la passive reste disponible', () => {
  let s = battle([plain('X'), plain('Y'), plain('Z')], [byName('Shinzu'), plain('F'), plain('G')],
    { 'A:X': [5, 5], 'B:Shinzu': [6, 5] });
  s = act(s, 'A:X');
  s = applyAction(s, { type: 'MOVE', x: 2, y: 5 });
  s = applyAction(s, { type: 'STICKY_FOLLOW', follow: false });
  const g = getHero(s, 'B:Shinzu');
  assert.deepEqual([g.x, g.y], [6, 5]);
  assert.ok(!g.passiveUsed.includes('pattesCollantes'));
});

test('Plein cœur : KO d\'un ennemi au contact à 4 PV ou moins, pas au-delà', () => {
  let s = battle([byName('Jindo'), plain('X'), plain('Y')], [plain('E', { ARMURE: 5 }), plain('F'), plain('G')],
    { 'A:Jindo': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Jindo');
  const i = skill('Jindo', 'Plein cœur');
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Jindo'), i), []);
  getHero(s, 'B:E').pv = 4;
  s = applyAction(s, { type: 'USE_SKILL', index: i, targetId: 'B:E' });
  assert.equal(getHero(s, 'B:E').alive, false);
});

test('Pas feutré : après son attaque, Jindo engagée repart de 2 cases sans PE', () => {
  let s = battle([byName('Jindo'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')],
    { 'A:Jindo': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Jindo');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  const pe = s.pe.A;
  assert.ok(heroOptions(s).walk);
  s = applyAction(s, { type: 'MOVE', x: 3, y: 5 });
  assert.deepEqual([getHero(s, 'A:Jindo').x, getHero(s, 'A:Jindo').y], [3, 5]);
  assert.equal(s.pe.A, pe);
  assert.equal(getHero(s, 'A:Jindo').engagedWith.length, 0);
});

test('En boule : les malus de MOUV ne touchent pas Wagu', () => {
  const s = battle([byName('Wagu'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')]);
  const w = getHero(s, 'A:Wagu');
  w.mods.push({ stat: 'MOUV', v: -3, until: 'tdj' }, { stat: 'MOUV', v: 2, until: 'tdj' });
  assert.equal(effStat(w, 'MOUV'), 9);
});

test('Précision chirurgicale : -1D DEF jusqu\'à la fin de la partie, une seule fois par héros', () => {
  let s = battle([byName('Wagu'), plain('X'), plain('Y')], [plain('E', { DEF: 3 }), plain('F'), plain('G')],
    { 'A:Wagu': [5, 5], 'B:E': [7, 5] });
  s = act(s, 'A:Wagu');
  const i = skill('Wagu', 'Précision chirurgicale');
  s = applyAction(s, { type: 'USE_SKILL', index: i, targetId: 'B:E' }, dice(3));
  assert.equal(effStat(getHero(s, 'B:E'), 'DEF'), 2);
  assert.ok(!skillTargets(s, getHero(s, 'A:Wagu'), i).includes('B:E'));
});

test('Nodachi : une attaque contre chaque ennemi de la ligne de 3 cases', () => {
  let s = battle([byName('Wagu'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')],
    { 'A:Wagu': [3, 5], 'B:E': [4, 5], 'B:F': [5, 5], 'B:G': [6, 5] });
  s = act(s, 'A:Wagu');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Wagu', 'Nodachi'), cell: { x: 4, y: 5 } }, dice(6));
  for (const id of ['B:E', 'B:F', 'B:G']) assert.ok(getHero(s, id).pv < 20, id);
});

test('Sasumata : +1D ATT et immobilisation si la cible est blessée', () => {
  let s = battle([byName('Shinzu'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')],
    { 'A:Shinzu': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Shinzu');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Shinzu', 'Sasumata'), targetId: 'B:E' }, dice(6));
  assert.equal(s.lastEvent.atkDice.length, 6);
  assert.ok(hasCondition(getHero(s, 'B:E'), 'Immobilisation'));
});

test('Cocon de soie : aucun état ne prend sur Sono, les malus de caractéristiques si', () => {
  const s = battle([byName('Sono'), plain('Y'), plain('Z')], [plain('E'), plain('F'), plain('G')]);
  const sono = getHero(s, 'A:Sono');
  assert.ok(sono.passives.includes('coconDeSoie'));
  for (const nom of ['Saignement', 'Poison', 'Immobilisation', 'Aveuglement', 'Epuisement']) addCondition(s, sono, nom);
  assert.deepEqual(sono.conditions, []);
  addMod(s, sono, { stat: 'MOUV', v: -2 });
  assert.equal(effStat(sono, 'MOUV'), 2);
});

test('Pluie d\'écailles (Sono, rang I) : zone 2×2 à distance, -1 PV aux alliés comme aux ennemis, pas à Sono', () => {
  const comp = byName('Sono').competences.find((c) => c.nom === 'Pluie d\'écailles');
  assert.deepEqual([comp.pe, comp.rang], ['2 PE', 1]);
  let s = battle([byName('Sono'), plain('Y'), plain('Z')], [plain('E'), plain('F'), plain('G')],
    { 'A:Sono': [3, 3], 'A:Y': [5, 5], 'B:E': [6, 6], 'B:F': [8, 8] });
  s = act(s, 'A:Sono');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Sono', 'Pluie d\'écailles'), cell: { x: 5, y: 5 } }, dice(6));
  const pv = (id) => getHero(s, id).pv;
  assert.deepEqual([pv('A:Y'), pv('B:E'), pv('B:F'), pv('A:Sono')], [19, 19, 20, 10]);
});

test('Coup d\'aiguillon (Shinzu, rang I) : -2 PV et DIST divisée par 2 (arrondi au supérieur) à un ennemi au contact', () => {
  const comp = byName('Shinzu').competences.find((c) => c.nom === 'Coup d\'aiguillon');
  assert.deepEqual([comp.pe, comp.rang], ['2 PE', 1]);
  let s = battle([byName('Shinzu'), plain('Y'), plain('Z')], [plain('E', { DIST: 7 }), plain('F'), plain('G')],
    { 'A:Shinzu': [4, 4], 'B:E': [5, 4] });
  s = act(s, 'A:Shinzu');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Shinzu', 'Coup d\'aiguillon'), targetId: 'B:E' }, dice(6));
  const e = getHero(s, 'B:E');
  assert.deepEqual([e.pv, effStat(e, 'DIST')], [18, 4]);
});

test('Cornes du bœuf (Wagu, rang II, 1 PE) : ses attaques sont critiques sur 4+ durant ce tour', () => {
  const comp = byName('Wagu').competences.find((c) => c.nom === 'Cornes du bœuf');
  assert.deepEqual([comp.pe, comp.rang], ['1 PE', 2]);
  let s = battle([byName('Wagu'), plain('Y'), plain('Z')], [plain('E', { DEF: 0 }), plain('F'), plain('G')],
    { 'A:Wagu': [4, 4], 'B:E': [5, 4] });
  s = act(s, 'A:Wagu');
  const pe = s.pe.A;
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Wagu', 'Cornes du bœuf') });
  assert.equal(s.pe.A, pe - 1);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(4, 4, 4, 4));
  const atk = s.lastEvent;
  assert.deepEqual([atk.critMin, atk.crits], [4, 4]);
});

test('Pattes collantes contre l\'IA : la question revient au camp de Shinzu, pas au camp dont c\'est le tour', async () => {
  const { aiStep } = await import('../ai/duel.js');
  const s = { phase: 'BATTLE', currentPlayer: 'A', sticky: { heroId: 'B:Shinzu', targetId: 'A:X' }, heroes: [{ id: 'B:Shinzu', team: 'B' }, { id: 'A:X', team: 'A' }] };
  // Shinzu à l'IA (camp B), pendant le tour du joueur : l'IA répond.
  assert.deepEqual(aiStep(s, 'B'), [{ type: 'STICKY_FOLLOW', follow: true }]);
  // Shinzu au joueur, pendant le tour de l'IA (camp A) : l'IA attend sa réponse.
  assert.equal(aiStep({ ...s, currentPlayer: 'A' }, 'A'), null);
});
