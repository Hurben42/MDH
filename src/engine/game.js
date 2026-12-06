/**
 * Moteur de règles MDH (v1.0.0), indépendant de l'affichage.
 *
 * L'état est un objet sérialisable. Toute action passe par
 * `applyAction(state, action, rng)` qui renvoie un NOUVEL état, ou lève une
 * `RuleError` si l'action est interdite. Les sélecteurs (`moveOptions`,
 * `meleeTargets`, ...) servent à l'interface pour afficher ce qui est possible.
 *
 * Choix validés (règles ambiguës) :
 *  - 10 PE partagés par joueur et par TDJ, sans plafond par héros.
 *  - 1 pouce = 1 case ; déplacement et CàC sans diagonale, tir et sorts diagonales comprises.
 *  - Une attaque de base (CàC, tir ou attaque magique) par activation, pour 1 PE (ATTACK_COST) ; certains héros
 *    paient plus cher leur tir ou leur attaque magique (`coutAttaqueDistance` dans HerosData : Alfred, 2 PE).
 *  - Les obstacles et les héros bloquent la ligne de vue.
 *  - « +X DMG sur un dé réussi » = une fois par attaque ; « sur chaque dé » = par dé.
 *  - Zones « rayon N » = carré N×N visé, avec jet de précision.
 */

import { roll, rollMany, resolveHeal, attackOdds } from './dice.js';
import { key, distance, diagDistance, reachableCells, safestPath, isValidPath, hasLineOfSight, isObstacle } from './grid.js';
import { DEFAULT_MAP, arenaById, pickOtherArena } from './maps.js';
import {
  TEAM_PE, OTHER, XP_CRIT, CONDITIONS, RuleError, fail, log, getHero, activeHero, teamHeroes,
  hasCondition, heroAt, effStat, baseStat, blockedCells, isEngaged, enemiesOf, grantXp, breakEngagements,
  damage, addCondition, addMod, modSum, emit, track, STAT_FIELDS, bonusXp, castsMagic, rangedStat, MAX_CAC,
} from './core.js';
import { strike, attackDice, damageBonus, ignoresArmor } from './combat.js';
import { SKILL_DEFS, skillKey, innatePassives } from './skillDefs.js';
import { initialUnlocked, skillRank, RANK_LABEL, pointUsable } from './ranks.js';
import { castSkill, afterMove, onActivationEnd } from './skills.js';

export {
  TEAM_PE, OTHER, CONDITIONS, RuleError, getHero, activeHero, teamHeroes, hasCondition, heroAt,
  effStat, baseStat, blockedCells, addCondition, isObstacle, castsMagic, rangedStat,
};
export { XP_CRIT, XP_KILL } from './core.js';
export {
  skillDef, skillBlocker, skillTargets, skillRangeCells, areaCells, moveTargetCells,
} from './skills.js';

// ---------------------------------------------------------------------------
// Création
// ---------------------------------------------------------------------------

const parseHeal = (sort) => {
  const m = typeof sort === 'string' && sort.match(/(\d+)\s*\/\s*(\d)\s*\+/);
  return m ? { dice: Number(m[1]), threshold: Number(m[2]) } : null;
};

export function makeHero(raw, team) {
  const s = raw.stats;
  const heal = parseHeal(s.SORT);
  const arm = s.ARMURE ?? s.ARM ?? 0;
  const competences = raw.competences ?? [];
  const unlocked = initialUnlocked(competences);
  return {
    id: `${team}:${raw.nom}`,
    nom: raw.nom,
    faction: raw.faction,
    role: raw.role ?? null,
    team,
    isCaptain: s.PE === 5,
    isMage: raw.role === 'Mage',
    rangedCost: raw.coutAttaqueDistance ?? ATTACK_COST,
    heal,
    stats: {
      PV: s.PV, ARM: arm, ATT: s.ATT ?? 0, TIR: s.TIR ?? 0, DEF: s.DEF ?? 0, MOUV: s.MOUV ?? 0,
      CAC: Math.min(MAX_CAC, s.CAC || 1), DIST: s.DIST ?? 0, SORT: heal ? heal.dice : Number(s.SORT) || 0, PE: s.PE ?? 0,
    },
    competences,
    // Passives actives seulement si la compétence est éveillée (en pratique : rang I, donc dès le départ),
    // plus les traits innés du héros (innatePassives).
    passives: [
      ...competences.map((c, i) => unlocked.includes(i) && SKILL_DEFS[skillKey(raw.nom, c.nom)]?.passive).filter(Boolean),
      ...innatePassives(raw.nom).map((p) => p.id),
    ],
    unlocked, // index des compétences éveillées (utilisables)
    awaken: [], // points d'éveil en attente : rang maximal que chacun peut débloquer
    mastery: false,
    pv: s.PV,
    arm,
    x: null, y: null,
    placed: false,
    alive: true,
    xp: 0,
    conditions: [], // { nom, turns? }
    engagedWith: [], // ids des héros avec qui il est au CàC
    mods: [], // bonus/malus temporaires { stat, v, scope, until, src }
    nextAttack: null, // bonus préparé pour la prochaine attaque
    invisible: false,
    passiveUsed: [], // passives déclenchées ce TDJ
    skillsUsed: [], // compétences utilisées pendant l'activation
    bonusMove: 0,
    lastSkill: null,
    // Remis à zéro à chaque TDJ :
    activated: false, moved: false, ran: false, attacked: false, peSpent: 0, runRange: null,
  };
}

export function createGame({ teamA, teamB, map = DEFAULT_MAP }) {
  return {
    phase: 'INITIATIVE', // INITIATIVE → CHOOSE_FIRST → PLACEMENT → BATTLE ⇄ CLEANUP → END
    map,
    tdj: 0,
    heroes: [...teamA.map((h) => makeHero(h, 'A')), ...teamB.map((h) => makeHero(h, 'B'))],
    initiative: null,
    firstPlayer: null,
    currentPlayer: null,
    activeHeroId: null,
    pe: { A: 0, B: 0 },
    orbs: { A: 0, B: 0 },
    healUsed: { A: false, B: false },
    orbHeroes: [], // héros ayant déjà généré une orbe pendant l'activation en cours
    bonusXp: [], // XP de bonus déjà gagnée pendant l'activation en cours (« héros:type »)
    activations: [], // ordre des activations terminées pendant le TDJ en cours
    traps: [], // pièges posés { team, owner, name, cells, effects }
    winner: null,
    lastEvent: null,
    events: [], // évènements de la dernière action (pour l'affichage)
    log: [],
    roundStats: {}, // { [tdj]: { [heroId]: { dealt, taken, armor, healed, kills, ko, pe, skills, xp } } }
  };
}

// ---------------------------------------------------------------------------
// Sélecteurs
// ---------------------------------------------------------------------------

/** Coût en PE d'une attaque de base (corps à corps, tir ou attaque magique). */
export const ATTACK_COST = 1;
/** Coût en PE du tir ou de l'attaque magique du héros (1 PE, sauf exception : Alfred, 2 PE). */
export const rangedCost = (h) => h.rangedCost ?? ATTACK_COST;

/** Plus de plafond par héros : seule la réserve de l'équipe compte (et la course bloque). */
export function canSpend(s, h, n) {
  return !h.ran && s.pe[h.team] >= n;
}

const isActive = (s, h) => s.phase === 'BATTLE' && h && h.id === s.activeHeroId;
/** Pas spectral (Alfred) : se téléporte au lieu de marcher, même engagé au corps à corps. */
export const teleports = (h) => !!h?.passives?.includes('pasSpectral');
const canTarget = (h, t) => t.team === h.team || !t.invisible;

/** Résumé de ce que le héros actif peut faire (pour les boutons de l'interface). */
export function heroOptions(s, heroId = s.activeHeroId) {
  const h = getHero(s, heroId);
  if (!isActive(s, h)) return null;
  const free = !h.moved && (!isEngaged(h) || teleports(h));
  return {
    walk: (free && (h.runRange ?? effStat(h, 'MOUV')) > 0) || (h.moved && h.bonusMove > 0),
    run: free && !teleports(h) && !h.ran && effStat(h, 'MOUV') > 0 && canSpend(s, h, 1),
    disengage: !teleports(h) && isEngaged(h) && !h.moved && canSpend(s, h, 1),
    melee: !h.attacked && canSpend(s, h, ATTACK_COST) && meleeTargets(s).length > 0,
    ranged: !h.attacked && canSpend(s, h, rangedCost(h)) && rangedTargets(s).length > 0,
    attackPe: canSpend(s, h, ATTACK_COST),
    rangedPe: canSpend(s, h, rangedCost(h)),
    rangedCost: rangedCost(h),
    heal: !!h.heal && !s.healUsed[h.team] && healTargets(s).length > 0,
    engaged: isEngaged(h),
    peLeft: h.ran ? 0 : s.pe[h.team],
    mouvLeft: h.moved ? h.bonusMove : (h.runRange ?? effStat(h, 'MOUV')),
  };
}

/** Nombre de pas que le héros actif peut encore faire (0 s'il ne peut pas bouger). */
export function moveBudget(s) {
  const h = activeHero(s);
  if (!isActive(s, h)) return 0;
  // Déplacement gratuit accordé par une compétence (ex. Tir multiple), même après avoir bougé.
  if (h.moved && h.bonusMove > 0) return h.bonusMove;
  if (h.moved || (isEngaged(h) && !teleports(h))) return 0;
  return h.runRange ?? effStat(h, 'MOUV');
}

/** Cases de téléportation : toute case libre à `max` cases ou moins (distance de déplacement), par-dessus tout. */
function teleportCells(s, h, max) {
  const blocked = blockedCells(s, h.id);
  const cells = new Map();
  for (let x = Math.max(0, h.x - max); x <= Math.min(s.map.width - 1, h.x + max); x++) {
    for (let y = Math.max(0, h.y - max); y <= Math.min(s.map.height - 1, h.y + max); y++) {
      const d = distance(h, { x, y });
      if (d === 0 || d > max || blocked.has(key(x, y))) continue;
      cells.set(key(x, y), { x, y, dist: d, prev: null });
    }
  }
  return cells;
}

/** Cases où le héros actif peut se déplacer (Map clé -> nœud). */
export function moveOptions(s) {
  const h = activeHero(s);
  const max = moveBudget(s);
  if (max <= 0) return new Map();
  return teleports(h) ? teleportCells(s, h, max) : reachableCells(s.map, h, max, blockedCells(s, h.id));
}

/** Cases piégées par l'adversaire du héros actif : le chemin automatique les contourne si possible. */
export function dangerCells(s, team = activeHero(s)?.team) {
  return new Set(s.traps.filter((t) => t.team !== team).flatMap((t) => t.cells.map((c) => key(c.x, c.y))));
}

/**
 * Chemin du héros actif vers (x, y). `via` : tracé choisi par le joueur (cases successives, départ exclu) ;
 * s'il est valable et finit sur (x, y), il est suivi tel quel. Sinon : le chemin le plus sûr (le moins de pièges
 * ennemis traversés, puis le plus court).
 */
export function movePath(s, x, y, via = null) {
  const h = activeHero(s);
  const max = moveBudget(s);
  if (!h || max <= 0) return [];
  // Téléportation : un seul « pas », la case d'arrivée.
  if (teleports(h)) return moveOptions(s).has(key(x, y)) ? [{ x, y }] : [];
  const blocked = blockedCells(s, h.id);
  const end = via?.at?.(-1);
  if (end && end.x === x && end.y === y && isValidPath(s.map, h, via, max, blocked)) return via.map((c) => ({ x: c.x, y: c.y }));
  return safestPath(s.map, h, { x, y }, max, blocked, dangerCells(s, h.team));
}

/**
 * Tracé de déplacement guidé par la souris : `trail` (cases, départ exclu) suit les cases survolées.
 * - revenir sur une case du tracé (ou sur le héros) le raccourcit jusqu'à elle ;
 * - une case voisine du bout du tracé s'y ajoute si le mouvement le permet ;
 * - une case plus loin : le tracé est prolongé par le chemin le plus sûr depuis son bout s'il tient dans le
 *   mouvement restant, sinon il est recalculé depuis le héros.
 * Une case hors de portée laisse le tracé tel quel.
 */
export function extendMoveTrail(s, trail, cell) {
  const h = activeHero(s);
  const max = moveBudget(s);
  if (!h || max <= 0 || !cell) return trail;
  if (cell.x === h.x && cell.y === h.y) return [];
  if (teleports(h)) return movePath(s, cell.x, cell.y);
  const i = trail.findIndex((c) => c.x === cell.x && c.y === cell.y);
  if (i >= 0) return trail.slice(0, i + 1);
  const blocked = blockedCells(s, h.id);
  if (!moveOptions(s).has(key(cell.x, cell.y))) return trail;
  const last = trail.at(-1) ?? h;
  const left = max - trail.length;
  if (left > 0 && distance(last, cell) === 1) return [...trail, { x: cell.x, y: cell.y }];
  if (left > 0) {
    // On ne repasse ni par le héros ni par le tracé déjà fait.
    const avoid = new Set([...blocked, key(h.x, h.y), ...trail.map((c) => key(c.x, c.y))]);
    const more = safestPath(s.map, last, cell, left, avoid, dangerCells(s, h.team));
    if (more.length) {
      const whole = [...trail, ...more];
      // On garde le prolongement s'il ne traverse pas plus de pièges que le chemin direct.
      const danger = dangerCells(s, h.team);
      const hits = (p) => p.filter((c) => danger.has(key(c.x, c.y))).length;
      if (hits(whole) <= hits(movePath(s, cell.x, cell.y))) return whole;
    }
  }
  return movePath(s, cell.x, cell.y);
}

// Après une course, plus d'attaque, même gratuite : ni au corps à corps, ni au tir.
export function meleeTargets(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || h.attacked || h.ran) return [];
  return enemiesOf(s, h).filter((e) => canTarget(h, e) && distance(h, e) <= effStat(h, 'CAC'));
}

export function rangedTargets(s) {
  const h = activeHero(s);
  // Engagé au corps à corps : ni tir ni attaque magique, seulement le CàC (ou se désengager).
  if (!isActive(s, h) || h.attacked || h.ran || isEngaged(h)) return [];
  // Pas d'attaque à distance sans DIST (portée) ni dés : TIR pour les tireurs, SORT pour l'attaque magique des
  // mages. La DIST seule ne sert qu'aux compétences et aux soins.
  const dist = effStat(h, 'DIST');
  if (dist <= 0 || effStat(h, rangedStat(h)) <= 0) return [];
  const blockers = blockedCells(s);
  return enemiesOf(s, h).filter((e) => canTarget(h, e) && diagDistance(h, e) <= dist && hasLineOfSight(h, e, blockers));
}

export function healTargets(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || !h.heal || s.healUsed[h.team]) return [];
  const blockers = blockedCells(s);
  return s.heroes.filter((a) => a.alive && a.placed && a.team === h.team
    && diagDistance(h, a) <= effStat(h, 'DIST') && hasLineOfSight(h, a, blockers));
}

/**
 * Cases de portée du héros actif pour une action ('melee' | 'ranged' | 'heal'),
 * avec l'indication de ligne de vue (affichage façon « portée de sort »).
 */
export function actionRangeCells(s, kind) {
  const h = activeHero(s);
  if (!isActive(s, h)) return [];
  const r = kind === 'melee' ? effStat(h, 'CAC') : effStat(h, 'DIST');
  const blockers = blockedCells(s);
  const cells = [];
  for (let x = Math.max(0, h.x - r); x <= Math.min(s.map.width - 1, h.x + r); x++) {
    for (let y = Math.max(0, h.y - r); y <= Math.min(s.map.height - 1, h.y + r); y++) {
      const d = (kind === 'melee' ? distance : diagDistance)(h, { x, y });
      if (d > r || (d === 0 && kind !== 'heal') || isObstacle(s.map, x, y)) continue;
      cells.push({ x, y, los: kind === 'melee' || d === 0 || hasLineOfSight(h, { x, y }, blockers) });
    }
  }
  return cells;
}

/** Aperçu chiffré d'une attaque du héros actif sur `targetId` (relances non comptées). */
export function attackPreview(s, targetId, kind) {
  const h = activeHero(s), t = getHero(s, targetId);
  if (!h || !t) return null;
  const att = attackDice(h, t, { kind });
  const def = effStat(t, 'DEF');
  const bonus = damageBonus(s, h, kind, t);
  const ignoreArmor = ignoresArmor(h, kind);
  return {
    kind, magic: kind === 'ranged' && castsMagic(h), ignoreArmor, att, def, bonus: bonus.once, bonusEach: bonus.each,
    ...attackOdds({
      att, def, armor: t.arm, ignoreArmor, pv: t.pv, once: bonus.once, each: bonus.each,
      critsAsHits: t.passives.includes('auraProtectrice'), critBonus: h.passives.includes('rageAuVentre') ? 1 : 0,
    }),
  };
}

/**
 * Échange d'orbes d'équipe, pendant le tour de l'équipe :
 *  - xp    (3) : +1 XP à un de ses héros (sans orbe en retour) ;
 *  - pe    (4) : +1 PE pour le tour de jeu en cours ;
 *  - bonus (6) : un bonus pour toute l'équipe jusqu'à la fin du tour de jeu, au choix (`stat`) ;
 *  - elite (10) : +1 dégât sur un dé réussi au corps à corps et au tir, et +1 à ses sorts (dégâts et soins),
 *                 pour toute l'équipe jusqu'à la fin du tour de jeu.
 * Les orbes n'éveillent pas de compétence directement : l'XP achetée (3 orbes) fait atteindre les paliers d'éveil.
 */
export const ORB_SHOP = {
  xp: { cost: 3, label: '+1 XP', detail: 'à un héros de votre choix' },
  pe: { cost: 4, label: '+1 PE', detail: 'à dépenser pendant ce tour' },
  bonus: { cost: 6, label: 'Bonus d\'équipe', detail: 'au choix, jusqu\'à la fin du tour', choices: { ATT: 1, DIST: 1, TIR: 1, MOUV: 2 } },
  elite: { cost: 10, label: 'Bonus d\'élite', detail: '+1 DMG sur 1 dé d\'ATT et de TIR, +1 aux sorts, jusqu\'à la fin du tour' },
};

/** Ce que l'équipe `team` peut acheter maintenant avec ses orbes : { offre: true | false }. */
export function orbOffers(s, team = s.currentPlayer) {
  const open = s.phase === 'BATTLE' && team === s.currentPlayer;
  return Object.fromEntries(Object.entries(ORB_SHOP).map(([k, o]) => [k, open && (s.orbs[team] ?? 0) >= o.cost]));
}

/**
 * Cases de départ libres pour l'équipe qui place. Quand la zone est découpée en postes (`zone` sur les cases),
 * un poste où l'équipe a déjà placé un héros est complet.
 */
export function placementCells(s, team = s.currentPlayer) {
  if (s.phase !== 'PLACEMENT') return [];
  const cells = s.map.startZones[team];
  const blocked = blockedCells(s);
  const placed = new Set(teamHeroes(s, team).filter((h) => h.placed).map((h) => key(h.x, h.y)));
  const full = new Set(cells.filter((c) => c.zone != null && placed.has(key(c.x, c.y))).map((c) => c.zone));
  return cells.filter((c) => !blocked.has(key(c.x, c.y)) && !full.has(c.zone));
}

/** Héros que le joueur courant peut activer. */
export function activatable(s) {
  if (s.phase !== 'BATTLE') return [];
  return teamHeroes(s, s.currentPlayer).filter((h) => h.alive && !h.activated);
}

/**
 * Statistiques d'un tour de jeu (`tdj`), ou de toute la partie si `tdj` est null :
 * totaux par équipe et détail par héros (tous les héros, même sans action).
 */
export function roundSummary(s, tdj = null) {
  const rounds = tdj === null ? Object.values(s.roundStats ?? {}) : [s.roundStats?.[tdj] ?? {}];
  const zero = () => Object.fromEntries(STAT_FIELDS.map((f) => [f, 0]));
  const heroes = s.heroes.map((h) => {
    const st = zero();
    for (const r of rounds) for (const f of STAT_FIELDS) st[f] += r[h.id]?.[f] ?? 0;
    return { hero: h, stats: st };
  });
  const teams = { A: zero(), B: zero() };
  for (const { hero, stats } of heroes) for (const f of STAT_FIELDS) teams[hero.team][f] += stats[f];
  return { tdj, teams, heroes };
}

/** Points d'un héros pour le titre de MVP : PV retirés et rendus, plus un bonus par ennemi mis hors de combat. */
export const MVP_KO_POINTS = 3;
const mvpScore = (st) => st.dealt + st.healed + MVP_KO_POINTS * st.kills;

/**
 * Distinctions de fin de partie (sur toute la partie) :
 *  - mvp : le héros du camp vainqueur (des deux camps en cas d'égalité) qui a le plus de points (mvpScore),
 *    départagé par les K.O. puis les dégâts ; null si personne n'a rien fait ;
 *  - awards : pour chaque titre, le héros qui a le plus dans ce compteur (s'il en a au moins 1), toutes équipes.
 */
export const AWARDS = [
  { key: 'kills', label: 'Bourreau', detail: 'ennemis mis hors de combat' },
  { key: 'dealt', label: 'Plus grosse lame', detail: 'dégâts infligés' },
  { key: 'healed', label: 'Ange gardien', detail: 'PV soignés' },
  { key: 'taken', label: 'Roc', detail: 'dégâts encaissés' },
  { key: 'skills', label: 'Stratège', detail: 'compétences lancées' },
];
export function gameAwards(s) {
  const { heroes } = roundSummary(s);
  const pool = heroes.filter(({ hero }) => !s.winner || hero.team === s.winner);
  const mvp = pool
    .map((e) => ({ ...e, score: mvpScore(e.stats) }))
    .filter((e) => e.score > 0)
    .sort((a, b) => b.score - a.score || b.stats.kills - a.stats.kills || b.stats.dealt - a.stats.dealt)[0] ?? null;
  const awards = AWARDS.map((a) => {
    const top = [...heroes].sort((x, y) => y.stats[a.key] - x.stats[a.key])[0];
    return top && top.stats[a.key] > 0 ? { ...a, hero: top.hero, value: top.stats[a.key] } : null;
  }).filter(Boolean);
  return { mvp, awards };
}

// ---------------------------------------------------------------------------
// Tour de jeu
// ---------------------------------------------------------------------------

function spend(s, h, n) {
  if (!canSpend(s, h, n)) {
    if (h.ran) fail('Après une course, aucune action coûtant des PE n\'est possible.');
    fail('Plus assez de PE pour l\'équipe.');
  }
  s.pe[h.team] -= n;
  h.peSpent += n;
  track(s, h, 'pe', n);
}

function startTdj(s) {
  s.tdj += 1;
  s.phase = 'BATTLE';
  s.pe = { A: TEAM_PE, B: TEAM_PE };
  s.healUsed = { A: false, B: false };
  s.currentPlayer = s.firstPlayer;
  s.activeHeroId = null;
  s.orbHeroes = [];
  s.bonusXp = [];
  s.activations = [];
  s.heroes.forEach((h) => Object.assign(h, {
    activated: !h.alive, moved: false, ran: false, attacked: false, peSpent: 0, runRange: null,
    passiveUsed: [], skillsUsed: [], bonusMove: 0,
  }));
  log(s, `— Tour de jeu ${s.tdj} —`, 'turn');
  if (activatable(s).length === 0) s.currentPlayer = OTHER[s.currentPlayer];
}

const needsCleanup = (s) => s.heroes.some((h) => h.alive && s.pe[h.team] > 0
  && h.conditions.some((c) => CONDITIONS[c.nom]?.removable));

/** Fin de TDJ : malus des conditions, durées, puis TDJ suivant. */
function finishTdj(s) {
  for (const h of s.heroes) {
    if (!h.alive) continue;
    for (const c of h.conditions) {
      const def = CONDITIONS[c.nom];
      if (def?.dot && h.alive) {
        log(s, `${h.nom} perd ${def.dot} PV (${c.nom}).`, 'condition');
        damage(s, h, def.dot, 0, null);
      }
    }
    h.conditions = h.conditions
      .map((c) => (c.turns ? { ...c, turns: c.turns - 1 } : c))
      .filter((c) => c.turns === undefined || c.turns > 0);
    h.mods = h.mods.filter((m) => m.until !== 'tdj');
  }
  if (s.phase !== 'END') startTdj(s);
}

function afterActivation(s) {
  s.activeHeroId = null;
  s.orbHeroes = [];
  s.bonusXp = [];
  if (s.phase === 'END') return;
  const other = OTHER[s.currentPlayer];
  const otherLeft = teamHeroes(s, other).some((h) => h.alive && !h.activated);
  const mineLeft = teamHeroes(s, s.currentPlayer).some((h) => h.alive && !h.activated);
  if (otherLeft) s.currentPlayer = other;
  else if (!mineLeft) {
    if (needsCleanup(s)) { s.phase = 'CLEANUP'; log(s, 'Fin du tour : suppression des malus.', 'turn'); }
    else finishTdj(s);
  }
}

function endActivation(s, h) {
  onActivationEnd(s, h);
  h.activated = true;
  s.activations.push(h.id);
  afterActivation(s);
}

function requireActive(s) {
  const h = activeHero(s);
  if (!isActive(s, h)) fail('Aucun héros activé.');
  return h;
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

const handlers = {
  ROLL_INITIATIVE(s, _a, rng) {
    if (s.phase !== 'INITIATIVE') fail('L\'initiative a déjà été lancée.');
    // `ties` garde les lancers à égalité (rejoués), pour que l'écran puisse les montrer avant le lancer décisif.
    let A, B;
    const ties = [];
    for (;;) {
      A = rollMany(2, 6, rng); B = rollMany(2, 6, rng);
      if (A[0] + A[1] !== B[0] + B[1] || ties.length >= 49) break;
      ties.push({ A, B });
    }
    const winner = A[0] + A[1] > B[0] + B[1] ? 'A' : 'B';
    s.initiative = { A, B, winner, rerolls: ties.length, ties };
    s.phase = 'CHOOSE_FIRST';
    s.currentPlayer = winner;
    log(s, `Initiative : A ${A.join('+')} / B ${B.join('+')} → le joueur ${winner} choisit.`);
  },

  CHOOSE_FIRST(s, { startFirst }) {
    if (s.phase !== 'CHOOSE_FIRST') fail('Pas de choix d\'ordre en cours.');
    const w = s.initiative.winner;
    s.firstPlayer = startFirst ? w : OTHER[w];
    s.currentPlayer = s.firstPlayer;
    s.phase = 'PLACEMENT';
    log(s, `Le joueur ${s.firstPlayer} commence et place le premier héros.`);
  },

  /**
   * Le vainqueur de l'initiative peut, au lieu de commencer, changer d'arène : une autre arène est tirée
   * (`mapId` si l'écran l'a déjà tirée pour l'animer) et c'est le perdant du jet qui commence.
   */
  CHANGE_ARENA(s, { mapId }, rng) {
    if (s.phase !== 'CHOOSE_FIRST') fail('Pas de choix d\'ordre en cours.');
    const next = mapId != null ? arenaById(mapId) : pickOtherArena(s.map.id, rng);
    if (!next || next.id === s.map.id) fail('Il faut une autre arène.');
    s.map = next;
    s.firstPlayer = OTHER[s.initiative.winner];
    s.currentPlayer = s.firstPlayer;
    s.phase = 'PLACEMENT';
    log(s, `Le joueur ${s.initiative.winner} change d'arène : ${next.nom}. Le joueur ${s.firstPlayer} commence et place le premier héros.`);
  },

  PLACE(s, { heroId, x, y }) {
    if (s.phase !== 'PLACEMENT') fail('Ce n\'est pas la phase de placement.');
    const h = getHero(s, heroId);
    if (!h || h.team !== s.currentPlayer) fail('Ce héros n\'appartient pas au joueur qui place.');
    if (h.placed) fail(`${h.nom} est déjà placé.`);
    if (!placementCells(s).some((c) => c.x === x && c.y === y)) fail('Case de départ invalide.');
    Object.assign(h, { x, y, placed: true });
    const other = OTHER[s.currentPlayer];
    if (teamHeroes(s, other).some((o) => !o.placed)) s.currentPlayer = other;
    if (s.heroes.every((o) => o.placed)) startTdj(s);
  },

  ACTIVATE(s, { heroId }) {
    if (s.phase !== 'BATTLE') fail('Ce n\'est pas la phase de combat.');
    const h = getHero(s, heroId);
    if (!h || h.team !== s.currentPlayer) fail('Ce héros n\'appartient pas au joueur actif.');
    if (!h.alive || h.activated) fail(`${h.nom} a déjà été activé ce tour.`);
    const cur = activeHero(s);
    if (cur && (cur.moved || cur.attacked || cur.peSpent > 0 || cur.runRange || cur.skillsUsed.length)) {
      fail(`Terminez d'abord l'activation de ${cur.nom}.`);
    }
    s.activeHeroId = h.id;
    h.skillsUsed = [];
    // L'invisibilité dure jusqu'à la prochaine activation du héros.
    if (h.invisible) { h.invisible = false; log(s, `${h.nom} redevient visible.`); }
  },

  START_RUN(s, _a, rng) {
    const h = requireActive(s);
    // Pas spectral : Alfred ne marche ni ne court, il se téléporte seulement.
    if (teleports(h)) fail(`${h.nom} ne court pas : il se téléporte.`);
    if (h.moved) fail(`${h.nom} s'est déjà déplacé ce tour.`);
    if (isEngaged(h)) fail(`${h.nom} est engagé au CàC : désengagez-vous d'abord.`);
    if (effStat(h, 'MOUV') <= 0) fail(`${h.nom} ne peut pas bouger.`);
    if (h.runRange) fail('La course est déjà lancée.');
    spend(s, h, 1);
    const die = roll(6, rng);
    h.runRange = effStat(h, 'MOUV') + die;
    h.ran = true;
    s.lastEvent = { type: 'run', heroId: h.id, die };
    emit(s, { type: 'text', heroId: h.id, text: `🏃 +${die}` });
    log(s, `${h.nom} court : MOUV ${effStat(h, 'MOUV')} + 1D6 (${die}) = ${h.runRange}.`, 'info', { heroId: h.id, action: 'run', die });
  },

  MOVE(s, { x, y, path: via }, rng) {
    const h = requireActive(s);
    const bonus = h.moved && h.bonusMove > 0;
    if (h.moved && !bonus) fail(`${h.nom} s'est déjà déplacé ce tour.`);
    const tele = teleports(h);
    if (!bonus && isEngaged(h) && !tele) fail(`${h.nom} est engagé au CàC : désengagez-vous d'abord.`);
    const path = movePath(s, x, y, via);
    if (!path.length) fail('Case hors de portée.');
    const from = { x: h.x, y: h.y };
    if (bonus) h.bonusMove = 0;
    if (bonus || tele) breakEngagements(s, h);
    Object.assign(h, { x, y, moved: true });
    s.lastEvent = { type: 'move', heroId: h.id, path };
    s.events.push({ type: 'move', heroId: h.id, path: [from, ...path], kind: tele ? 'teleport' : 'walk' });
    const how = tele ? `se téléporte à ${distance(from, { x, y })} case(s)` : `${bonus ? 'se replie' : h.ran ? 'court' : 'marche'} de ${path.length} case(s)`;
    log(s, `${h.nom} ${how}.`, 'info', { heroId: h.id, action: 'move' });
    afterMove(s, h, path, rng);
  },

  DISENGAGE(s) {
    const h = requireActive(s);
    // Pas spectral : Alfred se téléporte même engagé, il n'a pas à se désengager.
    if (teleports(h)) fail(`${h.nom} n'a pas à se désengager : il se téléporte.`);
    if (!isEngaged(h)) fail(`${h.nom} n'est pas engagé.`);
    if (h.moved) fail(`${h.nom} s'est déjà déplacé ce tour.`);
    spend(s, h, 1);
    breakEngagements(s, h);
    log(s, `${h.nom} se désengage (1 PE).`, 'info', { heroId: h.id, action: 'disengage' });
  },

  MELEE(s, { targetId }, rng) {
    const h = requireActive(s);
    const t = getHero(s, targetId);
    if (h.attacked) fail(`${h.nom} a déjà attaqué pendant cette activation.`);
    if (h.ran) fail(`${h.nom} a couru : plus d'attaque possible ce tour.`);
    if (!meleeTargets(s).some((e) => e.id === targetId)) fail('Cible hors d\'allonge.');
    spend(s, h, ATTACK_COST);
    h.attacked = true;
    strike(s, h, t, { kind: 'melee' }, rng);
    if (h.alive && t.alive && distance(h, t) <= effStat(h, 'CAC')) {
      if (!h.engagedWith.includes(t.id)) h.engagedWith.push(t.id);
      if (!t.engagedWith.includes(h.id)) t.engagedWith.push(h.id);
    }
  },

  RANGED(s, { targetId }, rng) {
    const h = requireActive(s);
    const t = getHero(s, targetId);
    if (h.attacked) fail(`${h.nom} a déjà attaqué pendant cette activation.`);
    const what = castsMagic(h) ? 'd\'attaque magique' : 'de tir';
    if (h.ran) fail(`${h.nom} a couru : plus ${what} possible ce tour.`);
    if (isEngaged(h)) fail(`${h.nom} est engagé au corps à corps : pas ${what}. Attaquez au CàC ou désengagez-vous (1 PE).`);
    if (!rangedTargets(s).some((e) => e.id === targetId)) fail('Cible hors de portée ou hors de vue.');
    spend(s, h, rangedCost(h));
    h.attacked = true;
    strike(s, h, t, { kind: 'ranged' }, rng);
  },

  HEAL(s, { targetId }, rng) {
    const h = requireActive(s);
    if (!h.heal) fail(`${h.nom} n'est pas soigneur.`);
    if (s.healUsed[h.team]) fail('Un soin a déjà été lancé par l\'équipe ce tour.');
    const t = getHero(s, targetId);
    if (!healTargets(s).some((a) => a.id === targetId)) fail('Allié hors de portée.');
    const r = resolveHeal({ dice: effStat(h, 'SORT'), threshold: h.heal.threshold, rng });
    // Bonus d'élite (orbes) : +1 PV sur un soin réussi.
    if (r.amount > 0) r.amount += modSum(h, 'SORT_ONCE');
    const before = t.pv;
    t.pv = Math.min(t.stats.PV, t.pv + r.amount);
    s.healUsed[h.team] = true;
    track(s, h, 'healed', t.pv - before);
    grantXp(s, h, r.crits * XP_CRIT);
    if (t.pv > before) bonusXp(s, h, 'heal');
    s.lastEvent = { type: 'heal', heroId: h.id, targetId: t.id, ...r, healed: t.pv - before };
    if (t.pv > before) emit(s, { type: 'heal', heroId: t.id, amount: t.pv - before });
    log(s, `${h.nom} soigne ${t.nom} : +${t.pv - before} PV.`, 'heal', { heroId: h.id, targetId: t.id, action: 'heal', heal: { ...r, healed: t.pv - before, threshold: h.heal.threshold } });
  },

  SPEND_ORBS(s, { offer, heroId, stat }) {
    const team = s.currentPlayer, o = ORB_SHOP[offer];
    if (s.phase !== 'BATTLE') fail('Les orbes s\'échangent pendant le combat.');
    if (!o) fail('Échange inconnu.');
    if ((s.orbs[team] ?? 0) < o.cost) fail(`Il faut ${o.cost} orbes.`);
    const squad = teamHeroes(s, team).filter((h) => h.alive);
    const who = `Le joueur ${team}`;
    // Achat annoncé à l'interface : son d'achat (à la place des sons d'amélioration des bonus achetés).
    emit(s, { type: 'orbs', offer });
    if (offer === 'xp') {
      const h = getHero(s, heroId);
      if (!h || h.team !== team || !h.alive) fail('Choisissez un de vos héros en jeu.');
      s.orbs[team] -= o.cost;
      grantXp(s, h, 1, { orb: false });
      log(s, `${who} échange ${o.cost} orbes : +1 XP pour ${h.nom}.`, 'info', { heroId: h.id, action: 'orbs' });
      return;
    }
    if (offer === 'pe') {
      s.orbs[team] -= o.cost;
      s.pe[team] += 1;
      log(s, `${who} échange ${o.cost} orbes : +1 PE ce tour.`, 'info', { action: 'orbs' });
      return;
    }
    if (offer === 'bonus') {
      const v = o.choices[stat];
      if (!v) fail('Choisissez le bonus : ATT, DIST, TIR ou MOUV.');
      s.orbs[team] -= o.cost;
      for (const h of squad) {
        addMod(s, h, { stat, v, src: 'Orbes d\'équipe' });
        emit(s, { type: 'text', heroId: h.id, text: `+${v} ${stat}` });
      }
      log(s, `${who} échange ${o.cost} orbes : +${v} ${stat} pour toute l'équipe jusqu'à la fin du tour.`, 'info', { action: 'orbs' });
      return;
    }
    s.orbs[team] -= o.cost;
    for (const h of squad) {
      addMod(s, h, { stat: 'DMG_ONCE', v: 1, src: 'Orbes d\'élite' });
      addMod(s, h, { stat: 'SORT_ONCE', v: 1, src: 'Orbes d\'élite' });
      emit(s, { type: 'text', heroId: h.id, text: 'Élite !' });
    }
    log(s, `${who} échange ${o.cost} orbes : bonus d'élite pour toute l'équipe jusqu'à la fin du tour.`, 'info', { action: 'orbs' });
  },

  USE_SKILL(s, action, rng) {
    requireActive(s);
    castSkill(s, action, rng);
  },

  END_ACTIVATION(s) {
    const h = requireActive(s);
    log(s, `${h.nom} termine son activation.`);
    endActivation(s, h);
  },

  CLEANSE(s, { heroId, condition }) {
    if (s.phase !== 'CLEANUP') fail('La suppression de malus se fait en fin de tour.');
    const h = getHero(s, heroId);
    if (!h?.alive || !hasCondition(h, condition)) fail('Condition absente.');
    if (!CONDITIONS[condition]?.removable) fail(`${condition} ne peut pas être supprimée.`);
    if (s.pe[h.team] < 1) fail('Plus de PE disponibles.');
    s.pe[h.team] -= 1;
    h.conditions = h.conditions.filter((c) => c.nom !== condition);
    log(s, `${h.nom} se débarrasse de ${condition} (1 PE).`, 'condition');
  },

  /**
   * Éveil d'une compétence verrouillée, avec un point d'éveil du héros (rang autorisé par son palier d'XP).
   * Possible à tout moment de la partie.
   */
  AWAKEN(s, { heroId, index }) {
    if (!['BATTLE', 'CLEANUP'].includes(s.phase)) fail('L\'éveil se fait pendant la partie.');
    const h = getHero(s, heroId);
    if (!h?.alive) fail('Ce héros est hors de combat.');
    const comp = h.competences[index];
    if (!comp) fail('Compétence inconnue.');
    if (h.unlocked.includes(index)) fail(`${comp.nom} est déjà éveillée.`);
    const rank = skillRank(comp);
    // Le point le plus « petit » qui suffit (on garde les points de rang III pour les ultimes).
    const fit = h.awaken.map((max, i) => ({ max, i })).filter((p) => p.max >= rank).sort((a, b) => a.max - b.max)[0];
    if (!fit) fail(rank === 3 && h.awaken.length ? 'Le rang III demande un point du palier de 6 XP.' : 'Aucun point d\'éveil disponible pour ce rang.');
    h.awaken = h.awaken.filter((_, i) => i !== fit.i);
    awakenSkill(s, h, index);
  },

  END_TDJ(s) {
    if (s.phase !== 'CLEANUP') fail('Le tour n\'est pas terminé.');
    finishTdj(s);
  },
};

/**
 * Applique une action et renvoie le nouvel état. Ne modifie jamais `state`.
 * @throws {RuleError} si l'action est interdite par les règles.
 */
/** Éveille la compétence `index` : acquise (passive activée), annoncée à l'interface et au journal. */
function awakenSkill(s, h, index, { auto = false } = {}) {
  const comp = h.competences[index], rank = skillRank(comp);
  h.unlocked = [...h.unlocked, index].sort((a, b) => a - b);
  const passive = SKILL_DEFS[skillKey(h.nom, comp.nom)]?.passive;
  if (passive && !h.passives.includes(passive)) h.passives.push(passive);
  emit(s, { type: 'awaken', heroId: h.id, text: comp.nom, skill: index, auto });
  const how = auto ? ', seule compétence possible' : '';
  log(s, `${h.nom} éveille ${comp.nom} (rang ${RANK_LABEL[rank - 1]}${how}).`, 'awaken', { heroId: h.id, action: 'skill', skill: index });
}

/**
 * Pas de choix, pas de clic : un point d'éveil qui ne peut débloquer qu'une seule compétence (un seul rang II
 * verrouillé pour un point du palier de 3 XP, une dernière compétence pour un point de 6 XP) l'éveille tout seul.
 */
function settleAwakenings(s) {
  if (!['BATTLE', 'CLEANUP'].includes(s.phase)) return;
  for (const h of s.heroes) {
    if (!h.alive || !h.unlocked) continue;
    // Un point qui ne peut plus rien éveiller (plus de compétence verrouillée à sa portée) disparaît.
    if (h.awaken?.length) h.awaken = h.awaken.filter((max) => pointUsable(h, max));
    for (let again = true; again && h.awaken?.length;) {
      again = false;
      const locked = h.competences.map((_, i) => i).filter((i) => !h.unlocked.includes(i));
      for (const max of [...h.awaken].sort((a, b) => a - b)) {
        const fit = locked.filter((i) => skillRank(h.competences[i]) <= max);
        if (fit.length !== 1) continue;
        h.awaken = h.awaken.filter((_, i) => i !== h.awaken.indexOf(max));
        awakenSkill(s, h, fit[0], { auto: true });
        again = true;
        break;
      }
    }
  }
}

export function applyAction(state, action, rng = Math.random) {
  if (state.phase === 'END') fail('La partie est terminée.');
  const handler = handlers[action.type];
  if (!handler) fail(`Action inconnue : ${action.type}`);
  const s = structuredClone(state);
  s.lastEvent = null;
  s.events = [];
  handler(s, action, rng);
  // Un héros mis hors de combat pendant sa propre activation (piège, riposte…) la termine.
  const h = activeHero(s);
  if (s.phase === 'BATTLE' && h && !h.alive) endActivation(s, h);
  settleAwakenings(s);
  return s;
}
