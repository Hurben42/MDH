import test from 'node:test';
import assert from 'node:assert/strict';
import herosData from '../data/HerosData.json' with { type: 'json' };
import { createGame, applyAction, getHero, skillBlocker, skillTargets, moveOptions, duneTargets, attackPreview, rangedTargets } from './game.js';
import { strike, crateBonus } from './combat.js';
import { key, hasLineOfSight } from './grid.js';
import { sightBlockers, isFree } from './core.js';

const byName = (n) => herosData.HerosData.find((h) => h.nom === n);
const INIT = { A: [6, 6], B: [1, 1], winner: 'A', rerolls: 0, ties: [] };
const idx = (nom) => byName('Zefyn').competences.findIndex((c) => c.nom === nom);
/** Dés imposés : chaque valeur (1 à 6) dans l'ordre, puis la dernière en boucle. */
const dice = (...faces) => { let i = 0; return () => (faces[Math.min(i++, faces.length - 1)] - 0.5) / 6; };

/**
 * Zefyn, Muryn et Brumin contre Brumin, Thorak et Faria, sur un plateau nu : tout le monde posé aux cases données,
 * tour de jeu 1, Zefyn actif, toutes ses compétences éveillées.
 */
function battle(pos, enemies = ['Brumin', 'Thorak', 'Faria']) {
  let s = createGame({ teamA: [byName('Zefyn'), byName('Muryn'), byName('Berim')], teamB: enemies.map(byName), initiative: INIT, firstPlayer: 'A' });
  s = structuredClone(s);
  s.map = { ...s.map, obstacles: [], portals: [], bases: [] };
  for (const h of s.heroes) { const [x, y] = pos[h.id]; Object.assign(h, { x, y, placed: true }); }
  Object.assign(s, { phase: 'BATTLE', currentPlayer: 'A', activeHeroId: 'A:Zefyn', pe: { A: 10, B: 10 }, tdj: 1 });
  const z = getHero(s, 'A:Zefyn');
  z.unlocked = z.competences.map((_, i) => i);
  return s;
}
const POS = { 'A:Zefyn': [5, 5], 'A:Muryn': [5, 7], 'A:Berim': [1, 1], 'B:Brumin': [7, 5], 'B:Thorak': [6, 5], 'B:Faria': [12, 12] };
const use = (s, nom, extra, rng = () => 0.5) => applyAction(s, { type: 'USE_SKILL', index: idx(nom), ...extra }, rng);

test('Zefyn : la fiche et les rangs', () => {
  const s = battle(POS);
  const z = getHero(s, 'A:Zefyn');
  assert.ok(z.passives.includes('nacelle'));
  assert.deepEqual([z.stats.PV, z.stats.ARM, z.stats.MOUV, z.stats.DIST], [14, 2, 4, 4]);
});

test('Nacelle : il survole les héros et les décors bas, sans s\'y poser ; pas les décors hauts ; avec la bannière il marche', () => {
  // Couloir d'une case de large (murs hauts au-dessus et au-dessous), barré par un ennemi puis par une dune.
  const s = battle({ ...POS, 'B:Thorak': [6, 5], 'B:Brumin': [12, 0] });
  const walls = [4, 5, 6, 7, 8, 9].flatMap((x) => [{ x, y: 4 }, { x, y: 6 }]);
  s.map = { ...s.map, obstacles: [...walls, { x: 7, y: 5, low: true, kind: 'dune', dune: true, team: 'B' }, { x: 4, y: 5 }] };
  const cells = moveOptions(s);
  assert.ok(!cells.has(key(6, 5)), 'pas sur le héros');
  assert.ok(!cells.has(key(7, 5)), 'pas sur la dune');
  assert.ok(cells.has(key(8, 5)) && cells.has(key(9, 5)), 'au-delà du héros et de la dune');
  assert.ok(!cells.has(key(3, 5)), 'un décor haut l\'arrête');
  assert.throws(() => applyAction(s, { type: 'MOVE', x: 6, y: 5 }), /hors de portée/);
  const moved = applyAction(s, { type: 'MOVE', x: 8, y: 5 });
  assert.deepEqual([getHero(moved, 'A:Zefyn').x, getHero(moved, 'A:Zefyn').y], [8, 5]);
  // Avec la bannière : le couloir est fermé.
  getHero(s, 'A:Zefyn').banner = 'B';
  assert.equal(moveOptions(s).size, 0);
});

test('Nacelle : engagé au corps à corps, il ne s\'envole pas', () => {
  const s = battle(POS);
  getHero(s, 'A:Zefyn').engagedWith = ['B:Thorak'];
  getHero(s, 'B:Thorak').engagedWith = ['A:Zefyn'];
  assert.equal(moveOptions(s).size, 0);
});

test('Échange : 2 PE avec un allié, 3 PE avec un ennemi ; les places sont inversées et les corps à corps rompus', () => {
  const s = battle(POS);
  getHero(s, 'B:Thorak').engagedWith = ['A:Muryn']; getHero(s, 'A:Muryn').engagedWith = ['B:Thorak'];
  const withFoe = use(s, 'Échange', { targetId: 'B:Thorak' });
  assert.equal(withFoe.pe.A, 7);
  assert.deepEqual([getHero(withFoe, 'A:Zefyn').x, getHero(withFoe, 'B:Thorak').x], [6, 5]);
  assert.deepEqual(getHero(withFoe, 'B:Thorak').engagedWith, []);
  assert.deepEqual(getHero(withFoe, 'A:Muryn').engagedWith, []);
  const withAlly = use(s, 'Échange', { targetId: 'A:Muryn' });
  assert.equal(withAlly.pe.A, 8);
  assert.deepEqual([getHero(withAlly, 'A:Zefyn').y, getHero(withAlly, 'A:Muryn').y], [7, 5]);
});

test('Échange : l\'ennemi échangé arrive engagé avec les alliés de Zefyn voisins de sa case, pas avec les autres', () => {
  // Muryn touche la case de Zefyn ; Berim est loin. Faria, à 3 cases, prend la place de Zefyn.
  const s = battle({ ...POS, 'A:Muryn': [5, 6], 'B:Faria': [5, 2], 'B:Thorak': [12, 12] });
  const out = use(s, 'Échange', { targetId: 'B:Faria' });
  const faria = getHero(out, 'B:Faria');
  assert.deepEqual([faria.x, faria.y], [5, 5]);
  assert.deepEqual(faria.engagedWith, ['A:Muryn']);
  assert.deepEqual(getHero(out, 'A:Muryn').engagedWith, ['B:Faria']);
  assert.deepEqual(getHero(out, 'A:Zefyn').engagedWith, []);
  // Un allié échangé n'engage personne.
  const ally = use(battle({ ...POS, 'A:Berim': [5, 3] }), 'Échange', { targetId: 'A:Berim' });
  assert.deepEqual(getHero(ally, 'A:Berim').engagedWith, []);
});
test('Échange : ni Brumin ennemi (Inébranlable), ni l\'allié qui porte la bannière, ni hors de portée ; un immobilisé, oui', () => {
  const s = battle(POS);
  getHero(s, 'B:Thorak').conditions.push({ nom: 'Immobilisation' });
  let ids = skillTargets(s, getHero(s, 'A:Zefyn'), idx('Échange'));
  assert.deepEqual([...ids].sort(), ['A:Muryn', 'B:Thorak']); // Brumin ennemi à 2 cases : refusé ; Berim et Faria : trop loin
  getHero(s, 'A:Muryn').banner = 'B';
  ids = skillTargets(s, getHero(s, 'A:Zefyn'), idx('Échange'));
  assert.deepEqual(ids, ['B:Thorak']);
  assert.throws(() => use(s, 'Échange', { targetId: 'A:Muryn' }), /invalide|portée/);
  // Avec 2 PE seulement, l'ennemi n'est plus une cible.
  getHero(s, 'A:Muryn').banner = null;
  s.pe.A = 2;
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Zefyn'), idx('Échange')), ['A:Muryn']);
  // Zefyn porteur de la bannière : pas d'échange.
  getHero(s, 'A:Zefyn').banner = 'B';
  assert.match(skillBlocker(s, getHero(s, 'A:Zefyn'), idx('Échange')) ?? '', /bannière/);
});

test('Échange : le Brumin de son camp, lui, peut être échangé', () => {
  let s = createGame({ teamA: [byName('Zefyn'), byName('Brumin'), byName('Berim')], teamB: [byName('Korso'), byName('Thorak'), byName('Faria')], initiative: INIT, firstPlayer: 'A' });
  s = structuredClone(s);
  s.map = { ...s.map, obstacles: [], portals: [], bases: [] };
  const pos = { 'A:Zefyn': [5, 5], 'A:Brumin': [5, 6], 'A:Berim': [1, 1], 'B:Korso': [12, 10], 'B:Thorak': [12, 11], 'B:Faria': [12, 12] };
  for (const h of s.heroes) { const [x, y] = pos[h.id]; Object.assign(h, { x, y, placed: true }); }
  Object.assign(s, { phase: 'BATTLE', currentPlayer: 'A', activeHeroId: 'A:Zefyn', pe: { A: 10, B: 10 }, tdj: 1 });
  assert.deepEqual(skillTargets(s, getHero(s, 'A:Zefyn'), idx('Échange')), ['A:Brumin']);
});

const crates = (s) => s.map.obstacles.filter((o) => o.crate);
/** Le tour de jeu suivant, Zefyn de nouveau prêt à agir. */
const nextTurn = (s) => { const n = structuredClone(s); n.tdj += 1; getHero(n, 'A:Zefyn').skillsUsed = []; return n; };

test('Caisse larguée : bloque le passage, pas la vue ; une par tour, une de chaque sorte ; elle reste tant qu\'on ne la brise pas', () => {
  const s = battle(POS);
  assert.throws(() => use(s, 'Caisse larguée', { cell: { x: 5, y: 3 } }), /option/);
  const one = use(s, 'Caisse larguée', { variant: 0, cell: { x: 5, y: 3 } });
  assert.equal(one.pe.A, 8);
  assert.ok(!isFree(one, 5, 3));
  assert.ok(!sightBlockers(one, { heroes: false }).has(key(5, 3)), 'elle ne coupe pas la vue');
  // On tire par-dessus : un ennemi juste derrière la caisse reste une cible, pour un camp comme pour l'autre.
  const shot = structuredClone(one);
  assert.ok(hasLineOfSight({ x: 5, y: 5 }, { x: 5, y: 2 }, sightBlockers(shot, { heroes: false })), 'la vue passe par-dessus la caisse');
  // Un tireur ennemi vise bien un héros posté juste derrière elle.
  Object.assign(shot, { currentPlayer: 'B', activeHeroId: 'B:Brumin' });
  Object.assign(getHero(shot, 'B:Brumin'), { x: 5, y: 1, skillsUsed: [] });
  Object.assign(getHero(shot, 'A:Zefyn'), { x: 5, y: 4 });
  assert.ok(rangedTargets(shot).some((t) => t.id === 'A:Zefyn'), 'on tire par-dessus la caisse');
  // Personne ne s'y pose ni ne la traverse à pied ; Zefyn la survole sans s'y arrêter.
  assert.ok(!moveOptions(one).has(key(5, 3)));
  // Pas sur un héros.
  assert.throws(() => use(s, 'Caisse larguée', { variant: 0, cell: { x: 6, y: 5 } }), /portée/);
  // Une seule caisse par tour de jeu.
  getHero(one, 'A:Zefyn').skillsUsed = [];
  assert.match(skillBlocker(one, getHero(one, 'A:Zefyn'), idx('Caisse larguée')), /par tour/);
  // Au tour suivant : pas deux fois la même sorte, mais une autre, oui. La première est toujours là.
  const later = nextTurn(one);
  assert.throws(() => use(later, 'Caisse larguée', { variant: 0, cell: { x: 4, y: 4 } }), /déjà en jeu/);
  const two = use(later, 'Caisse larguée', { variant: 1, cell: { x: 4, y: 4 } });
  assert.deepEqual(crates(two).map((o) => [o.crate, o.x, o.y]), [['melee', 5, 3], ['tir', 4, 4]]);
  // Les trois en jeu : la compétence se ferme.
  const three = use(nextTurn(two), 'Caisse larguée', { variant: 2, cell: { x: 4, y: 6 } });
  assert.match(skillBlocker(nextTurn(three), getHero(three, 'A:Zefyn'), idx('Caisse larguée')), /trois caisses/);
  // Le héros posté contre une caisse le retient (pastille de bonus) ; les sortes différentes se cumulent.
  const both = structuredClone(two);
  both.map.obstacles.push({ x: 6, y: 4, kind: 'caisse', crate: 'degats', low: true, dune: true, tdj: 0, owner: 'A:Zefyn', team: 'A' });
  Object.assign(getHero(both, 'A:Zefyn'), { x: 5, y: 4 });
  const seen = applyAction(both, { type: 'USE_SKILL', index: idx('Échange'), targetId: 'A:Muryn' });
  assert.deepEqual(getHero(seen, 'A:Muryn').crateAura, ['melee', 'tir', 'degats']);
  assert.equal(getHero(seen, 'A:Zefyn').crateAura, undefined);
  // Un ennemi au contact peut la briser ; un tireur à distance, non.
  const foe = structuredClone(two);
  Object.assign(foe, { currentPlayer: 'B', activeHeroId: 'B:Thorak' });
  Object.assign(getHero(foe, 'B:Thorak'), { x: 4, y: 3, skillsUsed: [] });
  assert.deepEqual(duneTargets(foe).filter((c) => c.x === 4 && c.y === 4), [{ x: 4, y: 4, kind: 'melee' }]);
  // Brisée, elle explose : -1 PV (armure ignorée) à tout héros sur les 8 cases autour, alliés comme ennemis.
  Object.assign(getHero(foe, 'A:Muryn'), { x: 5, y: 5 });
  Object.assign(getHero(foe, 'A:Berim'), { x: 6, y: 4 });
  const pvOf = (g, id) => getHero(g, id).pv;
  const [tp, mp, bp] = [pvOf(foe, 'B:Thorak'), pvOf(foe, 'A:Muryn'), pvOf(foe, 'A:Berim')];
  const broken = applyAction(foe, { type: 'ATTACK_DUNE', x: 4, y: 4 }, dice(6));
  assert.deepEqual(crates(broken).map((o) => o.crate), ['melee']);
  assert.equal(pvOf(broken, 'B:Thorak'), tp - 1, 'celui qui la brise, à côté');
  assert.equal(pvOf(broken, 'A:Muryn'), mp - 1, 'un allié de Zefyn en diagonale');
  assert.equal(pvOf(broken, 'A:Berim'), bp, 'à 2 cases : épargné');
  Object.assign(foe, { activeHeroId: 'B:Brumin' });
  Object.assign(getHero(foe, 'B:Brumin'), { x: 4, y: 0, skillsUsed: [] });
  assert.deepEqual(duneTargets(foe), []);
  // Son propre camp ne la brise pas.
  assert.deepEqual(duneTargets(two), []);
});
test('Caisses : le bonus va aux alliés à 2 cases ou moins de la caisse, diagonales comprises, pas aux ennemis', () => {
  const s = battle(POS);
  const z = getHero(s, 'A:Zefyn'), thorak = getHero(s, 'B:Thorak');
  const put = (crate, x, y) => s.map.obstacles.push({ x, y, kind: 'caisse', crate, low: true, dune: true, tdj: 0, owner: z.id, team: 'A' });
  put('melee', 5, 4);
  assert.equal(crateBonus(s, z, 'melee'), 1);
  assert.equal(crateBonus(s, z, 'tir'), 0);
  assert.equal(crateBonus(s, thorak, 'melee'), 0, 'en diagonale, mais ennemi');
  Object.assign(getHero(s, 'A:Berim'), { x: 6, y: 3 });
  assert.equal(crateBonus(s, getHero(s, 'A:Berim'), 'melee'), 1, 'en diagonale');
  Object.assign(getHero(s, 'A:Berim'), { x: 7, y: 6 });
  assert.equal(crateBonus(s, getHero(s, 'A:Berim'), 'melee'), 1, 'à 2 cases en diagonale');
  Object.assign(getHero(s, 'A:Muryn'), { x: 8, y: 4 });
  assert.equal(crateBonus(s, getHero(s, 'A:Muryn'), 'melee'), 0, 'à 3 cases : trop loin');
  Object.assign(getHero(s, 'A:Berim'), { x: 6, y: 3 });
  // +1 dé au corps à corps : l'aperçu de l'attaque le compte.
  const plain = battle(POS);
  assert.equal(attackPreview(s, 'B:Thorak', 'melee').att, attackPreview(plain, 'B:Thorak', 'melee').att + 1);
  // +1 dégât quand l'attaque passe : mêmes dés, un PV de moins pour la cible.
  const ammo = battle(POS);
  ammo.map.obstacles.push({ x: 5, y: 4, kind: 'caisse', crate: 'degats', low: true, dune: true, tdj: 0, owner: 'A:Zefyn', team: 'A' });
  const hit = (g) => { strike(g, getHero(g, 'A:Zefyn'), getHero(g, 'B:Faria'), { kind: 'melee', noDefense: true }, dice(6)); return getHero(g, 'B:Faria'); };
  const a = hit(plain), b = hit(ammo);
  assert.equal((a.pv + a.stats.ARM) - (b.pv + b.stats.ARM), 1);
});
test('Détonateur : gratuit et répétable, sur toute la carte, mais jamais sur la caisse du tour en cours', () => {
  const s = battle(POS);
  const one = use(s, 'Caisse larguée', { variant: 0, cell: { x: 5, y: 3 } });
  assert.match(skillBlocker(one, getHero(one, 'A:Zefyn'), idx('Détonateur')), /tour précédent/);
  const two = use(nextTurn(one), 'Caisse larguée', { variant: 1, cell: { x: 4, y: 4 } });
  // Seule la caisse du tour précédent peut sauter.
  assert.deepEqual(skillTargets(two, getHero(two, 'A:Zefyn'), idx('Détonateur')), [{ x: 5, y: 3 }]);
  assert.throws(() => use(two, 'Détonateur', { cell: { x: 4, y: 4 } }), /portée/);
  // Au tour d'après, les deux, l'une après l'autre, sans PE ; où que soit Zefyn.
  const later = nextTurn(two);
  Object.assign(getHero(later, 'A:Zefyn'), { x: 12, y: 0 });
  const pe = later.pe.A;
  // Sauter par le Détonateur ne blesse personne, même un héros collé à la caisse.
  Object.assign(getHero(later, 'B:Thorak'), { x: 5, y: 2 });
  const thorakPv = getHero(later, 'B:Thorak').pv;
  const blown = use(use(later, 'Détonateur', { cell: { x: 5, y: 3 } }), 'Détonateur', { cell: { x: 4, y: 4 } });
  assert.equal(getHero(blown, 'B:Thorak').pv, thorakPv);
  assert.equal(crates(blown).length, 0);
  assert.equal(blown.pe.A, pe);
  // La sorte redevient disponible.
  Object.assign(getHero(blown, 'A:Zefyn'), { x: 5, y: 5 });
  assert.equal(crates(use(blown, 'Caisse larguée', { variant: 0, cell: { x: 5, y: 3 } })).length, 1);
});
test('Caisse larguée : jamais sur une bannière au sol', () => {
  const s = battle(POS);
  s.banners = { B: { team: 'B', x: 5, y: 3, state: 'dropped', carrier: null, heldBy: null } };
  const cells = skillTargets(s, getHero(s, 'A:Zefyn'), idx('Caisse larguée'), 0);
  assert.ok(!cells.some((c) => c.x === 5 && c.y === 3));
  assert.ok(cells.some((c) => c.x === 5 && c.y === 2));
});

test('Siphon : les critiques d\'attaque deviennent des touches normales et leur XP va à Zefyn ; les critiques de défense aussi', () => {
  const s = battle(POS);
  const next = use(s, 'Siphon', { targetId: 'B:Thorak' });
  assert.equal(next.pe.A, 8);
  const z = getHero(next, 'A:Zefyn'), thorak = getHero(next, 'B:Thorak'), muryn = getHero(next, 'A:Berim'); // Berim : Muryn ferait relancer un dé réussi
  assert.equal(thorak.siphonBy, 'A:Zefyn');
  // Thorak attaque Berim : tous ses dés font 6, ceux de Berim font 1.
  const n = thorak.stats.ATT;
  const res = strike(next, thorak, muryn, { kind: 'melee' }, dice(...Array(n).fill(6), 1));
  assert.equal(res.crits, 0);
  assert.ok(res.hits >= n);
  assert.equal(thorak.xp, 0);
  assert.equal(z.xp, n);
  // Berim attaque Thorak : rien ne passe, la défense de Thorak fait des 6 ; l'XP du critique de défense va à Zefyn.
  const before = z.xp;
  strike(next, muryn, thorak, { kind: 'melee' }, dice(...Array(muryn.stats.ATT + 1).fill(1), 6));
  assert.equal(thorak.xp, 0);
  assert.ok(z.xp > before);
});

test('Siphon : il tient jusqu\'à la fin de la prochaine activation de la cible, et ne fait rien si Zefyn est hors de combat', () => {
  const s = battle(POS);
  let next = use(s, 'Siphon', { targetId: 'B:Thorak' });
  // Zefyn hors de combat : les critiques restent à Thorak.
  const dead = structuredClone(next);
  getHero(dead, 'A:Zefyn').alive = false;
  const t = getHero(dead, 'B:Thorak');
  const res = strike(dead, t, getHero(dead, 'A:Berim'), { kind: 'melee' }, dice(...Array(t.stats.ATT).fill(6), 1));
  assert.equal(res.crits, t.stats.ATT);
  assert.equal(t.xp, t.stats.ATT);
  // Fin de l'activation de Zefyn, puis activation complète de Thorak : le siphon est levé.
  next = applyAction(next, { type: 'END_ACTIVATION' });
  assert.equal(getHero(next, 'B:Thorak').siphonBy, 'A:Zefyn');
  next = applyAction(next, { type: 'ACTIVATE', heroId: 'B:Thorak' });
  next = applyAction(next, { type: 'END_ACTIVATION' });
  assert.equal(getHero(next, 'B:Thorak').siphonBy, undefined);
});

test('Bombardement : zone secrète de 3 × 3 ; la bombe attend et tombe quand Zefyn le décide, à partir du tour suivant, alliés compris', () => {
  const s = battle({ ...POS, 'B:Thorak': [8, 8], 'A:Muryn': [9, 9], 'B:Brumin': [12, 0] });
  let next = use(s, 'Bombardement', { cell: { x: 8, y: 8 } });
  assert.equal(next.pe.A, 6);
  assert.equal(next.bombs.length, 1);
  assert.equal(next.bombs[0].cells.length, 9);
  assert.deepEqual(next.bombs[0].cells.map((c) => `${c.x},${c.y}`).sort(), ['7,7', '7,8', '7,9', '8,7', '8,8', '8,9', '9,7', '9,8', '9,9']);
  assert.equal(next.events.find((e) => e.type === 'area').secret, 'A', 'la zone ne se montre qu\'à son camp');
  // Rien ne tombe tout de suite, et pas le tour de jeu du marquage.
  assert.equal(getHero(next, 'B:Thorak').pv, getHero(s, 'B:Thorak').pv);
  assert.throws(() => applyAction(next, { type: 'DROP_BOMB' }), /prochain tour/);
  assert.match(skillBlocker(next, getHero(next, 'A:Zefyn'), idx('Bombardement')), /en attente/);
  // Deux tours de jeu plus tard, à une nouvelle activation : rien n'est tombé tout seul.
  next.tdj += 2;
  Object.assign(getHero(next, 'A:Zefyn'), { activated: false });
  next.activeHeroId = null;
  next = applyAction(next, { type: 'ACTIVATE', heroId: 'A:Zefyn' });
  assert.equal(next.bombs.length, 1);
  // Pas de seconde zone tant que la première attend.
  assert.throws(() => use(next, 'Bombardement', { cell: { x: 4, y: 4 } }), /attend déjà/);
  // Il la largue, gratuitement : -3 (armure d'abord) et brûlure, pour l'ennemi comme pour l'allié resté dedans.
  const total = (h) => h.pv + h.arm;
  const [tb, mb, pe] = [total(getHero(next, 'B:Thorak')), total(getHero(next, 'A:Muryn')), next.pe.A];
  next = applyAction(next, { type: 'DROP_BOMB' });
  assert.equal(next.bombs.length, 0);
  assert.equal(next.pe.A, pe);
  assert.equal(total(getHero(next, 'B:Thorak')), tb - 3);
  assert.equal(total(getHero(next, 'A:Muryn')), mb - 3);
  assert.ok(getHero(next, 'B:Thorak').conditions.some((c) => c.nom === 'Brûlure'));
  assert.ok(getHero(next, 'A:Muryn').conditions.some((c) => c.nom === 'Brûlure'));
  // Pas de nouvelle zone pendant l'activation du largage.
  assert.match(skillBlocker(next, getHero(next, 'A:Zefyn'), idx('Bombardement')), /Déjà utilisée/);
  assert.throws(() => applyAction(next, { type: 'DROP_BOMB' }), /Aucune bombe/);
});

test('Bombardement : la bombe ne tombe pas si Zefyn est mis hors de combat', () => {
  const s = battle({ ...POS, 'B:Thorak': [8, 8] });
  let next = use(s, 'Bombardement', { cell: { x: 8, y: 8 } });
  next = applyAction(next, { type: 'END_ACTIVATION' });
  getHero(next, 'A:Zefyn').alive = false;
  next = applyAction(next, { type: 'ACTIVATE', heroId: 'B:Thorak' });
  assert.equal(next.bombs.length, 0);
});
