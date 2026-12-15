import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  createGame, applyAction, getHero, moveOptions, effStat, hasCondition, heroOptions, skillBlocker, skillExhaustedBy, attackPreview, RuleError,
  meleeTargets, skillTargets, rangedTargets,
} from './game.js';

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

test('Nécro : huit héros, le Voile nécrotique pour chacun sauf Ernest', () => {
  const necro = HEROS.filter((h) => h.faction === 'nécro').map((h) => h.nom);
  assert.deepEqual(necro.sort(), ['Alfred', 'Amanda', 'Ernest', 'Félix', 'Herni', 'Oktav', 'Philipp', 'Slam']);
  assert.ok(!battle([byName('Ernest'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')]).heroes[0].passives.includes('voileNecrotique'));
  const s = battle([byName('Alfred'), byName('Herni'), byName('Slam')], [plain('E'), plain('F'), plain('G')]);
  for (const id of ['A:Alfred', 'A:Herni', 'A:Slam']) assert.ok(getHero(s, id).passives.includes('voileNecrotique'), id);
  const r = battle([byName('Philipp'), byName('Oktav'), plain('X')], [plain('E'), plain('F'), plain('G')]);
  for (const id of ['A:Philipp', 'A:Oktav']) assert.ok(getHero(r, id).passives.includes('voileNecrotique'), id);
  assert.ok(getHero(s, 'A:Alfred').isCaptain);
  assert.deepEqual([getHero(s, 'A:Alfred').stats.PV, getHero(s, 'A:Alfred').stats.ARM], [10, 0]);
  assert.deepEqual([getHero(s, 'A:Herni').stats.PV, getHero(s, 'A:Herni').stats.ARM], [18, 5]);
  assert.deepEqual([getHero(s, 'A:Slam').stats.PV, getHero(s, 'A:Slam').stats.ARM], [12, 0]);
});

test('Voile nécrotique : un sort ennemi est ignoré sur 6+, subi sinon', () => {
  const run = (face) => {
    let s = battle([byName('Sukel'), plain('X'), plain('Y')], [byName('Slam'), plain('F'), plain('G')], { 'A:Sukel': [3, 5], 'B:Slam': [6, 5] });
    s = act(s, 'A:Sukel');
    s = applyAction(s, { type: 'USE_SKILL', index: skill('Sukel', 'Tempête de l\'ombre'), targetId: 'B:Slam' }, dice(face));
    return s;
  };
  const ignored = run(6);
  assert.equal(getHero(ignored, 'B:Slam').pv, 12, '6 : la magie est ignorée');
  assert.ok(!hasCondition(getHero(ignored, 'B:Slam'), 'Aveuglement'));
  assert.equal(ignored.lastEvent.chances[0].passive, 'voileNecrotique');
  const hit = run(5);
  assert.equal(getHero(hit, 'B:Slam').pv, 8, '5 : -3 PV, +1 de Gribouillage (un allié à portée)');
  assert.ok(hasCondition(getHero(hit, 'B:Slam'), 'Aveuglement'));
});

test('L\'attaque magique d\'Alfred coûte 2 PE', () => {
  let s = battle([byName('Alfred'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Alfred': [3, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Alfred');
  const before = s.pe.A;
  s = applyAction(s, { type: 'RANGED', targetId: 'B:E' }, dice(1));
  assert.equal(s.pe.A, before - 2);
  // Un autre mage paie toujours 1 PE.
  let m = battle([byName('Sukel'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Sukel': [3, 5], 'B:E': [6, 5] });
  m = act(m, 'A:Sukel');
  const pe = m.pe.A;
  m = applyAction(m, { type: 'RANGED', targetId: 'B:E' }, dice(1));
  assert.equal(m.pe.A, pe - 1);
});

test('Voile nécrotique : l\'attaque magique d\'un mage peut être ignorée, pas un tir ni un coup', () => {
  let s = battle([byName('Sukel'), plain('X'), plain('Y')], [byName('Herni'), plain('F'), plain('G')], { 'A:Sukel': [3, 5], 'B:Herni': [6, 5] });
  s = act(s, 'A:Sukel');
  s = applyAction(s, { type: 'RANGED', targetId: 'B:Herni' }, dice(6, 6, 6, 6, 6));
  assert.equal(getHero(s, 'B:Herni').pv, 18, 'attaque magique ignorée sur 6');
  assert.equal(s.lastEvent.type, 'chance');
  // Un guerrier au CàC : aucun jet de voile.
  let m = battle([plain('W', { ATT: 3 }), plain('X'), plain('Y')], [byName('Herni'), plain('F'), plain('G')], { 'A:W': [5, 5], 'B:Herni': [6, 5] });
  m = act(m, 'A:W');
  m = applyAction(m, { type: 'MELEE', targetId: 'B:Herni' }, dice(1));
  assert.ok(!(m.lastEvent.chances ?? []).length);
});

test('Pas spectral : Alfred se téléporte par-dessus les héros, même engagé, sans marcher', () => {
  const alfred = byName('Alfred');
  let s = battle([alfred, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], {
    'A:Alfred': [5, 5], 'B:E': [6, 5], 'B:F': [4, 5], 'A:X': [5, 4], 'A:Y': [5, 6],
  });
  getHero(s, 'A:Alfred').engagedWith = ['B:E'];
  getHero(s, 'B:E').engagedWith = ['A:Alfred'];
  s = act(s, 'A:Alfred');
  const opts = moveOptions(s);
  assert.ok(opts.has('8,5'), 'case à 3, derrière un ennemi');
  assert.ok(!opts.has('6,5'), 'pas sur un héros');
  assert.ok(!opts.has('9,7'), 'pas au-delà de MOUV (5)');
  s = applyAction(s, { type: 'MOVE', x: 8, y: 5 });
  const a = getHero(s, 'A:Alfred');
  assert.deepEqual([a.x, a.y], [8, 5]);
  assert.deepEqual(a.engagedWith, [], 'la téléportation rompt l\'engagement');
  assert.equal(s.events.find((e) => e.type === 'move').kind, 'teleport');
});

test('Pas spectral : Alfred ne court pas et ne se désengage pas', () => {
  const alfred = byName('Alfred');
  let s = battle([alfred, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Alfred': [5, 5], 'B:E': [6, 5] });
  getHero(s, 'A:Alfred').engagedWith = ['B:E'];
  getHero(s, 'B:E').engagedWith = ['A:Alfred'];
  s = act(s, 'A:Alfred');
  assert.equal(heroOptions(s).run, false);
  assert.equal(heroOptions(s).disengage, false);
  assert.throws(() => applyAction(s, { type: 'START_RUN' }), /se téléporte/);
  assert.throws(() => applyAction(s, { type: 'DISENGAGE' }), /se téléporte/);
});

test('Pluie nécrotique (4 PE) : 3 Sprits sur des cases libres et différentes du carré 5×5, explosions cumulées', () => {
  const alfred = byName('Alfred');
  let s = battle([alfred, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], {
    'A:Alfred': [4, 5], 'A:X': [2, 8], 'B:E': [6, 5], 'B:F': [11, 11], 'A:Y': [0, 0],
  });
  getHero(s, 'A:X').pv = 10;
  s = act(s, 'A:Alfred');
  const i = skill('Alfred', 'Pluie nécrotique');
  const cast = (sprits) => applyAction(s, { type: 'USE_SKILL', index: i, sprits });
  assert.throws(() => cast([{ x: 5, y: 4, kind: 'feu' }, { x: 5, y: 4, kind: 'feu' }, { x: 3, y: 7, kind: 'air' }]), /partager une case/);
  assert.throws(() => cast([{ x: 6, y: 5, kind: 'feu' }, { x: 5, y: 4, kind: 'feu' }, { x: 3, y: 7, kind: 'air' }]), /case libre/);
  assert.throws(() => cast([{ x: 7, y: 5, kind: 'feu' }, { x: 5, y: 4, kind: 'feu' }, { x: 3, y: 7, kind: 'air' }]), /à portée/, '3 cases : hors du 5×5');
  assert.throws(() => cast([{ x: 5, y: 4, kind: 'feu' }, { x: 3, y: 7, kind: 'air' }]), /Posez 3/);
  const pe = s.pe.A;
  s = cast([{ x: 5, y: 4, kind: 'feu' }, { x: 5, y: 6, kind: 'feu' }, { x: 3, y: 7, kind: 'air' }]);
  assert.equal(s.pe.A, pe - 4, 'coûte 4 PE');
  assert.equal(getHero(s, 'B:E').pv, 18, 'deux Sprits de feu : -1 PV chacun');
  assert.equal(getHero(s, 'A:X').pv, 11, 'un Sprit d\'air : +1 PV');
  assert.equal(getHero(s, 'B:F').pv, 20, 'hors zone');
  assert.equal(s.events.filter((e) => e.type === 'area').length, 3);
});

test('Sprit errant (2 PE) : un seul Sprit, juste autour d\'Alfred ; un Sprit de feu ne blesse pas les alliés', () => {
  let s = battle([byName('Alfred'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Alfred': [4, 5], 'A:X': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Alfred');
  const cast = (sp) => applyAction(s, { type: 'USE_SKILL', index: skill('Alfred', 'Sprit errant'), sprits: [sp] });
  assert.throws(() => cast({ x: 6, y: 4, kind: 'feu' }), /à portée/, '2 cases : hors du 3×3');
  s = cast({ x: 5, y: 4, kind: 'feu' });
  assert.equal(getHero(s, 'B:E').pv, 19);
  assert.equal(getHero(s, 'A:X').pv, 20);
});

test('Téléportation majeure : n\'importe où, -1 PV, immobilisé jusqu\'à la fin du tour suivant', () => {
  let s = battle([byName('Alfred'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Alfred': [0, 5] });
  s = act(s, 'A:Alfred');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Alfred', 'Téléportation majeure'), cell: { x: 11, y: 8 } });
  const a = getHero(s, 'A:Alfred');
  assert.deepEqual([a.x, a.y, a.pv], [11, 8, 9]);
  assert.equal(a.conditions.find((c) => c.nom === 'Immobilisation').turns, 2);
});

test('Croc de chaîne : bloquants ignorés, la cible est tirée au contact (diagonale comprise) et engagée ; Ventre spectral attire et ralentit', () => {
  const herni = byName('Herni');
  let s = battle([herni, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Herni': [3, 5], 'B:E': [7, 5] });
  s = act(s, 'A:Herni');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Herni', 'Croc de chaîne'), targetId: 'B:E' });
  const e = getHero(s, 'B:E');
  assert.deepEqual([e.x, e.y], [4, 5]);
  assert.ok(getHero(s, 'A:Herni').engagedWith.includes('B:E'));
  assert.ok(hasCondition(e, 'Saignement'), 'la chaîne fait saigner');

  // Les éléments bloquants sont ignorés : un décor et un héros entre Herni et sa cible n'arrêtent pas la chaîne.
  let b = battle([herni, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Herni': [3, 5], 'A:X': [4, 5], 'B:E': [7, 5] });
  b.map = { ...b.map, obstacles: [{ x: 5, y: 5 }, { x: 6, y: 5 }] };
  b = act(b, 'A:Herni');
  assert.ok(skillTargets(b, getHero(b, 'A:Herni'), skill('Herni', 'Croc de chaîne')).includes('B:E'));
  b = applyAction(b, { type: 'USE_SKILL', index: skill('Herni', 'Croc de chaîne'), targetId: 'B:E' });
  // La case de face est prise (allié X) : la cible arrive en diagonale, engagée, et ils peuvent se frapper.
  const pulled = getHero(b, 'B:E');
  assert.deepEqual([Math.abs(pulled.x - 3), Math.abs(pulled.y - 5)], [1, 1], 'en diagonale d\'Herni');
  assert.ok(pulled.engagedWith.includes('A:Herni') && getHero(b, 'A:Herni').engagedWith.includes('B:E'));
  assert.deepEqual(meleeTargets(b).map((x) => x.id), ['B:E'], 'frappe au contact, même en diagonale');
  b = applyAction(b, { type: 'MELEE', targetId: 'B:E' }, dice(6, 6, 6, 6, 6));
  assert.ok(getHero(b, 'B:E').pv < 20);

  // Cible en diagonale : elle arrive sur la case libre la plus proche d'elle, ici la diagonale.
  let d = battle([herni, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Herni': [3, 5], 'B:E': [6, 8] });
  d = act(d, 'A:Herni');
  d = applyAction(d, { type: 'USE_SKILL', index: skill('Herni', 'Croc de chaîne'), targetId: 'B:E' });
  assert.deepEqual([getHero(d, 'B:E').x, getHero(d, 'B:E').y], [4, 6]);
  assert.ok(getHero(d, 'B:E').engagedWith.includes('A:Herni'));

  let v = battle([herni, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Herni': [5, 5], 'B:E': [7, 5], 'B:F': [5, 3] });
  v = act(v, 'A:Herni');
  v = applyAction(v, { type: 'USE_SKILL', index: skill('Herni', 'Ventre spectral') });
  assert.deepEqual([getHero(v, 'B:E').x, getHero(v, 'B:E').y], [6, 5]);
  assert.deepEqual([getHero(v, 'B:F').x, getHero(v, 'B:F').y], [5, 4]);
  assert.equal(effStat(getHero(v, 'B:E'), 'MOUV'), 1, '4 MOUV - 3');
  assert.equal(getHero(v, 'B:E').stats.PV - getHero(v, 'B:E').pv, 1, '-1 PV');
  assert.equal(getHero(v, 'B:F').stats.PV - getHero(v, 'B:F').pv, 1, '-1 PV');
});

test('Grognement : après une attaque au CàC, Herni gagne +1D DEF jusqu\'à la fin du tour', () => {
  let s = battle([byName('Herni'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Herni': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Herni');
  assert.equal(effStat(getHero(s, 'A:Herni'), 'DEF'), 3);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  assert.equal(effStat(getHero(s, 'A:Herni'), 'DEF'), 4);
});

test('Hachoir : critique sur 5+ et +1 DMG par critique sur la prochaine attaque au CàC ; Festin d\'âmes : ignore l\'armure et soigne sur un critique', () => {
  const herni = byName('Herni');
  let s = battle([herni, plain('X'), plain('Y')], [plain('E', { ARMURE: 0 }), plain('F'), plain('G')], { 'A:Herni': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Herni');
  // Le Hachoir n'attaque plus : il prépare la prochaine attaque au CàC d'Herni.
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Herni', 'Hachoir') }, dice(6));
  assert.equal(getHero(s, 'B:E').pv, 20, 'aucune attaque au lancement');
  assert.equal(getHero(s, 'A:Herni').attacked, false);
  assert.deepEqual([getHero(s, 'A:Herni').nextAttack.critMin, getHero(s, 'A:Herni').nextAttack.critBonus], [5, 1]);
  assert.equal(attackPreview(s, 'B:E', 'melee').att, 5, '5 ATT, sans dé en plus');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(6, 5, 1, 1, 1));
  assert.equal(s.lastEvent.atkDice.length, 5, '5 ATT');
  assert.equal(getHero(s, 'B:E').pv, 16, 'le 5 et le 6 sont critiques : 2 + 2 DMG');
  // Le bonus est consommé par cette attaque, et le Hachoir ne donne pas d'attaque en plus.
  assert.equal(getHero(s, 'A:Herni').nextAttack, null);
  assert.throws(() => applyAction(s, { type: 'MELEE', targetId: 'B:E' }), RuleError);

  let f = battle([herni, plain('X'), plain('Y')], [plain('E', { ARMURE: 5, PV: 3 }), plain('F'), plain('G')], { 'A:Herni': [5, 5], 'B:E': [6, 5] });
  getHero(f, 'A:Herni').pv = 10;
  f = act(f, 'A:Herni');
  f = applyAction(f, { type: 'USE_SKILL', index: skill('Herni', 'Festin d\'âmes'), targetId: 'B:E' }, dice(5, 5, 5, 1, 1));
  assert.equal(getHero(f, 'B:E').alive, false, 'armure ignorée : 3 touches tuent');
  assert.equal(getHero(f, 'A:Herni').pv, 10, 'cible tombée, mais aucun critique : pas de soin');
  // Un critique (6), sans mettre la cible hors de combat : +4 PV, quel que soit le nombre de critiques.
  const heal = (...faces) => {
    let g = battle([herni, plain('X'), plain('Y')], [plain('E', { PV: 30 }), plain('F'), plain('G')], { 'A:Herni': [5, 5], 'B:E': [6, 5] });
    getHero(g, 'A:Herni').pv = 10;
    g = applyAction(act(g, 'A:Herni'), { type: 'USE_SKILL', index: skill('Herni', 'Festin d\'âmes'), targetId: 'B:E' }, dice(...faces));
    return [getHero(g, 'A:Herni').pv, getHero(g, 'B:E').alive];
  };
  assert.deepEqual(heal(6, 1, 1, 1, 1, 1, 1, 1, 1, 1), [14, true], '1 critique : +4 PV');
  assert.deepEqual(heal(6, 6, 6, 6, 6, 1, 1, 1, 1, 1), [14, true], '5 critiques : toujours +4 PV');
});

test('assauts de Slam : Ruée, Tourbillon rouillé ou Exécution, un seul par activation, l\'attaque au CàC reste possible', () => {
  const start = () => act(battle([byName('Slam'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], {
    'A:Slam': [5, 5], 'B:E': [6, 5], 'B:F': [5, 6],
  }), 'A:Slam');
  const [ruee, tourbillon, execution] = ['Ruée', 'Tourbillon rouillé', 'Exécution'].map((c) => skill('Slam', c));
  const slam = (s) => getHero(s, 'A:Slam');

  // Avant tout assaut, les trois sont disponibles.
  let s = start();
  for (const i of [ruee, tourbillon, execution]) { assert.equal(skillBlocker(s, slam(s), i), null); assert.equal(skillExhaustedBy(slam(s), i), null); }

  // Le Tourbillon lancé, les deux autres sont épuisées ; lui-même est « déjà utilisé ».
  s = applyAction(s, { type: 'USE_SKILL', index: tourbillon }, dice(1));
  assert.equal(skillExhaustedBy(slam(s), ruee), 'Tourbillon rouillé');
  assert.equal(skillExhaustedBy(slam(s), execution), 'Tourbillon rouillé');
  assert.equal(skillExhaustedBy(slam(s), tourbillon), null);
  assert.match(skillBlocker(s, slam(s), ruee), /^Épuisé/);
  assert.match(skillBlocker(s, slam(s), execution), /^Épuisé/);
  assert.match(skillBlocker(s, slam(s), tourbillon), /Déjà utilisée/);
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: execution, targetId: 'B:E' }), RuleError);
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: ruee, targetId: 'B:E' }), RuleError);
  // L'attaque au corps à corps normale reste possible, une fois.
  assert.equal(heroOptions(s).melee, true);
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(1));
  assert.equal(slam(s).attacked, true);

  // Même chose en commençant par la Ruée ou par l'Exécution.
  s = applyAction(start(), { type: 'USE_SKILL', index: ruee, targetId: 'B:E' }, dice(1));
  assert.match(skillBlocker(s, slam(s), tourbillon), /^Épuisé/);
  assert.match(skillBlocker(s, slam(s), execution), /^Épuisé/);
  s = applyAction(start(), { type: 'USE_SKILL', index: execution, targetId: 'B:E' }, dice(1));
  assert.match(skillBlocker(s, slam(s), ruee), /^Épuisé/);
  assert.match(skillBlocker(s, slam(s), tourbillon), /^Épuisé/);

  // À l'activation suivante de Slam, tout est de nouveau disponible.
  s = applyAction(s, { type: 'END_ACTIVATION' });
  Object.assign(slam(s), { activated: false });
  s.currentPlayer = 'A';
  s.pe.A = 10;
  s = act(s, 'A:Slam');
  for (const i of [ruee, tourbillon, execution]) assert.equal(skillBlocker(s, slam(s), i), null);
});

test('Fracas : un critique de Slam au CàC immobilise les ennemis sur 3×3 autour de la cible', () => {
  let s = battle([byName('Slam'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], {
    'A:Slam': [5, 5], 'B:E': [6, 5], 'B:F': [7, 6], 'B:G': [9, 9], 'A:X': [6, 4],
  });
  s = act(s, 'A:Slam');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:E' }, dice(6, 1, 1, 1, 1));
  assert.ok(hasCondition(getHero(s, 'B:E'), 'Immobilisation'));
  assert.ok(hasCondition(getHero(s, 'B:F'), 'Immobilisation'));
  assert.ok(!hasCondition(getHero(s, 'B:G'), 'Immobilisation'), 'hors zone');
  assert.ok(!hasCondition(getHero(s, 'A:X'), 'Immobilisation'), 'les alliés ne sont pas touchés');
});

test('Exécution : +3D ATT, un 5 compte comme critique', () => {
  let s = battle([byName('Slam'), plain('X'), plain('Y')], [plain('E', { DEF: 4 }), plain('F'), plain('G')], { 'A:Slam': [5, 5], 'B:E': [6, 5] });
  s = act(s, 'A:Slam');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Slam', 'Exécution'), targetId: 'B:E' }, dice(5, 5, 4, 1, 1, 1, 1, 6, 6, 6, 6));
  assert.equal(s.lastEvent.atkDice.length, 7);
  assert.deepEqual([s.lastEvent.hits, s.lastEvent.crits], [1, 2]);
  assert.equal(getHero(s, 'B:E').pv, 18, 'la touche est parée, les 2 critiques passent');
});

test('Fardeau maudit : un critique subi au CàC coûte 1 orbe à l\'équipe de Slam, une fois par tour', () => {
  let s = battle([plain('W', { ATT: 2 }), plain('V', { ATT: 2 }), plain('Y')], [byName('Slam'), plain('F'), plain('G')], {
    'A:W': [5, 5], 'A:V': [6, 6], 'B:Slam': [6, 5],
  });
  s.orbs.B = 3;
  s = act(s, 'A:W');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Slam' }, dice(6, 1, 1, 1, 1, 1));
  assert.equal(s.orbs.B, 2);
  assert.ok(s.events.some((e) => e.type === 'orbLoss' && e.heroId === 'B:Slam' && e.amount === 1), 'animation de l\'orbe perdue');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'B:F');
  s = applyAction(s, { type: 'END_ACTIVATION' });
  s = act(s, 'A:V');
  s = applyAction(s, { type: 'MELEE', targetId: 'B:Slam' }, dice(6, 1, 1, 1, 1, 1));
  assert.equal(s.orbs.B, 2, 'une seule fois par tour de jeu');
});

test('Fosse d\'Oktav : elle gêne la marche des ennemis, pas la vue (tir, attaque magique, compétences)', () => {
  let s = battle([byName('Philipp'), plain('X'), plain('Y')], [byName('Oktav'), plain('F'), plain('G')], { 'A:Philipp': [3, 5], 'B:F': [7, 5] });
  s.map = { ...s.map, obstacles: [{ x: 5, y: 5, low: true, kind: 'fosse', pit: true, owner: 'B:Oktav', team: 'B' }] };
  s = act(s, 'A:Philipp');
  assert.deepEqual(rangedTargets(s).map((t) => t.id), ['B:F'], 'attaque magique par-dessus la fosse');
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Philipp'), skill('Philipp', 'Dard spectral')), ['B:F'], 'Dard spectral par-dessus la fosse');
  assert.ok(!moveOptions(s).has('5,5'), 'on ne marche pas dans la fosse ennemie');
});

test('Sprit de feu : la dune (ou le totem) ennemie prise dans l\'explosion s\'effondre, pas celle de son camp', () => {
  let s = battle([byName('Alfred'), plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Alfred': [3, 5] });
  s.map = { ...s.map, obstacles: [
    { x: 5, y: 5, low: true, kind: 'dune', dune: true, team: 'B' },
    { x: 5, y: 4, low: true, kind: 'dune', dune: true, team: 'A' },
  ] };
  s = act(s, 'A:Alfred');
  s = applyAction(s, { type: 'USE_SKILL', index: skill('Alfred', 'Sprit errant'), sprits: [{ x: 4, y: 5, kind: 'feu' }] });
  assert.deepEqual(s.map.obstacles.map((o) => `${o.team}@${o.x},${o.y}`), ['A@5,4']);
});

test('Croc de chaîne aveuglé : 1D6, lancé sur 4+ ; sinon perdu pour l\'activation, sans PE dépensé', () => {
  const herni = byName('Herni');
  const setup = () => {
    let s = battle([herni, plain('X'), plain('Y')], [plain('E'), plain('F'), plain('G')], { 'A:Herni': [3, 5], 'B:E': [7, 5] });
    getHero(s, 'A:Herni').conditions.push({ nom: 'Aveuglement', turns: 1 });
    return act(s, 'A:Herni');
  };
  const croc = skill('Herni', 'Croc de chaîne');
  let s = setup();
  const pe = s.pe.A;
  s = applyAction(s, { type: 'USE_SKILL', index: croc, targetId: 'B:E' }, dice(3));
  assert.deepEqual([getHero(s, 'B:E').x, s.pe.A, s.lastEvent.type, s.lastEvent.success], [7, pe, 'blind', false]);
  assert.throws(() => applyAction(s, { type: 'USE_SKILL', index: croc, targetId: 'B:E' }), /Déjà utilisée/);
  s = setup();
  s = applyAction(s, { type: 'USE_SKILL', index: croc, targetId: 'B:E' }, dice(4));
  assert.deepEqual([getHero(s, 'B:E').x, s.pe.A < pe, s.lastEvent.type, s.lastEvent.success], [4, true, 'blind', true]);
});
