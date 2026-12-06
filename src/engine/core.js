/**
 * Noyau partagé du moteur : constantes, accès à l'état, stats effectives,
 * dégâts, conditions, déplacements forcés. Toutes les fonctions « mutantes »
 * travaillent sur la copie de travail créée par applyAction.
 */
import { key, distance, reachableCells, DIRS, inBounds } from './grid.js';
import { XP_TIERS, MASTERY_TIER, tierMaxRank, RANK_LABEL, pointUsable } from './ranks.js';

export const TEAM_PE = 10;
export const OTHER = { A: 'B', B: 'A' };
export const XP_CRIT = 1;
export const XP_KILL = 3;

/** Conditions : `dot` = -1 PV par TDJ, `turns` = durée en TDJ, `removable` = supprimable pour 1 PE. */
export const CONDITIONS = {
  Poison: { dot: 1, removable: true },
  Saignement: { dot: 1, removable: true },
  'Brûlure': { dot: 1, removable: true },
  Immobilisation: { turns: 1, removable: false },
  Aveuglement: { turns: 1, removable: false },
  Epuisement: { instant: true },
};

export class RuleError extends Error {}
export const fail = (msg) => { throw new RuleError(msg); };

/**
 * Journal de la partie. `data` (facultatif) décrit l'action pour le journal détaillé :
 * { heroId, targetId, action ('melee' | 'ranged' | 'heal' | 'run' | 'disengage' | 'move' | 'skill'),
 *   skill (index de la compétence), roll (jet d'attaque), heal (jet de soin), die (dé unique) }.
 */
export const log = (s, text, kind = 'info', data) => { s.log.push(data ? { tdj: s.tdj, text, kind, data } : { tdj: s.tdj, text, kind }); };
/** Évènements de l'action en cours (dégâts, soins, déplacements…) pour l'affichage. */
export const emit = (s, ev) => { s.events.push(ev); };

export const getHero = (s, id) => s.heroes.find((h) => h.id === id);
export const activeHero = (s) => (s.activeHeroId ? getHero(s, s.activeHeroId) : null);
export const teamHeroes = (s, team) => s.heroes.filter((h) => h.team === team);
export const hasCondition = (h, nom) => h.conditions.some((c) => c.nom === nom);
export const heroAt = (s, x, y) => s.heroes.find((h) => h.alive && h.placed && h.x === x && h.y === y);
export const isEngaged = (h) => h.engagedWith.length > 0;
export const onField = (s) => s.heroes.filter((h) => h.alive && h.placed);
export const enemiesOf = (s, h) => onField(s).filter((e) => e.team !== h.team);
export const alliesOf = (s, h) => onField(s).filter((e) => e.team === h.team && e.id !== h.id);
export const hasPassive = (h, id) => h.passives.includes(id);

/** Somme des modificateurs actifs d'un héros pour une stat (et une portée éventuelle). */
export function modSum(h, stat, scope) {
  return h.mods.reduce((n, m) => (m.stat === stat && (!m.scope || !scope || m.scope === scope) ? n + m.v : n), 0);
}

/** Valeur de base d'une stat (celle de la carte). */
export const baseStat = (h, stat) => h.stats[stat] ?? 0;

/**
 * Attaque magique : un mage sans TIR ne tire pas, il frappe à distance avec sa puissance de SORT
 * (même portée DIST, ligne de vue requise). Les soigneurs (SORT « n/x+ ») gardent leur soin.
 */
export const castsMagic = (h) => !!h.isMage && !h.heal && !(baseStat(h, 'TIR') > 0) && baseStat(h, 'SORT') > 0;

/** Stat dont viennent les dés d'une attaque à distance : TIR, ou SORT pour l'attaque magique. */
export const rangedStat = (h) => (castsMagic(h) ? 'SORT' : 'TIR');

/**
 * Stats effectives : base de la carte + bonus/malus en cours, puis conditions.
 * TIR : dés lancés à distance. Un héros sans TIR ne tire pas (il n'attaque qu'au corps à corps) ; pour ceux qui
 * tirent, les bonus d'ATT (bannière, frénésie…) valent pour toute attaque et s'ajoutent aussi au TIR.
 */
// Allonge plafonnée à 2 : au corps à corps les diagonales comptent, une allonge de 2 couvre déjà un carré de 5 × 5.
export const MAX_CAC = 2;

export function effStat(h, stat) {
  if (stat === 'MOUV' && hasCondition(h, 'Immobilisation')) return 0;
  if (stat === 'DIST' && hasCondition(h, 'Aveuglement')) return 0;
  if (stat === 'TIR' && !(baseStat(h, 'TIR') > 0)) return 0;
  const mods = modSum(h, stat) + (stat === 'TIR' ? modSum(h, 'ATT') : 0);
  const v = Math.max(0, baseStat(h, stat) + mods);
  return stat === 'CAC' ? Math.min(MAX_CAC, v) : v;
}

/** Cases infranchissables : décor + héros vivants (sauf `exceptId`). */
export function blockedCells(s, exceptId = null) {
  const set = new Set(s.map.obstacles.map((o) => key(o.x, o.y)));
  s.heroes.forEach((h) => { if (h.alive && h.placed && h.id !== exceptId) set.add(key(h.x, h.y)); });
  return set;
}
export const isFree = (s, x, y) => inBounds(s.map, x, y) && !blockedCells(s).has(key(x, y));

/** Compteurs de statistiques par héros et par tour de jeu (fenêtre de début de tour). */
export const STAT_FIELDS = ['dealt', 'taken', 'armor', 'healed', 'kills', 'ko', 'pe', 'skills', 'xp'];
const emptyStats = () => Object.fromEntries(STAT_FIELDS.map((f) => [f, 0]));

/** Ajoute `n` au compteur `field` du héros pour le TDJ en cours (rien hors combat). */
export function track(s, h, field, n = 1) {
  if (!h || !n || !s.tdj || !s.roundStats) return;
  const round = (s.roundStats[s.tdj] ??= {});
  const st = (round[h.id] ??= emptyStats());
  st[field] += n;
}

/** XP gagnée par `h`. `orb: false` : pas d'orbe en retour (XP achetée avec des orbes). */
export function grantXp(s, h, amount, { orb = true } = {}) {
  if (amount <= 0 || !h) return;
  const before = h.xp;
  h.xp += amount;
  track(s, h, 'xp', amount);
  emit(s, { type: 'xp', heroId: h.id, amount });
  for (const tier of XP_TIERS) if (before < tier && h.xp >= tier) reachTier(s, h, tier);
  // Une seule orbe par héros et par activation, même s'il gagne plusieurs XP.
  if (orb && !s.orbHeroes.includes(h.id)) {
    s.orbHeroes.push(h.id);
    s.orbs[h.team] += 1;
  }
}

/** Palier d'XP atteint : point d'éveil (si une compétence reste à éveiller) ; Maîtrise au dernier palier. */
function reachTier(s, h, tier) {
  const max = tierMaxRank(tier);
  // Pas de point si aucune compétence verrouillée n'est à sa portée (un héros sans rang II, au palier de 3 XP).
  if (h.unlocked && pointUsable(h, max)) {
    h.awaken = [...(h.awaken ?? []), max];
    log(s, `${h.nom} atteint ${tier} XP : point d'éveil (rang ${max === 3 ? 'II ou III' : RANK_LABEL[1]}).`, 'awaken', { heroId: h.id, action: 'awaken' });
    emit(s, { type: 'awaken', heroId: h.id, text: 'Éveil !' });
  } else if (h.unlocked && h.competences.some((_, i) => !h.unlocked.includes(i))) {
    log(s, `${h.nom} atteint ${tier} XP : aucune compétence de rang ${RANK_LABEL[max - 1]} à éveiller (prochain point au palier de 6 XP).`, 'awaken', { heroId: h.id, action: 'awaken' });
  }
  if (tier === MASTERY_TIER && !h.mastery) {
    h.mastery = true;
    h.stats.PV += 1;
    log(s, `${h.nom} atteint la Maîtrise : +1 PV max.`, 'awaken', { heroId: h.id, action: 'awaken' });
    emit(s, { type: 'awaken', heroId: h.id, text: 'Maîtrise !' });
    healHero(s, h, 2);
  }
}

/** XP de bonus (soin réussi, état infligé) : 1 XP, une fois par activation et par type pour chaque héros. */
export const XP_BONUS = 1;
export function bonusXp(s, h, kind) {
  if (!h?.alive) return;
  const k = `${h.id}:${kind}`;
  s.bonusXp ??= [];
  if (s.bonusXp.includes(k)) return;
  s.bonusXp.push(k);
  grantXp(s, h, XP_BONUS);
}

export function breakEngagements(s, h) {
  h.engagedWith.forEach((id) => {
    const o = getHero(s, id);
    if (o) o.engagedWith = o.engagedWith.filter((x) => x !== h.id);
  });
  h.engagedWith = [];
}

export function checkVictory(s) {
  const aliveA = teamHeroes(s, 'A').some((h) => h.alive);
  const aliveB = teamHeroes(s, 'B').some((h) => h.alive);
  if (!aliveA || !aliveB) {
    s.phase = 'END';
    s.winner = aliveA ? 'A' : aliveB ? 'B' : null;
    s.activeHeroId = null;
    log(s, s.winner ? `Victoire du joueur ${s.winner} !` : 'Égalité : plus aucun héros debout.', 'end');
  }
}

/** Retire `pvLoss` PV et `armorLoss` armure ; gère la mise hors combat (+3 XP au responsable). */
export function damage(s, target, pvLoss, armorLoss, source) {
  if (!target.alive) return;
  const pvDone = Math.min(target.pv, pvLoss), armDone = Math.min(target.arm, armorLoss);
  target.arm = Math.max(0, target.arm - armorLoss);
  target.pv = Math.max(0, target.pv - pvLoss);
  // `lost` : ce que les jauges perdent vraiment (les dégâts peuvent dépasser ce qu'il restait).
  if (pvLoss > 0 || armorLoss > 0) emit(s, { type: 'damage', heroId: target.id, pv: pvLoss, arm: armorLoss, lost: { pv: pvDone, arm: armDone } });
  const byEnemy = source && source.team !== target.team;
  track(s, target, 'taken', pvDone);
  if (byEnemy) { track(s, source, 'dealt', pvDone); track(s, source, 'armor', armDone); }
  if (target.pv === 0) {
    target.alive = false;
    breakEngagements(s, target);
    emit(s, { type: 'ko', heroId: target.id });
    log(s, `☠ ${target.nom} est mis hors de combat.`, 'death');
    track(s, target, 'ko');
    if (byEnemy) track(s, source, 'kills');
    if (byEnemy) grantXp(s, source, XP_KILL);
    checkVictory(s);
  }
}

/** Soigne `h` ; les PV rendus sont comptés au soigneur (`healer`, par défaut le héros lui-même). */
export function healHero(s, h, amount, healer = h) {
  if (!h.alive || amount <= 0) return 0;
  const before = h.pv;
  h.pv = Math.min(h.stats.PV, h.pv + amount);
  if (h.pv > before) emit(s, { type: 'heal', heroId: h.id, amount: h.pv - before });
  track(s, healer, 'healed', h.pv - before);
  return h.pv - before;
}

/** Inflige une condition ; `turns` remplace sa durée par défaut (Téléportation majeure : jusqu'au tour suivant). */
export function addCondition(s, h, nom, turns) {
  const def = CONDITIONS[nom];
  if (!def) fail(`Condition inconnue : ${nom}`);
  if (!h.alive) return;
  emit(s, { type: 'cond', heroId: h.id, nom });
  if (def.instant) {
    // Épuisement : -1 PE immédiat sur la réserve de l'équipe.
    s.pe[h.team] = Math.max(0, s.pe[h.team] - 1);
    log(s, `${h.nom} subit Épuisement (-1 PE pour son équipe).`, 'condition');
    return;
  }
  const n = turns ?? def.turns;
  const existing = h.conditions.find((c) => c.nom === nom);
  if (existing) { if (n) existing.turns = Math.max(existing.turns ?? 0, n); return; }
  h.conditions.push(n ? { nom, turns: n } : { nom });
  log(s, `${h.nom} subit ${nom}.`, 'condition');
}

/**
 * Ajoute un bonus/malus temporaire.
 * until : 'tdj' (fin du tour de jeu), 'activation' (fin de l'activation en cours du héros),
 *         'next' (fin de la prochaine activation du héros — malus infligés aux ennemis).
 */
export function addMod(s, h, { stat, v, scope, until = 'tdj', src }) {
  h.mods.push({ stat, v, scope, until, src });
  // Un bonus (pas un malus) est annoncé à l'interface : son d'amélioration.
  if (v > 0) emit(s, { type: 'buff', heroId: h.id, stat, v });
}

/** Une passive « déclenchée » ne peut servir qu'une fois par tour de jeu. */
export function triggerPassive(h, id) {
  if (!hasPassive(h, id) || h.passiveUsed.includes(id) || !h.alive) return false;
  h.passiveUsed.push(id);
  return true;
}

// ---------------------------------------------------------------------------
// Déplacements forcés
// ---------------------------------------------------------------------------

/** Place un héros sur une case (sans contrôle) et casse ses engagements. */
export function relocate(s, h, x, y, kind = 'forced') {
  if (h.x === x && h.y === y) return;
  const from = { x: h.x, y: h.y };
  breakEngagements(s, h);
  h.x = x; h.y = y;
  emit(s, { type: 'move', heroId: h.id, path: [from, { x, y }], kind });
}

/** Repousse `h` de `n` cases en s'éloignant de `from` (s'arrête sur un obstacle). */
export function push(s, h, from, n) {
  const dx = h.x - from.x, dy = h.y - from.y;
  const [sx, sy] = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx) || 1, 0] : [0, Math.sign(dy) || 1];
  let { x, y } = h, moved = 0;
  const blocked = blockedCells(s, h.id);
  while (moved < n && inBounds(s.map, x + sx, y + sy) && !blocked.has(key(x + sx, y + sy))) {
    x += sx; y += sy; moved++;
  }
  relocate(s, h, x, y, 'push');
  return moved;
}

/** Fait glisser `h` de `n` cases dans la direction (sx, sy). */
export function slide(s, h, sx, sy, n) {
  let { x, y } = h;
  const blocked = blockedCells(s, h.id);
  for (let i = 0; i < n && inBounds(s.map, x + sx, y + sy) && !blocked.has(key(x + sx, y + sy)); i++) { x += sx; y += sy; }
  relocate(s, h, x, y, 'flee');
}

/** Cases libres adjacentes à `c`, triées par proximité avec `near`. */
export function freeAdjacent(s, c, near, exceptId = null) {
  const blocked = blockedCells(s, exceptId);
  return DIRS.map(([dx, dy]) => ({ x: c.x + dx, y: c.y + dy }))
    .filter((p) => inBounds(s.map, p.x, p.y) && !blocked.has(key(p.x, p.y)))
    .sort((a, b) => distance(a, near) - distance(b, near));
}

/** Recul automatique : la case atteignable (≤ n) la plus éloignée des ennemis. */
export function autoRetreat(s, h, n) {
  const reach = reachableCells(s.map, h, n, blockedCells(s, h.id));
  const foes = enemiesOf(s, h);
  let best = null, bestScore = foes.length ? Math.min(...foes.map((f) => distance(f, h))) : 0;
  for (const c of reach.values()) {
    const score = Math.min(...foes.map((f) => distance(f, c)));
    if (score > bestScore) { best = c; bestScore = score; }
  }
  if (best) relocate(s, h, best.x, best.y, 'retreat');
  return !!best;
}
