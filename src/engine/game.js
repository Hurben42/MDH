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
 *  - Zones « rayon N » = carré N×N visé, sans déviation.
 */

import { roll, rollMany, resolveHeal, attackOdds } from './dice.js';
import { key, distance, diagDistance, reachableCells, safestPath, isValidPath, hasLineOfSight, isObstacle, inBounds } from './grid.js';
import { DEFAULT_MAP, arenaById, pickOtherArena, liftFloor, liftObstacles, liftZone, bisonBand, BISON_GATES, HAND_PAIRS } from './maps.js';
import { emptyScore, scoreAdd,
  TEAM_PE, HEAL_COST, OTHER, XP_CRIT, CONDITIONS, RuleError, fail, log, getHero, activeHero, teamHeroes,
  MINIONS, isPawn, minionsOf, syncPack, isFree,
  hasCondition, heroAt, effStat, baseStat, blockedCells, sightBlockers, isEngaged, inContact, enemiesOf, grantXp, breakEngagements,
  damage, healHero, freeAround, relocate, triggerPassive, syncLanterns, syncTotems, syncDoubles, doubleOf, swapDouble, bodiesOf, actFrom, addCondition, addMod, modSum, stickHoney, payToll, emit, hasPassive, track, STAT_FIELDS, bonusXp, castsMagic, rangedStat, critFace, MAX_CAC, onField,
  seasonOf, attackDist, critXp, SUMMER_PE, SPRING_MOUV, dotOf,
  chanceRoll,
  flushOut, defiedBy, seesInvisible, isImposing,
} from './core.js';
import { strike, attackDice, behindIce, iceDice, crateBonus, crateAuras, damageBonus, ignoresArmor, wingCells } from './combat.js';
export { wingCells };
export { wingZoneCells, wingsOpen } from './combat.js';
import { SKILL_DEFS, skillKey, innatePassives, factionSkillOf } from './skillDefs.js';
import { BIRD, birdParts, birdOf, isScribs } from './scribs.js';
import { elfSeasonOf, elementOf, isElf, isKawap, isDwarf, isGnome, hasForge, hasBench, gainCogs, forgeHeat, FORGE_MAX, QUENCH_ARMOR, BENCH, REPAIR_ARMOR, REFIT_PE, cogsOf } from './factions.js';
import { initInsecti, advanceInsecti, applyInsecti, shiftInsecti, hasHexapoda } from './hexapoda.js';
import { CRATE_TDJS, planCrates, dropCrates, openCrate, dropItem } from './crates.js';
import { quipuBefore, quipuAfter, quipuHappened } from './qomirs.js';
import { shadoBefore, shadoAfter, tagGreyLog, shadoNewTdj, expireShadows, leashAllows, leopardLeash, shadowDice } from './shado.js';
import { WANING_PE, moonOf, hiddenByNewMoon, syncStars, syncStarAura, sheltered, nearStar, isKosmo, shining, lensOf, heldByHole, NO_RETURN_DMG } from './kosmo.js';
import { initialUnlocked, skillRank, RANK_LABEL, pointUsable } from './ranks.js';
import { castSkill, afterMove, onActivationEnd, applyEffects, escapeTo, skillDef, usableAfterRun, smokeKeys, syncCorals, setFace, pendingBomb, bombReady, crateBlast, dropBombs } from './skills.js';

export {
  TEAM_PE, HEAL_COST, OTHER, CONDITIONS, RuleError, getHero, activeHero, teamHeroes, hasCondition, heroAt,
  effStat, baseStat, blockedCells, addCondition, isObstacle, castsMagic, rangedStat, seasonOf, attackDist, dotOf,
};
export { SEASONS } from './core.js';
export { BIRD, birdParts, birdOf, isScribs };
export { CRATE_TDJS, CRATE_NAME as SUPPLY_NAME, ITEMS, itemById, FAMILLE, openableCrates, cratesOf, crateAt, CRATE_OPEN_COST } from './crates.js';
export { INSECTI, insectiParts, insectiOf, insectiNext, insectiShiftOptions, isHexapoda } from './hexapoda.js';
export { MOON, moonParts, WANING_PE, moonOf, starsOf, starLinks, isKosmo, STAR_AURA, STAR_AURA_NAME, starTiers, starZoneCells } from './kosmo.js';
export { XP_CRIT, XP_KILL } from './core.js';
export { bubblesOf } from './core.js';
export {
  skillDef, skillBlocker, skillExhaustedBy, skillTargets, skillRangeCells, areaCells, clipToRange, kosmoPreview, moveTargetCells, drainAllyTargets, escapeCells, escapeArea, totemStanding, crateStanding, detonableCrates, pendingBomb, bombReady, lootChoices, lootOptions, lootHero, rainCells,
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
  // Compétence de faction (Courant marin, Plaque de givre, Sprit gardien) : à la suite de celles de sa carte.
  const extra = factionSkillOf(raw);
  const competences = extra ? [...(raw.competences ?? []), extra] : raw.competences ?? [];
  const unlocked = initialUnlocked(competences);
  return {
    id: `${team}:${raw.nom}`,
    nom: raw.nom,
    faction: raw.faction,
    role: raw.role ?? null,
    // Taille : 'imposant' bloque les lignes de vue comme un pilier (sightBlockers, core.js) ; sinon 'normal'.
    taille: raw.taille ?? 'normal',
    team,
    isCaptain: s.PE === 5,
    // `lanceSorts` sur la carte : un héros d'un autre rôle qui attaque à distance par ses sorts (Hotaru).
    isMage: raw.role === 'Mage' || !!raw.lanceSorts,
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
      ...innatePassives(raw).map((p) => p.id),
    ],
    unlocked, // index des compétences éveillées (utilisables)
    // Batterie (Ohma) : la besace commence la partie avec un 6.
    ...(competences.some((c) => c.nom === 'Batterie') ? { battery: [6] } : {}),
    xpTiers: raw.paliersXp ?? null, // paliers d'XP propres au héros (Elyth : 4, 7, 10), sinon ceux de tous
    awaken: [], // points d'éveil en attente : rang maximal que chacun peut débloquer
    mastery: false,
    pv: s.PV,
    arm,
    x: null, y: null,
    placed: false,
    alive: true,
    xp: 0,
    conditions: [], // { nom, turns? }
    condCount: {}, // entraves déjà subies : { [nom]: n } — résistant à partir de COND_RESIST_AFTER (core.js)
    engagedWith: [], // ids des héros avec qui il est au CàC
    mods: [], // bonus/malus temporaires { stat, v, scope, until, src }
    nextAttack: null, // bonus préparé pour la prochaine attaque
    stance: null, // posture choisie pour cette activation : { index, variant } (Tranchoir courroucé)
    escape: null, // fuite en attente de sa case d'arrivée : { index, range, max, disengaged } (Poudre d'escampette)
    invisible: false,
    // Shado : un chat gris pour l'adversaire tant qu'il ne s'est pas montré (shado.js).
    ...(raw.faction === 'shado' ? { grey: true } : {}),
    passiveUsed: [], // passives déclenchées ce TDJ
    skillsUsed: [], // compétences utilisées pendant l'activation
    bonusMove: 0,
    lastSkill: null,
    // Remis à zéro à chaque TDJ :
    activated: false, moved: false, leapt: false, struck: null, ran: false, attacked: false, peSpent: 0, runRange: null,
  };
}

export function createGame({ teamA, teamB, map = DEFAULT_MAP, seed = Math.floor(Math.random() * 0x100000000), orbChance = null, initiative = null, firstPlayer = null }) {
  const s = {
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
    seed, // graine de la partie : tirages du plateau (cases à orbes) et, avec `actionRng`, dés de chaque action
    seq: 0, // nombre d'actions appliquées depuis le début (une action refusée ne compte pas)
    orbChance, // chance d'apparition par case à orbes, si elle diffère de ORB_SPAWN.chance (essais : `?orbes` dans l'adresse)
    banners: {}, // bannières des arènes qui ont des bases : { [équipe]: { team, x, y, state, carrier, heldBy } }
    groundOrbs: [], // orbes posées sur le plateau pour le TDJ en cours : { x, y, n }
    healUsed: { A: false, B: false },
    orbHeroes: [], // héros ayant déjà généré une orbe pendant l'activation en cours
    bonusXp: [], // XP de bonus déjà gagnée pendant l'activation en cours (« héros:type »)
    activations: [], // ordre des activations terminées pendant le TDJ en cours
    traps: [], // pièges posés { team, owner, name, cells, effects }
    bombs: [], // zones marquées par le Bombardement de Zefyn { team, owner, name, cells, effects }, jusqu'à sa prochaine activation
    glyphs: [], // sceaux au sol (Sceau de lumière) { team, owner, name, cells, heal, until }
    smokes: [], // fumées de Fenka { team, owner, name, cells }, jusqu'à la fin du tour de jeu
    winner: null,
    endReason: null, // 'ko' (une équipe à terre) ou 'points' (fin du dernier tour)
    score: { A: emptyScore(), B: emptyScore() }, // compteurs du score (scoreBoard)
    lastEvent: null,
    events: [], // évènements de la dernière action (pour l'affichage)
    log: [],
    roundStats: {}, // { [tdj]: { [heroId]: { dealt, taken, armor, healed, kills, ko, pe, skills, xp } } }
  };
  // Initiative jouée avant la partie (écran de sélection : factions, initiative, puis choix des héros) : le jet et le
  // choix sont repris tels quels, la partie s'ouvre au placement.
  if (initiative && firstPlayer) {
    Object.assign(s, { initiative, firstPlayer, currentPlayer: firstPlayer, phase: 'PLACEMENT' });
    log(s, `Initiative : A ${initiative.A.join('+')} / B ${initiative.B.join('+')}. Le joueur ${firstPlayer} commence et place le premier héros.`);
  }
  return s;
}

// ---------------------------------------------------------------------------
// Sélecteurs
// ---------------------------------------------------------------------------

/** Coût en PE d'une attaque de base (corps à corps, tir ou attaque magique). */
export const ATTACK_COST = 1;
/** Coût en PE du tir ou de l'attaque magique du héros (1 PE, sauf exception : Alfred, 2 PE). */
export const rangedCost = (h) => h.rangedCost ?? ATTACK_COST;

/** Plus de plafond par héros : seule la réserve de l'équipe compte (et la course bloque). */
/** Héros imposant : casser une dune voisine coûte 1 PE, une fois par tour de jeu. */
export const DUNE_BREAK_COST = 1;
/** Dunes ennemies que le héros actif (imposant) peut casser maintenant : [{ x, y }]. */
export function breakableDunes(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || !isImposing(h) || h.duneBreakTdj === s.tdj || !canSpend(s, h, DUNE_BREAK_COST)) return [];
  return s.map.obstacles.filter((o) => o.kind === 'dune' && o.team !== h.team && bodiesOf(s, h).some((b) => diagDistance(b, o) <= 1)).map((o) => ({ x: o.x, y: o.y }));
}

export function canSpend(s, h, n) {
  return !h.ran && s.pe[h.team] >= n;
}

const isActive = (s, h) => s.phase === 'BATTLE' && h && h.id === s.activeHeroId;

// --- Posture : la compétence à variantes qu'un héros choisit au début de son activation (Tranchoir courroucé) ------
/** Compétence de posture du héros, éveillée : son n° dans sa carte, ou -1. */
export function stanceSkill(h) {
  return h.competences.findIndex((c, i) => SKILL_DEFS[skillKey(h.nom, c.nom)]?.stance && (!h.unlocked || h.unlocked.includes(i)));
}
/** Le héros actif doit-il encore choisir sa posture ? Tant que oui, il ne peut rien faire d'autre. */
export function stancePending(s, h = activeHero(s)) {
  return isActive(s, h) && !h.stance && !h.attacked && stanceSkill(h) >= 0;
}
/** Posture choisie par le héros pour cette activation : { index, variant, nom, label, detail, ...effets } ou null. */
export function heroStance(h) {
  if (!h?.stance) return null;
  const comp = h.competences[h.stance.index];
  const v = SKILL_DEFS[skillKey(h.nom, comp.nom)].variants[h.stance.variant];
  return { ...h.stance, nom: comp.nom, label: v.label, detail: v.detail, ...v.stance };
}
/** Ce que la posture change à l'attaque au corps à corps : son coût en PE et ses dés. */
// Crépuscule (Elyth) : sa prochaine attaque de base du tour de jeu est gratuite (`duskFree`).
const meleeCost = (h) => (h.duskFree ? 0 : heroStance(h)?.cost ?? ATTACK_COST);
const meleeStrike = (h) => { const st = heroStance(h); return { kind: 'melee', dice: st?.dice, extraDice: st?.extraDice ?? 0 }; };
/** Pas spectral (Alfred) : se téléporte au lieu de marcher, même engagé au corps à corps. */
// Le porteur de la bannière ne peut que marcher : ni téléportation ni vol tant qu'il la porte (`h.banner`).
// Esprit du vent (Nahuk) : la même téléportation, le temps de son activation (`h.windWalk`).
export const teleports = (h) => (!!h?.passives?.includes('pasSpectral') || !!h?.windWalk) && !h.banner;
/** Ailes du démon (Flink) : il vole par-dessus héros et obstacles, mais reste soumis à l'engagement. */
// Vol stationnaire (Shinzu) : le même vol, le temps de son activation (`h.flying`).
// Nuage d'orage (Wakinya), Vol de la reine (Mitsuki) : le même vol, en permanence.
export const flies = (h) => (!!h?.passives?.includes('ailesDuDemon') || !!h?.passives?.includes('nuageDorage') || !!h?.passives?.includes('volDeLaReine') || !!h?.passives?.includes('volCourt') || !!h?.flying) && !h.banner;
/**
 * Déplacement gratuit accordé par une compétence (Tir multiple, Pas feutré, Fumigène) : après avoir bougé, ou
 * avant s'il est engagé (il quitte alors le corps à corps sans riposte ni PE).
 */
const onBonusMove = (h) => h.bonusMove > 0 && (h.moved || isEngaged(h));
/** Déplacement en un seul « pas », sans chemin au sol : téléportation ou vol. */
const hops = (h) => teleports(h) || flies(h);
// Écholocation (Tavaké) : les ennemis invisibles à 3 cases ou moins restent visables.
const canTarget = (h, t) => t.team === h.team || !t.invisible || seesInvisible(h, t);

/**
 * Le corps qui se déplace pendant l'activation : le héros actif, ou son double (Wyrn) quand le joueur l'a choisi
 * (action SELECT_BODY). Les deux corps marchent chacun de leur côté ; ils n'ont qu'une attaque pour deux.
 */
export function mover(s) {
  const h = activeHero(s);
  return (h?.moveBody === 'double' && doubleOf(s, h)) || h;
}
/** Le double de `h` peut-il encore marcher pendant cette activation ? */
const doubleCanWalk = (s, h) => { const d = doubleOf(s, h); return !!d && !d.moved && effStat(d, 'MOUV') > 0; };

/** Résumé de ce que le héros actif peut faire (pour les boutons de l'interface). */
export function heroOptions(s, heroId = s.activeHeroId) {
  const h = getHero(s, heroId);
  if (!isActive(s, h)) return null;
  const free = !h.moved && (!isEngaged(h) || teleports(h));
  // Posture à choisir d'abord, ou fuite à terminer : aucune autre action n'est proposée.
  if (stancePending(s, h) || h.escape) {
    return {
      stancePending: stancePending(s, h), escape: h.escape,
      walk: false, run: false, disengage: false, melee: false, ranged: false, heal: false,
      attackPe: false, rangedPe: false, rangedCost: rangedCost(h), meleeCost: meleeCost(h), engaged: isEngaged(h),
      peLeft: peLeft(s, h), mouvLeft: effStat(h, 'MOUV'),
    };
  }
  return {
    stance: heroStance(h), meleeCost: meleeCost(h),
    walk: (free && (h.runRange ?? effStat(h, 'MOUV')) > 0) || onBonusMove(h) || doubleCanWalk(s, h),
    moveBody: doubleOf(s, h) ? (h.moveBody === 'double' ? 'double' : 'real') : null,
    run: free && !teleports(h) && !hasPassive(h, 'sansCourse') && !h.ran && effStat(h, 'MOUV') > 0 && canSpend(s, h, 1),
    disengage: !teleports(h) && isEngaged(h) && !h.moved && !heldBack(s, h) && canSpend(s, h, disengageCost(h)),
    disengageCost: disengageCost(h),
    melee: !h.attacked && canSpend(s, h, meleeCost(h)) && meleeTargets(s).length > 0,
    ranged: !h.attacked && canSpend(s, h, rangedCost(h)) && rangedTargets(s).length > 0,
    attackPe: canSpend(s, h, meleeCost(h)),
    rangedPe: canSpend(s, h, rangedCost(h)),
    rangedCost: rangedCost(h),
    // Lentille (Wezen) active pour ce héros : son tir ou sa magie se mesure aussi depuis le trou noir allié.
    lens: !!lensFor(s, h),
    // Les deux façons de tirer : avec sa propre vue, ou par le trou noir (Tir courbe, Sort courbe).
    rangedSelf: !h.attacked && canSpend(s, h, rangedCost(h)) && rangedTargets(s, 'self').length > 0,
    rangedLens: !h.attacked && canSpend(s, h, rangedCost(h)) && rangedTargets(s, 'lens').length > 0,
    // Soin : un geste de soutien, permis même après une course (comme les compétences de soutien).
    heal: !!h.heal && !s.healUsed[h.team] && s.pe[h.team] >= HEAL_COST && healTargets(s).length > 0,
    engaged: isEngaged(h),
    peLeft: peLeft(s, h),
    mouvLeft: onBonusMove(h) ? h.bonusMove : h.moved ? 0 : (h.runRange ?? effStat(h, 'MOUV')),
  };
}

/** PE encore dépensables par `h` : après une course, seulement s'il lui reste une compétence de soutien permise. */
function peLeft(s, h) {
  if (!h.ran) return s.pe[h.team];
  return h.competences.some((_, i) => usableAfterRun(skillDef(h, i))) ? s.pe[h.team] : 0;
}

/** Étreinte des branches (Vivécorce) : retenu au corps à corps par celui qui l'enlace, encore engagé avec lui. */
export const heldBack = (s, h) => !!h.heldBy && h.engagedWith.includes(h.heldBy) && !!getHero(s, h.heldBy)?.alive;

/** Coulée : pourquoi `h` ne peut pas tremper maintenant, ou null. */
export function quenchBlocker(s, h) {
  if (!isDwarf(h) || !hasPassive(h, 'forge')) return 'Seul un Nain peut tremper.';
  if (forgeHeat(s, h.team) < FORGE_MAX) return `Il faut ${FORGE_MAX} de chaleur (${forgeHeat(s, h.team)}).`;
  if (h.moved || h.attacked || h.peSpent > 0 || h.skillsUsed.length || h.runRange) return 'Seulement au début de son activation.';
  return null;
}
/** Réparation : le Gnome lui-même et les Gnomes alliés au contact. */
export const repairTargets = (s, h) => onField(s).filter((o) => o.team === h.team && isGnome(o) && !isPawn(o) && diagDistance(o, h) <= 1);
/** L'Établi : pourquoi `h` ne peut pas faire cette dépense, ou null. */
export function benchBlocker(s, h, use) {
  const b = BENCH.find((x) => x.id === use);
  if (!b) return 'Dépense inconnue.';
  if (!isGnome(h) || !hasPassive(h, 'etabli')) return 'Seul un Gnome se sert de l\'Établi.';
  if (h.benchUsed) return 'Une seule dépense par activation.';
  if (cogsOf(s, h.team) < b.cogs) return `Il faut ${b.cogs} rouage${b.cogs > 1 ? 's' : ''} (${cogsOf(s, h.team)}).`;
  if (use === 'surregime' && h.overdrive) return 'Surrégime déjà engagé.';
  return null;
}

/** Coût en PE du désengagement : gratuit pour Blac (Feuille volante). */
// Envol (Insecti-cycle des Hexapoda) : gratuit aussi.
export const disengageCost = (h) => (hasPassive(h, 'feuilleVolante') || h.cycle === 'envol' || h.elfSeason === 'ete' ? 0 : 1);

/** Nombre de pas que le héros actif peut encore faire (0 s'il ne peut pas bouger). */
export function moveBudget(s) {
  const h = mover(s), cases = rawMoveBudget(s);
  // Le poids de la bannière : son porteur ne fait jamais plus de BANNER_MAX_MOVE cases d'un coup.
  return h?.banner ? Math.min(cases, BANNER_MAX_MOVE) : cases;
}
function rawMoveBudget(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || stancePending(s, h) || h.escape) return 0;
  // Double de Wyrn : sa propre marche (MOUV), une fois par activation, jamais retenu au corps à corps.
  const body = mover(s);
  if (body !== h) return body.moved ? 0 : effStat(body, 'MOUV');
  // Déplacement gratuit accordé par une compétence (ex. Tir multiple), même après avoir bougé.
  if (onBonusMove(h)) return h.bonusMove;
  if (h.moved || (isEngaged(h) && !teleports(h))) return 0;
  return h.runRange ?? effStat(h, 'MOUV');
}

/**
 * Ennemis invisibles que le camp de `h` ne perçoit pas (ni Écholocation ni Oreilles dressées à portée) : leur case
 * lui paraît libre. S'il y marche ou s'y téléporte, il bute dessus (voir bumpInto).
 */
const unseenFoes = (s, h) => s.heroes.filter((e) => e.alive && e.placed && e.invisible && e.team !== h.team
  && !s.heroes.some((v) => v.team === h.team && v.alive && v.placed && seesInvisible(v, e)));
/**
 * Marche ou téléportation qui croise un ennemi invisible non perçu : le héros s'arrête juste avant lui et le débusque.
 * Renvoie le chemin réellement parcouru (vide s'il butait dès le premier pas).
 */
function bumpInto(s, h, path) {
  const foes = unseenFoes(s, h);
  // Nacelle (Zefyn) : il passe au-dessus des héros, il ne bute que sur celui qui occupe sa case d'arrivée.
  const over = hovers(h);
  const i = path.findIndex((c, j) => (!over || j === path.length - 1) && foes.some((e) => e.x === c.x && e.y === c.y));
  if (i < 0) return path;
  const foe = foes.find((e) => e.x === path[i].x && e.y === path[i].y);
  // On ne s'arrête pas sur une case qui ne fait que se traverser (fosse alliée, fumée…).
  const through = passThrough(s, h);
  let stop = i;
  while (stop > 0 && through.includes(key(path[stop - 1].x, path[stop - 1].y))) stop--;
  log(s, `${h.nom} bute sur ${foe.nom}, qui était invisible.`, 'info', { heroId: h.id, targetId: foe.id });
  flushOut(s, foe);
  return path.slice(0, stop);
}

/** Cases de téléportation : toute case libre à `max` cases ou moins (distance de déplacement), par-dessus tout. */
function teleportCells(s, h, max) {
  const blocked = blockedCells(s, h.id);
  unseenFoes(s, h).forEach((e) => blocked.delete(key(e.x, e.y)));
  const cells = new Map();
  for (let x = Math.max(0, h.x - max); x <= Math.min(s.map.width - 1, h.x + max); x++) {
    for (let y = Math.max(0, h.y - max); y <= Math.min(s.map.height - 1, h.y + max); y++) {
      const d = distance(h, { x, y });
      if (d === 0 || d > max || blocked.has(key(x, y))) continue;
      // Esprit du vent (Nahuk) : jamais à 2 cases ou moins d'un ennemi.
      if (h.windWalk && enemiesOf(s, h).some((e) => diagDistance(e, { x, y }) <= 2)) continue;
      cells.set(key(x, y), { x, y, dist: d, prev: null });
    }
  }
  return cells;
}

/**
 * Fosses que `h` traverse à pied, sans pouvoir s'y arrêter : celles creusées par Oktav ou par un allié (les Nécros
 * connaissent leurs fosses). Les ennemis, eux, les contournent.
 */
const ownPits = (s, h) => s.map.obstacles
  .filter((o) => o.pit && (o.owner === h.id || (o.team ?? getHero(s, o.owner)?.team) === h.team))
  .map((o) => key(o.x, o.y));
/** Nacelle (Zefyn) : son ballon passe par-dessus les décors bas et les héros. Avec la bannière, il marche. */
export const hovers = (h) => !!h?.passives?.includes('nacelle') && !h.banner;
const overflown = (s, h) => (hovers(h)
  ? [...s.map.obstacles.filter((o) => o.low), ...s.heroes.filter((o) => o.alive && o.placed && o.id !== h.id)].map((o) => key(o.x, o.y))
  : []);
/**
 * Cases que `h` traverse sans s'y arrêter : ses fosses (et celles de ses alliés), ses stalagmites (Ymir), et le décor
 * de sa fumée (Fenka).
 */
function passThrough(s, h) {
  const spikes = s.map.obstacles.filter((o) => o.passOwner && o.owner === h.id).map((o) => key(o.x, o.y));
  const smoke = [...smokeKeys(s, h)].filter((k) => s.map.obstacles.some((o) => key(o.x, o.y) === k));
  // Cortège (Félix) : il passe à travers ses invocations, et elles à travers lui et entre elles.
  const master = h.minion ? h.ownerId : h.id;
  const cortege = s.heroes.filter((o) => o.alive && o.placed && o.id !== h.id && (o.id === master || (o.minion && o.ownerId === master))).map((o) => key(o.x, o.y));
  return [...ownPits(s, h), ...spikes, ...smoke, ...overflown(s, h), ...cortege];
}
/** Cases qui arrêtent la marche de `h` : décor et héros, moins ce qu'il traverse. */
function walkBlocked(s, h) {
  const blocked = blockedCells(s, h.id);
  passThrough(s, h).forEach((k) => blocked.delete(k));
  // L'ennemi invisible qu'on ne perçoit pas ne ferme pas sa case : on la croit libre.
  unseenFoes(s, h).forEach((e) => blocked.delete(key(e.x, e.y)));
  return blocked;
}

/** Cases où le héros actif peut se déplacer (Map clé -> nœud). */
export function moveOptions(s) {
  const h = mover(s);
  const max = moveBudget(s);
  if (max <= 0) return new Map();
  // Point de non-retour (Wezen) : retenu par un trou noir ennemi, il ne se déplace plus que dans son carré de 3 × 3.
  const hole = heldByHole(s, h);
  const held = (cells) => {
    if (hole) for (const k of [...cells.keys()]) { const [x, y] = k.split(',').map(Number); if (Math.max(Math.abs(x - hole.x), Math.abs(y - hole.y)) > 1) cells.delete(k); }
    // Regard du léopard (Palang) : il ne sort pas de l'allonge du léopard qui l'a attaqué.
    if (leopardLeash(s, h)) for (const k of [...cells.keys()]) { const [x, y] = k.split(',').map(Number); if (!leashAllows(s, h, { x, y })) cells.delete(k); }
    return cells;
  };
  if (hops(h)) return held(teleportCells(s, h, max));
  const cells = reachableCells(s.map, h, max, walkBlocked(s, h));
  passThrough(s, h).forEach((k) => cells.delete(k));
  return held(cells);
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
  const h = mover(s);
  const max = moveBudget(s);
  if (!h || max <= 0) return [];
  // Téléportation : un seul « pas », la case d'arrivée.
  if (hops(h)) return moveOptions(s).has(key(x, y)) ? [{ x, y }] : [];
  // On ne s'arrête pas sur une case qui ne fait que se traverser (fosse alliée, décor ou héros survolé…).
  if (passThrough(s, h).includes(key(x, y))) return [];
  const blocked = walkBlocked(s, h);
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
  const h = mover(s);
  const max = moveBudget(s);
  if (!h || max <= 0 || !cell) return trail;
  if (cell.x === h.x && cell.y === h.y) return [];
  if (hops(h)) return movePath(s, cell.x, cell.y);
  const i = trail.findIndex((c) => c.x === cell.x && c.y === cell.y);
  if (i >= 0) return trail.slice(0, i + 1);
  const blocked = walkBlocked(s, h);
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

/** Le coup d'une attaque au corps à corps (action MELEE), une fois la cible validée et l'aveuglement passé. */
function meleeBlow(s, h, t, stance, blind, rng) {
  const splash = hasPassive(h, 'frappeDuSol') ? meleeTargets(s).filter((e) => e.id !== t.id) : [];
  spend(s, h, meleeCost(h));
  delete h.duskFree;
  h.attacked = true;
  // Roulement final (Komoh) : cette attaque ne compte pas, il pourra frapper encore une fois au corps à corps.
  if (h.extraMelee) { delete h.extraMelee; h.attacked = false; }
  // Frappe du sol (Vanatü) : les autres ennemis à son allonge sont frappés aussi, chacun avec son jet ;
  // la cible choisie passe en dernier, c'est son jet que les dés montrent.
  if (splash.length) {
    emit(s, { type: 'area', cells: [t, ...splash].map(({ x, y }) => ({ x, y })), heroId: h.id, name: 'Frappe du sol' });
    splash.forEach((e) => { if (h.alive && e.alive) strike(s, h, e, { ...meleeStrike(h), label: '(Frappe du sol)', consumeNext: false }, rng); });
  }
  const result = strike(s, h, t, { ...meleeStrike(h), blind, basic: true }, rng);
  if (stance?.onHit && result?.damage > 0 && t.alive) {
    log(s, `${stance.nom} : ${stance.label} pour ${t.nom}.`, 'skill', { heroId: h.id, targetId: t.id });
    applyEffects(s, h, t, stance.onHit, rng);
  }
  if (h.alive && t.alive && diagDistance(h, t) <= effStat(h, 'CAC')) {
    if (!h.engagedWith.includes(t.id)) h.engagedWith.push(t.id);
    if (!t.engagedWith.includes(h.id)) t.engagedWith.push(h.id);
  }
}

/** Le coup d'une invocation : ses dés d'attaque, sans PE ; elle et sa cible se retrouvent au corps à corps. */
function minionStrike(s, m, t, rng) {
  m.hitTdj = s.tdj;
  // Retenu sur son maître : une invocation du même genre appelée plus tard ce tour de jeu ne frappera pas (spawnMinion).
  const owner = getHero(s, m.ownerId);
  if (owner) owner.minionHit = { ...owner.minionHit, [m.minion]: s.tdj };
  syncPack(s, { id: m.ownerId }, m.minion);
  strike(s, m, t, { kind: 'melee', label: `(${m.nom})` }, rng);
  if (m.alive && t.alive) {
    if (!m.engagedWith.includes(t.id)) m.engagedWith.push(t.id);
    if (!t.engagedWith.includes(m.id)) t.engagedWith.push(m.id);
  }
}

// Après une course, plus d'attaque, même gratuite : ni au corps à corps, ni au tir.
export function meleeTargets(s) {
  const h = activeHero(s);
  // Sans arme (Blac) : aucune attaque au corps à corps.
  // Sagaie (Dzata) : sa lance est au sol, pas d'attaque au corps à corps avant de l'avoir ramassée.
  if (!isActive(s, h) || h.attacked || h.ran || stancePending(s, h) || h.escape || hasPassive(h, 'sansArme') || h.spearAt) return [];
  // Défi (Bogo) : défié, il ne peut frapper au corps à corps que Bogo.
  const rival = defiedBy(s, h);
  // Double de Wyrn : il frappe aussi les ennemis à l'allonge de son double.
  return enemiesOf(s, h).filter((e) => canTarget(h, e) && (!rival || e.id === rival.id) && (meleeOrigin(s, h, e) || inContact(h, e)));
}

/** L'invocation `id` peut-elle encore agir ? Pendant l'activation de son maître seulement. */
const minionReady = (s, id) => {
  const m = getHero(s, id), h = activeHero(s);
  return m?.minion && m.alive && isActive(s, h) && m.ownerId === h.id ? m : null;
};
/** Ennemis que l'invocation `id` peut frapper : à son contact, une attaque par tour de jeu. */
export function minionTargets(s, id) {
  const m = minionReady(s, id);
  if (!m || m.hitTdj === s.tdj) return [];
  return enemiesOf(s, m).filter((e) => canTarget(m, e) && diagDistance(m, e) <= (m.stats.CAC || 1));
}
/**
 * Cases où l'on peut replacer l'invocation `id`, une fois par tour de jeu : une case libre autour de Félix (`place`),
 * ou, pour le Charnier, une marche de sa MOUV (pas s'il est engagé).
 */
export function minionMoveCells(s, id) {
  const m = minionReady(s, id);
  if (!m || m.movedTdj === s.tdj || hasCondition(m, 'Immobilisation')) return [];
  const d = MINIONS[m.minion], h = getHero(s, m.ownerId);
  if (d.place) {
    const cells = [];
    for (let x = h.x - d.place; x <= h.x + d.place; x++) for (let y = h.y - d.place; y <= h.y + d.place; y++) if (isFree(s, x, y)) cells.push({ x, y });
    return cells;
  }
  if (isEngaged(m)) return [];
  const cells = reachableCells(s.map, m, effStat(m, 'MOUV'), walkBlocked(s, m));
  passThrough(s, m).forEach((k) => cells.delete(k));
  return [...cells.values()].map(({ x, y }) => ({ x, y }));
}
/** Les invocations tenues en laisse rejoignent Félix s'il s'est éloigné ; les dés d'éclatement sont jetés. */
function settleMinions(s, rng) {
  for (const b of s.minionBursts ?? []) {
    const owner = getHero(s, b.ownerId);
    if (!owner?.alive) continue;
    if (chanceRoll(s, owner, { passive: `${b.nom} éclate`, need: b.need, ok: '-1 PV', ko: 'Indemne' }, rng).success) {
      log(s, `${b.nom} éclate : ${owner.nom} perd 1 PV.`, 'skill', { heroId: owner.id });
      damage(s, owner, 1, 0, null);
    }
  }
  delete s.minionBursts;
  for (const m of s.heroes) {
    const leash = m.minion && m.alive && MINIONS[m.minion].leash, h = leash && getHero(s, m.ownerId);
    if (!h?.alive || diagDistance(m, h) <= leash) continue;
    const spots = [];
    for (let x = h.x - leash; x <= h.x + leash; x++) for (let y = h.y - leash; y <= h.y + leash; y++) if (isFree(s, x, y)) spots.push({ x, y });
    spots.sort((a, b) => diagDistance(a, m) - diagDistance(b, m) || diagDistance(a, h) - diagDistance(b, h));
    if (spots[0]) relocate(s, m, spots[0].x, spots[0].y, 'walk');
  }
  // Les invocations tombées quittent le plateau à l'action suivante (l'écran a le temps de les voir tomber).
}

/** Le corps (le héros, ou son double) d'où `h` atteint `e` au corps à corps, le héros d'abord ; null si aucun. */
export function meleeOrigin(s, h, e) {
  // L'allonge compte toutes les cases autour du héros, diagonales comprises (CàC 1 = les 8 cases voisines).
  return bodiesOf(s, h).find((b) => diagDistance(b, e) <= effStat(h, 'CAC')) ?? (inContact(h, e) ? h : null);
}

/** `via` : 'self' (depuis le héros seulement), 'lens' (depuis le trou noir de la Lentille seulement) ou les deux par défaut. */
export function rangedTargets(s, via = 'any') {
  const h = activeHero(s);
  // Engagé au corps à corps : ni tir ni attaque magique, seulement le CàC (ou se désengager).
  if (!isActive(s, h) || h.attacked || h.ran || isEngaged(h) || h.escape) return [];
  // Pas d'attaque à distance sans DIST (portée) ni dés : TIR pour les tireurs, SORT pour l'attaque magique des
  // mages. La DIST seule ne sert qu'aux compétences et aux soins.
  const dist = attackDist(s, h);
  if (dist <= 0 || effStat(h, rangedStat(h)) <= 0) return [];
  // Les héros gênent le tir, pas l'attaque magique.
  // Nuage d'orage (Wakinya) : il voit par-dessus les héros et le décor.
  const blockers = hasPassive(h, 'nuageDorage') ? new Set() : sightBlockers(s, { heroes: !castsMagic(h) });
  // Ligne de mire (Amanda) : pas de tir sur un ennemi à 2 cases ou moins.
  const tooClose = (e) => hasPassive(h, 'ligneDeMire') && diagDistance(h, e) <= 2;
  // Nouvelle lune : un Kosmo ne peut pas être visé à plus de 4 cases.
  // Lentille (Wezen) : ce tour de jeu, un Kosmo mesure aussi sa portée et sa ligne de vue depuis le trou noir allié.
  const lens = lensFor(s, h), from = via === 'self' ? [h] : via === 'lens' ? (lens ? [lens] : []) : lens ? [h, lens] : [h];
  return enemiesOf(s, h).filter((e) => canTarget(h, e) && !tooClose(e) && !hiddenByNewMoon(s, h, e)
    && from.some((o) => diagDistance(o, e) <= dist && hasLineOfSight(o, e, blockers)));
}

/** Lentille (Wezen) : le trou noir allié d'où le Kosmo `h` peut aussi mesurer son tir ou sa magie ce tour, ou null. */
export const lensFor = (s, h) => (h && isKosmo(h) ? lensOf(s, h.team) : null);


/**
 * Dunes (Séí) que le héros actif peut attaquer : [{ x, y, kind: 'melee' | 'ranged' }]. Au corps à corps à son
 * allonge ; à distance à sa portée, en vue, s'il n'est pas engagé.
 */
export function duneTargets(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || h.attacked || h.ran || stancePending(s, h) || h.escape) return [];
  const dist = attackDist(s, h), shoots = !isEngaged(h) && dist > 0 && effStat(h, rangedStat(h)) > 0;
  const blockers = sightBlockers(s, { heroes: !castsMagic(h) });
  // Une dune (Séí) ou un totem (Kaliana) ne s'attaque que par l'adversaire : son camp ne l'abat pas par mégarde.
  return s.map.obstacles.filter((o) => o.dune && o.team !== h.team).map((o) => {
    if (bodiesOf(s, h).some((b) => diagDistance(b, o) <= effStat(h, 'CAC')) && effStat(h, 'ATT') > 0 && canSpend(s, h, meleeCost(h))) return { x: o.x, y: o.y, kind: 'melee' };
    // La caisse de Zefyn ne se brise qu'au corps à corps.
    if (o.crate) return null;
    if (shoots && diagDistance(h, o) <= dist && hasLineOfSight(h, o, blockers) && canSpend(s, h, rangedCost(h))) return { x: o.x, y: o.y, kind: 'ranged' };
    return null;
  }).filter(Boolean);
}

export function healTargets(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || !h.heal || s.healUsed[h.team]) return [];
  // Un soin passe par-dessus les héros (des deux camps) : seul le décor coupe la vue.
  const blockers = sightBlockers(s, { heroes: false });
  return s.heroes.filter((a) => a.alive && a.placed && a.team === h.team
    && diagDistance(h, a) <= effStat(h, 'DIST') && hasLineOfSight(h, a, blockers));
}

/**
 * Cases de portée du héros actif pour une action ('melee' | 'ranged' | 'heal'),
 * avec l'indication de ligne de vue (affichage façon « portée de sort »).
 */
export function actionRangeCells(s, kind, via = 'any') {
  const h = activeHero(s);
  if (!isActive(s, h)) return [];
  const r = kind === 'melee' ? effStat(h, 'CAC') : kind === 'ranged' ? attackDist(s, h) : effStat(h, 'DIST');
  // Seul le tir est gêné par les héros (ni le soin, ni l'attaque magique).
  const blockers = kind !== 'melee' && hasPassive(h, 'nuageDorage') ? new Set() : sightBlockers(s, { heroes: kind === 'melee' || (kind === 'ranged' && !castsMagic(h)) });
  const cells = [];
  const at = new Map();
  // Double de Wyrn : la portée s'étend aussi autour de son double (une case vue d'un des deux corps est en vue).
  // Lentille (Wezen) : la portée d'un Kosmo s'étend aussi autour du trou noir allié (cases marquées `lens`).
  const lens = kind === 'ranged' && via !== 'self' ? lensFor(s, h) : null;
  for (const b of kind === 'heal' ? [h] : lens ? (via === 'lens' ? [lens] : [...bodiesOf(s, h), lens]) : bodiesOf(s, h)) {
    for (let x = Math.max(0, b.x - r); x <= Math.min(s.map.width - 1, b.x + r); x++) {
      for (let y = Math.max(0, b.y - r); y <= Math.min(s.map.height - 1, b.y + r); y++) {
        const d = diagDistance(b, { x, y });
        if (d > r || (d === 0 && kind !== 'heal') || isObstacle(s.map, x, y)) continue;
        if (bodiesOf(s, h).some((o) => o.x === x && o.y === y) && kind !== 'heal') continue;
        const los = kind === 'melee' || d === 0 || hasLineOfSight(b, { x, y }, blockers);
        const seen = at.get(key(x, y));
        if (seen) { if (los && !seen.los) { seen.los = true; if (b === lens) seen.lens = true; } continue; }
        const c = b === lens ? { x, y, los, lens: true } : { x, y, los };
        at.set(key(x, y), c);
        cells.push(c);
      }
    }
  }
  // Ennemi engagé au contact en diagonale : sa case est à portée de frappe, même hors d'allonge.
  if (kind === 'melee') {
    enemiesOf(s, h).filter((e) => inContact(h, e) && !cells.some((c) => c.x === e.x && c.y === e.y))
      .forEach((e) => cells.push({ x: e.x, y: e.y, los: true }));
  }
  return cells;
}

/** Aveuglement : résultat minimal du 1D6 qui permet d'attaquer au corps à corps. */
export const BLIND_NEED = 4;

/**
 * Aperçu chiffré d'une attaque du héros actif sur `targetId` (relances non comptées).
 * `blindNeed` : aveuglé, il lui faut d'abord ce résultat sur 1D6 (les chances affichées sont celles de l'attaque
 * une fois ce jet réussi).
 */
export function attackPreview(s, targetId, kind) {
  const h = activeHero(s), t = getHero(s, targetId);
  if (!h || !t) return null;
  const base = kind === 'melee' ? meleeStrike(h) : { kind };
  const full = attackDice(h, t, { ...base, extraDice: (base.extraDice ?? 0) + crateBonus(s, h, kind === 'ranged' ? 'tir' : 'melee') + shadowDice(s, h, t, true) });
  // Muraille de stalagmites (Ymir) : moitié des dés, arrondie au supérieur, pour le tir ou la magie qui le vise.
  const att = kind === 'ranged' && behindIce(s, h, t) ? iceDice(full) : full;
  const def = effStat(t, 'DEF');
  const bonus = damageBonus(s, h, kind, t);
  const ignoreArmor = ignoresArmor(h, kind);
  return {
    kind, magic: kind === 'ranged' && castsMagic(h), ignoreArmor, att, def, bonus: bonus.once, bonusEach: bonus.each,
    blindNeed: kind === 'melee' && hasCondition(h, 'Aveuglement') ? BLIND_NEED : null,
    ...attackOdds({
      att, def, armor: t.arm, ignoreArmor, pv: t.pv, once: bonus.once, each: bonus.each,
      critsAsHits: t.passives.includes('auraProtectrice'), critBonus: (h.passives.includes('rageAuVentre') ? 1 : 0) + (h.nextAttack?.critBonus ?? 0) + modSum(h, 'CRIT_DMG', kind === 'ranged' ? 'ranged' : 'melee'),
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
/**
 * Capture de la bannière adverse (une fois par partie) : chaque héros de l'équipe gagne, jusqu'à la fin de la
 * partie, +1D sur la plus forte de ses deux attaques (ATT au corps à corps ou TIR ; l'ATT à égalité, et ce bonus
 * d'ATT ne passe pas au TIR), +1 DEF, +1 SORT (s'il lance des sorts) et +2 PV.
 */
export const BANNER_BONUS = { ATT: 1, DEF: 1, SORT: 1, TIR: 1, PV: 2 };
/** Sous cette part de ses PV (strictement), le porteur lâche la bannière ; il ne peut plus la porter jusqu'à la fin
 * du tour de jeu suivant (« Ébranlé »). */
export const BANNER_DROP_RATIO = 0.5;
export const SHAKEN = 'Ébranlé';
/** Planter la bannière adverse sur sa base : 1 PE, comme ramasser. */
export const PLANT_COST = 1;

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
  const heroes = s.heroes.filter((h) => !isPawn(h)).map((h) => {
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

/** Dépense `n` PE de l'équipe de `h`. `afterRun` : permis même après une course (ramasser une orbe ou une bannière). */
function spend(s, h, n, { afterRun = false } = {}) {
  if (afterRun ? s.pe[h.team] < n : !canSpend(s, h, n)) {
    if (h.ran) fail('Après une course, aucune action coûtant des PE n\'est possible.');
    fail('Plus assez de PE pour l\'équipe.');
  }
  s.pe[h.team] -= n;
  h.peSpent += n;
  track(s, h, 'pe', n);
}

/**
 * Cases à orbes : au début de chaque tour de jeu, des orbes apparaissent sur certaines cases à orbes de l'arène
 * (`map.orbCells`) : chaque case a une chance sur trois d'en recevoir une. Celles du tour précédent qui n'ont pas été
 * ramassées disparaissent. Le héros actif ramasse, pour son équipe, les orbes d'une case à sa portée (PICKUP_RANGE :
 * la sienne ou une case voisine) : c'est une action, qui coûte PICKUP_COST. Voir l'action PICKUP et `pickupOptions`.
 *  - `chance` : la chance de chaque case, à chaque tour de jeu (au-delà, les orbes fausseraient la partie) ;
 *  - `amount` : combien d'orbes apparaissent sur la case. Une case occupée par un héros n'en reçoit pas.
 */
export const ORB_SPAWN = { chance: 1 / 3, amount: 1 };

/** Générateur pseudo-aléatoire (mulberry32) : une suite de nombres dans [0, 1[, toujours la même pour un même départ. */
function mulberry(start) {
  let a = start >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** Tirages rejouables hors partie (arène, jet d'initiative du duel en ligne) : une suite par graine et par usage (`salt`). */
export const seededRng = (seed, salt = 0) => mulberry((seed ?? 0) ^ Math.imul(salt + 1, 0x9e3779b1) ^ 0x51ed270b);
/** Tirages du plateau pour ce tour de jeu, à partir de la graine de la partie. */
const boardRng = (s, salt = 0) => mulberry((s.seed ?? 0) + Math.imul(s.tdj + 1, 0x9e3779b1) + Math.imul(salt + 1, 0x85ebca6b));
/**
 * Dés de la prochaine action : tirés de la graine de la partie et du numéro de l'action (`seq`, compté par
 * `applyAction`). Deux écrans qui appliquent les mêmes actions dans le même ordre obtiennent donc les mêmes dés, et une
 * partie se rejoue à l'identique à partir de sa graine et de la liste de ses actions. À passer comme `rng` à
 * `applyAction` ; l'IA, elle, garde des dés au hasard quand elle essaie un coup, pour ne pas connaître le résultat.
 */
export const actionRng = (s) => mulberry((s.seed ?? 0) ^ Math.imul((s.seq ?? 0) + 1, 0xc2b2ae35) ^ 0x27d4eb2f);

function spawnGroundOrbs(s) {
  s.groundOrbs = [];
  const taken = new Set(s.heroes.filter((h) => h.alive && h.placed).map((h) => key(h.x, h.y)));
  const rng = boardRng(s);
  // Un tirage par case à orbes, dans l'ordre de la carte, qu'elle soit libre ou non : garder une case ne change
  // pas le tirage des autres.
  for (const c of s.map.orbCells ?? []) {
    const lucky = rng() < (s.orbChance ?? ORB_SPAWN.chance);
    // Atelier : une case à orbes d'un palier absent à cet étage n'en reçoit pas.
    if (lucky && !taken.has(key(c.x, c.y)) && !isObstacle(s.map, c.x, c.y)) s.groundOrbs.push({ x: c.x, y: c.y, n: ORB_SPAWN.amount });
  }
  if (!s.groundOrbs.length) return;
  emit(s, { type: 'orbSpawn', cells: s.groundOrbs.map((o) => ({ ...o })) });
  const total = s.groundOrbs.reduce((n, o) => n + o.n, 0);
  log(s, `${total} orbe${total > 1 ? 's apparaissent' : ' apparaît'} sur le plateau.`, 'info', { action: 'orbs' });
}

/** Portée du ramassage (orbes, bannière), en cases : la case du héros ou une des huit cases voisines (diagonales comprises). */
export const PICKUP_RANGE = 1;
/** Coût en PE d'un ramassage : c'est une action, comme une attaque de base. */
export const PICKUP_COST = 1;

/**
 * Capture de bannière, sur les arènes qui ont des bases (`map.bases`). Chaque équipe a une bannière, plantée sur sa
 * base au début du combat (`state` : 'base').
 *  - Un héros ramasse la bannière adverse comme une orbe (action PICKUP, à portée PICKUP_RANGE, sur la case ou juste
 *    à côté) : gratuit sur son point de départ, PICKUP_COST au sol. Il la porte ('carried') : « Porteur de Grande
 *    Bannière ». Il ne fait que marcher (ni course, ni vol, ni téléportation, ni compétence qui le déplace, ni portail),
 *    jamais plus de BANNER_MAX_MOVE cases (un plafond : un héros plus lent garde sa MOUV), et ne peut pas être
 *    immobilisé. Une base est bloquante tant que sa bannière s'y dresse ; volée, la base se traverse.
 *  - Porteur sous la moitié de ses PV (BANNER_DROP_RATIO) ou hors de combat : la bannière tombe ('ground') sur la case
 *    libre voisine la plus loin de sa base ; blessé, il est « Ébranlé » (SHAKEN) : il ne peut plus la porter jusqu'à
 *    la fin du tour de jeu suivant. L'adversaire peut la reprendre ; un héros de son camp qui la ramasse la renvoie
 *    sur sa base.
 *  - Le porteur sur sa base, ou sur une case voisine, la plante d'un clic sur la base (PLANT_COST) : capture
 *    ('captured'), unique et définitive. Toute son équipe gagne BANNER_BONUS jusqu'à la fin de la partie. La
 *    bannière de son camp disparaît alors : la capture est finie pour les deux équipes, et la bannière volée trône
 *    seule sur la base des vainqueurs.
 */
export const BANNER_MAX_MOVE = 5;
export const baseOf = (s, team) => (s.map.bases ?? []).find((b) => b.team === team);

function initBanners(s) {
  s.banners = {};
  // Les bannières partent de leur base, ou d'ailleurs si la carte le dit (`banners` : au centre des Terres de lave).
  for (const b of s.map.bases ?? []) {
    const at = (s.map.banners ?? []).find((c) => c.team === b.team) ?? b;
    s.banners[b.team] = { team: b.team, x: at.x, y: at.y, state: 'base', carrier: null, heldBy: null, ...(at !== b ? { home: { x: at.x, y: at.y } } : {}) };
  }
  for (const h of s.heroes) h.banner = null;
}

/** Bannière que `h` pourrait ramasser sur la case (x, y), ou undefined. */
function bannerToPick(s, h, x, y) {
  // Wyrn dédoublé : ni le vrai ni le faux ne prend la bannière tant que le double est en jeu.
  if (h.decoy || doubleOf(s, h)?.alive) return undefined;
  return Object.values(s.banners ?? {}).find((b) => b.x === x && b.y === y
    // La bannière adverse, sur sa base ou au sol, si on n'en porte pas déjà une ; la sienne seulement si elle est
    // tombée au sol (la renvoyer chez soi reste permis au porteur : il ne la prend pas en main).
    && (b.team !== h.team ? !h.banner && canCarry(s, h) && ['base', 'ground'].includes(b.state) : b.state === 'ground'));
}

/** Le héros peut-il porter la bannière : ni ébranlé (il vient de la lâcher), ni sous la moitié de ses PV. */
export const canCarry = (s, h) => !(h.shaken >= s.tdj) && h.pv >= h.stats.PV * BANNER_DROP_RATIO;
/** Prix pour ramasser une bannière : rien sur son point de départ, PICKUP_COST au sol ; renvoyer la sienne, tombée
 * au sol, sur sa base : returnCost. */
const bannerCost = (s, b, h) => (b.team === h.team ? returnCost(s, b) : b.state === 'base' ? 0 : PICKUP_COST);
/** Renvoyer sa bannière tombée : selon son éloignement de sa base, en cases (diagonale = 1) : 2 ou moins, 1 PE ;
 * 3 à 4, 2 PE ; 5 à 8, 3 PE ; 9 et plus, RETURN_COST (4 PE). */
export const RETURN_COST = 4;
export function returnCost(s, b) {
  const d = diagDistance(b, b.home ?? baseOf(s, b.team) ?? b);
  return d <= 2 ? 1 : d <= 4 ? 2 : d <= 8 ? 3 : RETURN_COST;
}

/**
 * La bannière portée tombe : sur la case libre voisine du porteur (diagonales comprises) la plus loin de la base où
 * il l'aurait plantée ; sur sa propre case s'il n'y en a aucune.
 */
function dropBanner(s, b, h) {
  const home = baseOf(s, h.team), blocked = blockedCells(s, h.id);
  const taken = new Set([...Object.values(s.banners).filter((o) => o !== b && o.state !== 'carried'), ...(s.groundOrbs ?? [])].map((o) => key(o.x, o.y)));
  let best = { x: h.x, y: h.y }, far = -1;
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      const x = h.x + dx, y = h.y + dy;
      if ((!dx && !dy) || !inBounds(s.map, x, y) || blocked.has(key(x, y)) || taken.has(key(x, y))) continue;
      const d = home ? Math.hypot(x - home.x, y - home.y) : 0;
      if (d > far) { far = d; best = { x, y }; }
    }
  }
  Object.assign(b, { state: 'ground', carrier: null, x: best.x, y: best.y });
  h.banner = null;
}

/** Plante la bannière portée par `h` sur sa base : capture définitive, bonus pour toute son équipe. */
function plantBanner(s, h) {
  const b = s.banners[h.banner], home = baseOf(s, h.team);
  Object.assign(b, { state: 'captured', carrier: null, heldBy: h.team, x: home.x, y: home.y });
  h.banner = null;
  scoreAdd(s, h.team, 'plant');
  const has = (x, st) => typeof x.stats[st] === 'number' && x.stats[st] > 0;
  for (const x of teamHeroes(s, h.team)) {
    const add = (stat, v) => x.mods.push({ stat, v, until: 'partie', src: 'Grande Bannière' });
    // ATT ou TIR : la plus forte des deux (l'ATT à égalité), une seule.
    const att = has(x, 'ATT') ? x.stats.ATT : 0, tir = has(x, 'TIR') ? x.stats.TIR : 0;
    if (tir > att) add('TIR', BANNER_BONUS.TIR);
    else if (att > 0) x.mods.push({ stat: 'ATT', v: BANNER_BONUS.ATT, until: 'partie', src: 'Grande Bannière', scope: 'melee' });
    add('DEF', BANNER_BONUS.DEF);
    if (has(x, 'SORT')) add('SORT', BANNER_BONUS.SORT);
    x.stats.PV += BANNER_BONUS.PV;
    if (x.alive) x.pv += BANNER_BONUS.PV;
    if (x.alive) emit(s, { type: 'text', heroId: x.id, text: 'Grande Bannière' });
  }
  // Fin de la capture de bannière pour les deux camps : la bannière de l'équipe qui marque disparaît (même portée
  // par un adversaire) ; seule reste la bannière volée, qui trône sur la base des vainqueurs.
  const own = s.banners[h.team];
  if (own?.state === 'carried') { const c = getHero(s, own.carrier); if (c) c.banner = null; }
  delete s.banners[h.team];
  emit(s, { type: 'bannerCapture', heroId: h.id, team: h.team, banner: b.team });
  log(s, `${h.nom} plante la bannière adverse sur sa base : capture ! Toute son équipe gagne, jusqu'à la fin de la partie, +1D d'ATT, +1 DEF, +1 SORT, +1 TIR et +${BANNER_BONUS.PV} PV (selon ce que chaque héros sait faire).`, 'turn', { heroId: h.id, action: 'banner' });
}

/**
 * Après chaque action : la bannière suit son porteur. Elle tombe s'il est mis hors de combat, ou s'il passe sous la
 * moitié de ses PV (il est alors « Ébranlé » : il ne peut plus la porter jusqu'à la fin du tour de jeu suivant).
 */
function syncBanners(s) {
  for (const b of Object.values(s.banners ?? {})) {
    if (b.state !== 'carried') continue;
    const h = getHero(s, b.carrier);
    if (!h) { Object.assign(b, { state: 'ground', carrier: null }); continue; }
    if (h.alive && h.pv >= h.stats.PV * BANNER_DROP_RATIO) { b.x = h.x; b.y = h.y; continue; }
    const ko = !h.alive;
    dropBanner(s, b, h);
    if (!ko) h.shaken = s.tdj + 1;
    emit(s, { type: 'bannerDrop', team: b.team, x: b.x, y: b.y, heroId: h.id, shaken: !ko });
    log(s, ko ? `La bannière du joueur ${b.team} tombe au sol.`
      : `${h.nom}, trop blessé, lâche la bannière : il est ${SHAKEN.toLowerCase()} et ne pourra plus la porter avant la fin du prochain tour.`, 'info', { heroId: h.id, action: 'banner' });
  }
}

/** Le héros actif est à portée de ramasser en (x, y), mais son équipe n'a plus de quoi payer (PICKUP_COST). */
export const pickupNeedsPe = (s, x, y) => s.pe[activeHero(s)?.team] < PICKUP_COST
  && pickupOptions(s, { ignorePe: true }).some((p) => p.x === x && p.y === y);

/**
 * Ce que le héros actif peut ramasser maintenant : [{ kind: 'orbs', x, y, n } | { kind: 'banner', x, y, team }].
 * Ramasser coûte PICKUP_COST et ne compte ni comme un déplacement ni comme une attaque ; il faut être à portée
 * (PICKUP_RANGE) et avoir de quoi payer (`ignorePe` : sans regarder les PE). C'est permis même après une course.
 */
export function pickupOptions(s, { ignorePe = false } = {}) {
  const h = activeHero(s);
  // Une course n'empêche pas de ramasser : on court jusqu'à l'orbe et on la prend (1 PE quand même).
  if (!isActive(s, h) || stancePending(s, h) || h.escape) return [];
  const pe = s.pe[h.team], pays = (n) => ignorePe || pe >= n;
  const near = (c) => diagDistance(h, c) <= PICKUP_RANGE;
  // Les orbes se ramassent depuis l'un ou l'autre corps de Wyrn dédoublé (le vrai comme le faux).
  const nearBody = (c) => bodiesOf(s, h).some((b) => diagDistance(b, c) <= PICKUP_RANGE);
  const orbs = pays(PICKUP_COST) ? (s.groundOrbs ?? []).filter(nearBody).map((o) => ({ kind: 'orbs', ...o })) : [];
  const banners = Object.values(s.banners ?? {}).filter((b) => near(b) && bannerToPick(s, h, b.x, b.y) === b && pays(bannerCost(s, b, h)))
    .map((b) => ({ kind: 'banner', x: b.x, y: b.y, team: b.team }));
  // Planter : le porteur sur sa base ou juste à côté, un clic sur la base.
  const home = h.banner && baseOf(s, h.team);
  const plant = home && near(home) && pays(PLANT_COST) ? [{ kind: 'plant', x: home.x, y: home.y, team: h.banner }] : [];
  return [...orbs, ...banners, ...plant];
}

/**
 * Portails. Ils vont par paires (A et B, C et D), chacun en face de l'autre. On ne se tient jamais sur un portail :
 * le héros actif qui se trouve juste à côté (diagonales comprises) le prend (action ENTER_PORTAL, gratuite) et
 * ressort à côté de l'autre, dans un sens comme dans l'autre.
 *  - Il ressort sur la case libre voisine du portail jumeau la plus proche du centre du plateau. S'il n'y en a
 *    aucune, le portail est bloqué : on ne peut pas le prendre.
 *  - Il faut pouvoir bouger : ni engagé au corps à corps, ni immobilisé, ni porteur de la bannière.
 *  - Le passage coûte PORTAL_COST PE à son équipe. À la sortie il est immobilisé jusqu'à la fin du tour, et lance
 *    1D6 : en dessous de PORTAL_STEADY, il est aussi désorienté (aveuglé jusqu'à la fin du tour). Prendre un
 *    portail termine son déplacement.
 */
export const portalAt = (map, x, y) => (map.portals ?? []).find((p) => p.x === x && p.y === y);
/** Le portail jumeau de `portal`. */
export const portalTwin = (map, portal) => (map.portals ?? []).find((p) => p.id === portal?.to);
/** Portée d'un portail : on le prend depuis une case voisine, diagonales comprises. */
export const PORTAL_RANGE = 1;

/** Case où `h` ressortirait en prenant `portal`, ou null si toutes les voisines du portail jumeau sont prises. */
export function portalExit(s, h, portal) {
  const twin = portalTwin(s.map, portal);
  if (!twin) return null;
  const blocked = blockedCells(s, h.id);
  const free = (c) => inBounds(s.map, c.x, c.y) && !blocked.has(key(c.x, c.y));
  const mid = { x: (s.map.width - 1) / 2, y: (s.map.height - 1) / 2 };
  const around = [];
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (dx || dy) around.push({ x: twin.x + dx, y: twin.y + dy });
  const toMid = (c) => Math.abs(c.x - mid.x) + Math.abs(c.y - mid.y);
  return around.filter(free).sort((a, b) => toMid(a) - toMid(b) || a.x - b.x || a.y - b.y)[0] ?? null;
}

/** Pourquoi le corps actif ne peut pas prendre `portal` maintenant (texte), ou null s'il le peut. */
function portalBlocker(s, h, body, portal) {
  if (diagDistance(body, portal) > PORTAL_RANGE) return `${h.nom} est trop loin : il faut être juste à côté du portail.`;
  if (body.banner) return 'Avec la bannière, on ne prend pas les portails.';
  // Wyrn dédoublé : aucun de ses deux corps ne prend de portail tant que le double est en jeu.
  if (doubleOf(s, h)?.alive) return `${h.nom} est dédoublé : ses corps ne prennent pas les portails.`;
  if (isEngaged(body) && !teleports(body)) return `${h.nom} est engagé au CàC : désengagez-vous d'abord.`;
  if (effStat(body, 'MOUV') <= 0) return `${h.nom} ne peut pas bouger.`;
  if (!portalExit(s, body, portal)) return 'Portail bloqué : aucune case libre à la sortie.';
  // Terres de lave : une porte ne sert qu'à un seul héros par tour de jeu, puis elle se ferme jusqu'au tour suivant.
  if (s.map.portalOncePerTurn && (s.portalsUsed ?? []).includes(portal.id)) return 'Cette porte a déjà servi ce tour-ci : elle est fermée jusqu\'au prochain tour.';
  // Et un héros ne prend qu'une porte par tour de jeu, pour `portalCost` PE.
  if (s.map.portalsPerTurn && h.portals >= s.map.portalsPerTurn) return `${h.nom} a déjà pris une porte ce tour-ci.`;
  if (s.map.portalCost && s.pe[h.team] < s.map.portalCost) return `Plus assez de PE pour l'équipe (${s.map.portalCost} PE).`;
  return null;
}

/**
 * Portails que le corps actif (le héros, ou le double de Wyrn choisi) peut prendre maintenant :
 * [{ id, x, y, exit }]. Comme le ramassage, c'est permis après avoir bougé ou couru.
 */
export function portalOptions(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || stancePending(s, h) || h.escape) return [];
  const body = mover(s);
  return (s.map.portals ?? []).filter((p) => !portalBlocker(s, h, body, p))
    .map((p) => ({ id: p.id, x: p.x, y: p.y, exit: portalExit(s, body, p) }));
}

/** Le corps `body` (héros actif ou double de Wyrn) prend `portal` : il ressort à côté de l'autre, désorienté. */
function takePortal(s, h, body, portal, rng) {
  const exit = portalExit(s, body, portal);
  const from = { x: body.x, y: body.y };
  breakEngagements(s, body);
  Object.assign(body, { x: exit.x, y: exit.y, moved: true });
  if (body === h) h.bonusMove = 0;
  emit(s, { type: 'move', heroId: body.id, path: [from, exit], kind: 'teleport', portal: portal.id });
  log(s, `${h.nom} prend le portail et ressort en (${exit.x}, ${exit.y}).`, 'info', { heroId: h.id, action: 'move' });
  h.portals = (h.portals ?? 0) + 1;
  if (s.map.portalOncePerTurn) s.portalsUsed = [...(s.portalsUsed ?? []), portal.id];
  // Terres de lave : la porte se paie.
  const cost = s.map.portalCost ?? 0;
  if (cost) {
    s.pe[h.team] -= cost;
    h.peSpent += cost;
    track(s, h, 'pe', cost);
    emit(s, { type: 'pe', heroId: body.id, amount: -cost });
  }
  // Portes ordinaires (Terres de lave) : pas de désorientation.
  if (s.map.portalsCalm) return;
  // Prix du passage : 1 PE pour l'équipe.
  const peLost = Math.min(PORTAL_COST, s.pe[h.team]);
  s.pe[h.team] -= peLost;
  if (peLost) emit(s, { type: 'pe', heroId: body.id, amount: -peLost });
  // À la sortie : toujours immobilisé jusqu'à la fin du tour ; 1D6, sur 1-2 il est aussi désorienté (aveuglé).
  const { die, success } = chanceRoll(s, body, {
    passive: 'portail', need: PORTAL_STEADY,
    ok: { text: 'Stable', detail: 'seulement immobilisé jusqu\'à la fin du tour' },
    ko: { text: 'Désorienté !', detail: 'immobilisé et aveuglé jusqu\'à la fin du tour' },
  }, rng);
  // Les insensibilités (Cœur de braise, Âme en paix…) et les résistances de rôle (mage, tireur : 4+) jouent.
  addCondition(s, body, 'Immobilisation', 1, rng);
  if (!success) addCondition(s, body, 'Aveuglement', 1, rng);
  log(s, success
    ? `${h.nom} sort du portail (${die}) : immobilisé jusqu'à la fin du tour, -${peLost} PE pour son équipe.`
    : `${h.nom} sort du portail désorienté (${die}) : immobilisé et aveuglé jusqu'à la fin du tour, -${peLost} PE pour son équipe.`, 'condition');
}
/** Portail : prix du passage (PE de l'équipe) et dé à atteindre pour sortir sans être désorienté (1D6). */
export const PORTAL_COST = 1, PORTAL_STEADY = 3;

/**
 * Centre des Terres de lave (carte avec `gate`) : ouvert les tours de jeu pairs. Ouvert, ses pics s'abaissent et
 * les passerelles (toujours là) y mènent ; fermé, les pics remontent et ferment le centre.
 *  - Un héros resté au centre y est enfermé jusqu'à l'ouverture suivante.
 *  - Un héros qui se tenait sur un pic quand ils remontent perd 2 PV. Sur l'anneau du centre, il est projeté sur
 *    l'île que la carte associe à ce pic (`gate.throws`) ; sur un pic isolé (`lone`, sur une île), il est repoussé
 *    sur la case libre la plus proche. Si la case visée est prise, sur la libre la plus proche. Une bannière posée
 *    sur un pic va à l'intérieur du centre.
 */
const SPIKE_DAMAGE = 2;
export function lavaGate(s, open) {
  const gate = s.map.gate;
  if (!gate || gate.open === open) return;
  const k = (c) => key(c.x, c.y);
  const spikes = new Set(gate.spikes.map(k));
  const rest = s.map.obstacles.filter((o) => !o.gate);
  const raised = gate.spikes.map((c) => ({ x: c.x, y: c.y, kind: 'pics', gate: true })); // hauts : ils coupent la vue
  s.map = { ...s.map, obstacles: open ? rest : [...rest, ...raised], gate: { ...gate, open } };
  emit(s, { type: 'gate', open });
  log(s, open ? 'Les pics s\'abaissent : le centre est ouvert.' : 'Les pics remontent : le centre est fermé.', 'turn');
  if (open) return;
  // Fermeture : ce qui se tenait sur un pic recule sur la case libre la plus proche, à l'intérieur du centre.
  const taken = new Set(onField(s).map(k));
  const box = gate.spikes.filter((c) => !c.lone).reduce((m, c) => ({ x0: Math.min(m.x0, c.x), x1: Math.max(m.x1, c.x), y0: Math.min(m.y0, c.y), y1: Math.max(m.y1, c.y) }),
    { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity });
  const nearest = (c) => {
    let best = null;
    for (let x = box.x0 + 1; x < box.x1; x++) {
      for (let y = box.y0 + 1; y < box.y1; y++) {
        if (taken.has(key(x, y)) || isObstacle(s.map, x, y)) continue;
        const d = distance(c, { x, y });
        if (!best || d < best.d) best = { x, y, d };
      }
    }
    return best;
  };
  // Case d'arrivée d'un héros projeté : celle de son groupe de pics, sinon la libre la plus proche (de face d'abord).
  const landing = (h) => {
    // Pic isolé : sur la case libre la plus proche de lui.
    const t = gate.throws?.find((g) => g.from.some((c) => c.x === h.x && c.y === h.y)) ?? { to: { x: h.x, y: h.y } };
    const free = (c) => inBounds(s.map, c.x, c.y) && !isObstacle(s.map, c.x, c.y) && !taken.has(k(c))
      && !(s.map.portals ?? []).some((p) => p.x === c.x && p.y === c.y);
    if (free(t.to)) return t.to;
    for (let r = 1; r <= 3; r++) {
      const ring = [];
      for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) if (Math.max(Math.abs(dx), Math.abs(dy)) === r) ring.push({ x: t.to.x + dx, y: t.to.y + dy });
      const best = ring.filter(free).sort((p, q) => (Math.abs(p.x - t.to.x) + Math.abs(p.y - t.to.y)) - (Math.abs(q.x - t.to.x) + Math.abs(q.y - t.to.y)))[0];
      if (best) return best;
    }
    return null;
  };
  for (const h of onField(s)) {
    if (!spikes.has(k(h))) continue;
    log(s, `Les pics remontent sous ${h.nom} : -${SPIKE_DAMAGE} PV.`, 'info');
    flushOut(s, h); damage(s, h, SPIKE_DAMAGE, 0, null);
    if (!h.alive) continue;
    const land = landing(h);
    if (land) {
      taken.delete(k(h)); taken.add(k(land));
      relocate(s, h, land.x, land.y, 'push');
      log(s, `${h.nom} est projeté par les pics en (${land.x}, ${land.y}).`, 'info');
      continue;
    }
    const to = nearest(h);
    if (!to) continue;
    const from = { x: h.x, y: h.y };
    taken.delete(k(h)); taken.add(key(to.x, to.y));
    breakEngagements(s, h);
    Object.assign(h, { x: to.x, y: to.y });
    emit(s, { type: 'move', heroId: h.id, path: [from, { x: to.x, y: to.y }], kind: 'leap' });
    log(s, `${h.nom} recule devant les pics en (${to.x}, ${to.y}).`, 'info');
  }
  for (const b of Object.values(s.banners ?? {})) {
    if (b.state === 'carried' || b.state === 'captured' || !spikes.has(k(b))) continue;
    const to = nearest(b);
    if (to) Object.assign(b, { x: to.x, y: to.y });
  }
}

/**
 * Monte-charge de l'Atelier à vapeur (carte avec `lift`) : à chaque tour de jeu il passe à l'étage `floor`, et les
 * paliers de cet étage apparaissent autour de la plate-forme (ceux de l'étage quitté s'en vont). Un héros resté sur
 * une case qui s'en va saute sur la case libre la plus proche qui reste, et perd LIFT_JUMP_DAMAGE PV.
 */
export const LIFT_JUMP_DAMAGE = 1;
/** Souffle des grilles à vapeur, à l'étage 0, en fin de tour de jeu. */
export const VENT_DAMAGE = 1;
export function liftTo(s, floor) {
  const lift = s.map.lift;
  if (!lift || lift.floor === floor) return;
  const from = lift.floor, n = s.map.width;
  const map = { ...s.map, lift: { ...lift, floor } };
  s.map = { ...map, obstacles: liftObstacles(map, floor) };
  emit(s, { type: 'lift', floor, from });
  log(s, `Le monte-charge ${floor > from ? 'monte' : 'descend'} : étage ${floor}.`, 'turn');
  if (floor > from) return;
  const k = (c) => key(c.x, c.y);
  const taken = new Set(onField(s).map(k));
  const free = (x, y) => inBounds(s.map, x, y) && liftZone(x, y, n) <= floor && !isObstacle(s.map, x, y) && !taken.has(key(x, y));
  const nearest = (h) => {
    for (let r = 1; r < n; r++) {
      const ring = [];
      for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) if (Math.max(Math.abs(dx), Math.abs(dy)) === r && free(h.x + dx, h.y + dy)) ring.push({ x: h.x + dx, y: h.y + dy });
      // À distance égale, la case la plus proche en ligne droite (vers la plate-forme).
      const best = ring.sort((p, q) => (Math.abs(p.x - h.x) + Math.abs(p.y - h.y)) - (Math.abs(q.x - h.x) + Math.abs(q.y - h.y)))[0];
      if (best) return best;
    }
    return null;
  };
  for (const h of onField(s)) {
    if (liftZone(h.x, h.y, n) <= floor) continue;
    const to = nearest(h);
    if (!to) continue;
    taken.delete(k(h)); taken.add(k(to));
    relocate(s, h, to.x, to.y, 'push');
    log(s, `${h.nom} saute du palier sur le monte-charge : -${LIFT_JUMP_DAMAGE} PV.`, 'info');
    if (!h.decoy) flushOut(s, h); damage(s, h, LIFT_JUMP_DAMAGE, 0, null);
  }
}

// ---------------------------------------------------------------------------
// Savane du grand acacia (Zamba) : la grande migration
// ---------------------------------------------------------------------------

/** La migration commence au tour 2. */
export const HERD_FROM_TDJ = 2;
/** Largeur de la bande piétinée (rangées), PV perdus et MOUV perdu jusqu'à la fin du tour. */
export const HERD_WIDTH = 4, HERD_DAMAGE = 1, HERD_MOUV = 2;
export const HERD_NAME = 'La grande migration';

/**
 * Un troupeau de zébus traverse la savane au galop, toujours du camp bleu vers le camp rouge (le long des rangées),
 * sur une bande de 4 rangées tirée au hasard : chaque héros dans la bande perd 1 PV (l'armure ne protège pas) et 2 de
 * MOUV jusqu'à la fin du tour. Le troupeau contourne les décors, qui ne protègent personne.
 */
function herdRun(s, rng) {
  delete s.herdPending;
  const max = s.map.height - HERD_WIDTH;
  const y0 = Math.min(max, Math.floor(rng() * (max + 1)));
  const blocked = new Set((s.map.obstacles ?? []).map((o) => `${o.x},${o.y}`));
  const cells = [];
  for (let y = y0; y < y0 + HERD_WIDTH; y++) for (let x = 0; x < s.map.width; x++) if (!blocked.has(`${x},${y}`)) cells.push({ x, y });
  const hits = s.heroes.filter((h) => h.alive && h.placed && h.y >= y0 && h.y < y0 + HERD_WIDTH);
  log(s, `${HERD_NAME} : le troupeau traverse les rangées ${y0 + 1} à ${y0 + HERD_WIDTH}${hits.length ? `, ${hits.map((h) => h.nom).join(', ')} sur son passage` : ', personne sur son passage'}.`, 'info');
  emit(s, { type: 'herd', y0, rows: HERD_WIDTH, cells, hits: hits.map((h) => h.id) });
  for (const h of hits) {
    flushOut(s, h); damage(s, h, HERD_DAMAGE, 0, null);
    if (!h.alive) continue;
    h.mods.push({ stat: 'MOUV', v: -HERD_MOUV, until: 'tdj', src: HERD_NAME });
    emit(s, { type: 'text', heroId: h.id, text: `−${HERD_MOUV} MOUV` });
  }
}

// ---------------------------------------------------------------------------
// Arène du bison : la Charge du Bison-Esprit
// ---------------------------------------------------------------------------

/** La charge commence au tour 2. */
export const BISON_FROM_TDJ = 2;
/** PV perdus par un héros sur la ligne de charge (l'armure ne protège pas d'un esprit). */
export const BISON_DAMAGE = 2;
export const BISON_NAME = 'Charge du Bison-Esprit';

/**
 * Le bison esprit jaillit d'une des quatre portes (au hasard) et traverse l'arène par le centre jusqu'à la porte d'en
 * face : chaque héros sur la bande des 2 cases du milieu perd 2 PV et a son mouvement divisé par 2 (arrondi au
 * supérieur) jusqu'à la fin du tour. C'est un esprit : il traverse tout, rien ne protège, rien ne recule.
 */
function bisonCharge(s, rng) {
  delete s.bisonPending;
  const gates = Object.keys(BISON_GATES);
  const gate = gates[Math.min(gates.length - 1, Math.floor(rng() * gates.length))];
  const band = bisonBand(s.map, gate);
  const inBand = new Set(band.map((c) => `${c.x},${c.y}`));
  const hits = s.heroes.filter((h) => h.alive && h.placed && inBand.has(`${h.x},${h.y}`));
  const SIDE = { N: 'du nord', S: 'du sud', W: "de l'ouest", E: "de l'est" };
  log(s, `${BISON_NAME} : le bison jaillit de la porte ${SIDE[gate]}${hits.length ? `, ${hits.map((h) => h.nom).join(', ')} sur son passage` : ', personne sur son passage'}.`, 'info');
  emit(s, { type: 'bison', gate, to: BISON_GATES[gate], cells: band, hits: hits.map((h) => h.id) });
  for (const h of hits) {
    const mouv = effStat(h, 'MOUV');
    flushOut(s, h); damage(s, h, BISON_DAMAGE, 0, null);
    if (!h.alive) continue;
    const cut = mouv - Math.ceil(mouv / 2);
    if (cut > 0) h.mods.push({ stat: 'MOUV', v: -cut, until: 'tdj', src: BISON_NAME });
    emit(s, { type: 'text', heroId: h.id, text: 'Mouvement ÷ 2' });
  }
}

/** Les trois caisses de Zefyn, par sorte. */
export const CRATE_NAME = { melee: 'Caisse d\'assaut', tir: 'Caisse de visée', degats: 'Caisse de munitions' };

// ---------------------------------------------------------------------------
// Ruche d'ambre : l'éveil de la ruche (Coulée de miel ou Éclosion)
// ---------------------------------------------------------------------------

/** La ruche s'éveille à partir du tour 2. */
export const HIVE_FROM_TDJ = 2;
export const HIVE_EVENTS = {
  miel: { id: 'miel', nom: 'Coulée de miel' },
  eclosion: { id: 'eclosion', nom: 'Éclosion' },
};
export const HONEY_ZONES = 2, HONEY_SIZE = 3, HATCH_SIZE = 5, HATCH_DMG = 2, HATCH_POISON = 2;

/**
 * L'événement du tour, l'un des deux au hasard (le même peut revenir). Le début de tour n'a pas les dés : le tirage
 * se fait sur l'état de la partie (tour, cases et PV des héros), identique pour les deux joueurs.
 */
function hiveRoll(s) {
  let n = s.tdj * 7919;
  for (const h of s.heroes) n = (Math.imul(n ^ ((h.x ?? 0) * 31 + (h.y ?? 0) * 17 + (h.pv ?? 0) * 13 + (h.arm ?? 0)), 2654435761) >>> 0);
  return (n >>> 7) % 2 ? 'miel' : 'eclosion';
}

const square = (x0, y0, size) => Array.from({ length: size * size }, (_, i) => ({ x: x0 + (i % size), y: y0 + Math.floor(i / size) }));

/** Le carré de 5 × 5 calé dans l'angle du plateau où se tient le cocon. */
export function hatchCells(map, cocoon) {
  return square(cocoon.x < map.width / 2 ? 0 : map.width - HATCH_SIZE, cocoon.y < map.height / 2 ? 0 : map.height - HATCH_SIZE, HATCH_SIZE);
}

/**
 * L'éveil de la ruche, après son annonce (HIVE_WAKE).
 *  - Coulée de miel : deux nappes de 3 × 3 tirées au hasard, sans chevauchement. Chaque héros pris dedans est
 *    immobilisé jusqu'à la fin du tour, et son camp perd 1 PE par héros touché. Les nappes restent visibles ce tour
 *    (`s.honey`), sans autre effet.
 *  - Éclosion : un des deux cocons, au hasard, libère une nuée de lucioles d'ambre qui éclate dans le carré de 5 × 5
 *    de son angle : 2 PV perdus et Poison pour chaque héros qui s'y tient.
 */
function hiveWake(s, rng) {
  const kind = s.hivePending;
  delete s.hivePending;
  const ev = HIVE_EVENTS[kind];
  const at = (cells) => { const set = new Set(cells.map((c) => `${c.x},${c.y}`)); return s.heroes.filter((h) => h.alive && h.placed && set.has(`${h.x},${h.y}`)); };
  if (kind === 'miel') {
    const pick = () => ({ x: Math.min(s.map.width - HONEY_SIZE, Math.floor(rng() * (s.map.width - HONEY_SIZE + 1))), y: Math.min(s.map.height - HONEY_SIZE, Math.floor(rng() * (s.map.height - HONEY_SIZE + 1))) });
    const apart = (a, b) => Math.abs(a.x - b.x) >= HONEY_SIZE || Math.abs(a.y - b.y) >= HONEY_SIZE;
    const spots = [];
    for (let tries = 0; spots.length < HONEY_ZONES && tries < 200; tries++) { const z = pick(); if (spots.every((o) => apart(o, z))) spots.push(z); }
    const zones = spots.map((z) => square(z.x, z.y, HONEY_SIZE));
    s.honey = zones;
    const hits = at(zones.flat());
    log(s, `${ev.nom} : le miel se répand${hits.length ? ` sur ${hits.map((h) => h.nom).join(', ')}` : ', personne n\'est pris'}.`, 'info');
    emit(s, { type: 'hive', kind, zones, hits: hits.map((h) => h.id) });
    for (const h of hits) {
      addCondition(s, h, 'Immobilisation', 1, rng);
      const c = h.conditions.find((k) => k.nom === 'Immobilisation');
      if (c && !c.src) c.src = ev.nom;
      const before = s.pe[h.team];
      s.pe[h.team] = Math.max(0, before - 1);
      if (s.pe[h.team] !== before) emit(s, { type: 'pe', heroId: h.id, amount: s.pe[h.team] - before });
    }
    return;
  }
  const cocoons = s.map.obstacles.filter((o) => o.kind === 'cocon');
  if (!cocoons.length) return;
  const cocoon = cocoons[Math.min(cocoons.length - 1, Math.floor(rng() * cocoons.length))];
  const cells = hatchCells(s.map, cocoon);
  const hits = at(cells);
  log(s, `${ev.nom} : une nuée de lucioles d'ambre éclate${hits.length ? ` sur ${hits.map((h) => h.nom).join(', ')}` : ', personne n\'est touché'}.`, 'info');
  emit(s, { type: 'hive', kind, zones: [cells], cocoon: { x: cocoon.x, y: cocoon.y }, hits: hits.map((h) => h.id) });
  for (const h of hits) {
    flushOut(s, h); damage(s, h, HATCH_DMG, 0, null);
    if (!h.alive) continue;
    addCondition(s, h, 'Poison', HATCH_POISON, rng);
    const c = h.conditions.find((k) => k.nom === 'Poison');
    if (c && !c.src) c.src = ev.nom;
  }
}

// ---------------------------------------------------------------------------
// Nécropole : l'Étreinte des Trépassés
// ---------------------------------------------------------------------------

/** Les mains sortent de terre à partir du tour 2. */
export const HANDS_FROM_TDJ = 2;
export const HANDS_NAME = 'Étreinte des Trépassés';

/**
 * Une zone de chaque moitié de la Nécropole (A ou B, C ou D, au hasard) s'éveille : des mains de morts-vivants sortent
 * de terre et immobilisent jusqu'à la fin du tour les héros qui s'y tiennent (les insensibilités et les résistances
 * de rôle jouent, comme pour toute immobilisation). La zone tremble et crépite le reste du tour (`handsActive`).
 */
function handsRise(s, rng) {
  delete s.handsPending;
  const zones = HAND_PAIRS.map((pair) => pair[Math.min(pair.length - 1, Math.floor(rng() * pair.length))]);
  s.handsActive = zones;
  const cells = zones.flatMap((z) => s.map.hands[z]);
  const inZone = new Set(cells.map((c) => `${c.x},${c.y}`));
  const hits = s.heroes.filter((h) => h.alive && h.placed && inZone.has(`${h.x},${h.y}`));
  log(s, `${HANDS_NAME} : les zones ${zones.join(' et ')} s'éveillent${hits.length ? `, ${hits.map((h) => h.nom).join(', ')} pris(es) par les mains des morts` : ', personne ne s\'y tient'}.`, 'info');
  emit(s, { type: 'hands', zones: Object.fromEntries(zones.map((z) => [z, s.map.hands[z]])), hits: hits.map((h) => h.id) });
  for (const h of hits) {
    addCondition(s, h, 'Immobilisation', 1, rng);
    // Sa source, pour l'icône de l'état (sauf si l'immobilisation n'a pas pris).
    const c = h.conditions.find((k) => k.nom === 'Immobilisation');
    if (c && !c.src) c.src = HANDS_NAME;
  }
}

// ---------------------------------------------------------------------------
// Marécage (Nalga) : la vague et le souffle, entre la surface et les profondeurs
// ---------------------------------------------------------------------------

/** Niveau du marécage au tour `tdj` : la surface les tours impairs, les profondeurs les tours pairs. */
export const depthOf = (tdj) => (tdj > 0 && tdj % 2 === 0 ? 1 : 0);
export const TIDE = {
  vague: { nom: 'La Grande Vague', effet: '+1 PV à tous les héros' },
  souffle: { nom: 'Le Souffle des Marais', effet: '+1 mouvement à tous les héros jusqu\'à la fin du tour' },
};
/** Côté opposé : le souffle repart en sens inverse de la dernière vague. */
const OPPOSITE = { N: 'S', S: 'N', W: 'E', E: 'W' };

/**
 * En descendant (tour pair), une vague part d'un côté du plateau (au hasard) et le balaie jusqu'au côté opposé : +1 PV
 * à tous les héros. En remontant (tour impair, dès le tour 3), un souffle d'air part du côté où la vague a fini et
 * revient en sens inverse : +1 mouvement à tous jusqu'à la fin du tour.
 */
function tideSweep(s, rng) {
  const kind = s.tidePending;
  delete s.tidePending;
  const sides = Object.keys(OPPOSITE);
  const from = kind === 'vague' || !s.tideFrom
    ? sides[Math.min(sides.length - 1, Math.floor(rng() * sides.length))]
    : OPPOSITE[s.tideFrom];
  if (kind === 'vague') s.tideFrom = from;
  const heroes = s.heroes.filter((h) => h.alive && h.placed && !isPawn(h));
  log(s, `${TIDE[kind].nom} : ${TIDE[kind].effet}.`, 'info');
  emit(s, { type: 'tide', kind, from, to: OPPOSITE[from] });
  for (const h of heroes) {
    if (kind === 'vague') healHero(s, h, 1, null);
    else {
      h.mods.push({ stat: 'MOUV', v: 1, until: 'tdj', src: TIDE.souffle.nom });
      emit(s, { type: 'text', heroId: h.id, text: '+1 MOUV' });
    }
  }
}

// ---------------------------------------------------------------------------
// Sanctuaire des augures : le Rouleau des augures (tir à la corde)
// ---------------------------------------------------------------------------

export const AUGURE_NAME = 'Rouleau des augures';
/** L'augure ne dépasse pas ce cran, de chaque côté du centre. */
export const AUGURE_MAX = 3;
/** Les pylônes du Sanctuaire des augures (activés gratuitement) : leur nom (avec article, après « de », en titre). */
export const PYLON_NAMES = {
  pierre: { un: 'une pierre levée', de: 'de la pierre levée', nom: 'Pierre levée', e: 'e' },
  mat: { un: 'un mât à l\'aigle', de: 'du mât à l\'aigle', nom: 'Mât à l\'aigle', e: '' },
  oeuf: { un: 'l\'œuf du Grand nid', de: 'de l\'œuf du Grand nid', nom: 'Œuf du Grand nid', e: '' },
};
/** Les présages : deux bonus, deux malus. Leur force est le cran de l'augure (1 à 3). */
export const OMENS = {
  ibis: { nom: 'L\'Ibis blanc', bonus: true, effet: (n) => `chaque héros soigne ${n} PV` },
  aigle: { nom: 'L\'Aigle royal', bonus: true, effet: (n) => `+${n} MOUV pendant le tour` },
  serpent: { nom: 'Le Serpent d\'encre', bonus: false, effet: (n) => `chaque héros perd ${n} PV` },
  vautours: { nom: 'Les Vautours', bonus: false, effet: (n) => `le camp perd ${n} PE` },
};
const OMEN_IDS = Object.keys(OMENS);
/** Camp du côté duquel plane l'augure : les crans négatifs côté bleu (A), les positifs côté rouge (B). */
export const augureSide = (pos) => (pos < 0 ? 'A' : pos > 0 ? 'B' : null);

/** Un présage au hasard, jamais deux fois le même de suite. */
function drawOmen(rng, prev) {
  const ids = OMEN_IDS.filter((id) => id !== prev);
  return ids[Math.min(ids.length - 1, Math.floor(rng() * ids.length))];
}

/** Début de partie : l'augure au centre, le présage du tour 1 et le suivant. */
function initAugure(s, rng) {
  const first = drawOmen(rng);
  // `used` : pierres déjà activées ce tour ; `usedBy` : le camp qui a activé chacune (sa marque sur le plateau).
  // `awake` : l'augure dort au tour 1 ; il s'éveille au début du tour 2 en annonçant le présage du tour 3.
  s.augure = { pos: 0, omens: [first, drawOmen(rng, first)], used: [], usedBy: {}, awake: false };
}

/**
 * Début d'un tour (dès le 2) : le présage du tour d'avant frappe le camp du côté duquel plane l'augure, avec la force
 * de son cran (au centre, rien). Puis le rouleau passe au présage suivant et en tire un nouveau en filigrane.
 */
function augureOmen(s, rng) {
  delete s.augurePending;
  const a = s.augure, id = a.omens[0], omen = OMENS[id];
  // Début du tour 2 : l'augure s'éveille et annonce le présage qui frappera au début du tour 3. Rien ne frappe encore.
  if (!a.awake) {
    a.awake = true;
    log(s, `${AUGURE_NAME} : l'augure s'éveille. ${omen.nom} frappera au début du tour ${s.tdj + 1} le camp où il planera.`, 'info', { omen: id });
    emit(s, { type: 'omen', omen: id, team: null, n: 0, pos: a.pos, hits: [], announce: true });
    return;
  }
  const team = augureSide(a.pos), n = Math.abs(a.pos);
  const heroes = team ? s.heroes.filter((h) => h.alive && h.placed && !isPawn(h) && h.team === team) : [];
  log(s, team
    ? `${AUGURE_NAME} : ${omen.nom}, au cran ${n} côté ${team === 'A' ? 'bleu' : 'rouge'} : ${omen.effet(n)}.`
    : `${AUGURE_NAME} : ${omen.nom}, mais l'augure plane au centre : rien ne se passe.`, 'info', { omen: id });
  emit(s, { type: 'omen', omen: id, team, n, pos: a.pos, hits: heroes.map((h) => h.id) });
  for (const h of heroes) {
    if (id === 'ibis') healHero(s, h, n);
    else if (id === 'serpent') { flushOut(s, h); damage(s, h, n, 0, null); }
    else if (id === 'aigle') {
      h.mods.push({ stat: 'MOUV', v: n, until: 'tdj', src: omen.nom });
      emit(s, { type: 'text', heroId: h.id, text: `+${n} MOUV` });
    }
  }
  if (team && id === 'vautours') s.pe[team] = Math.max(0, s.pe[team] - n);
  // Le présage qui a frappé ce tour (son icône d'état chez le camp touché, jusqu'à la fin du tour).
  a.last = team ? { id, team, n } : null;
  a.omens = [a.omens[1], drawOmen(rng, a.omens[1])];
  // Le présage a frappé : l'augure revient planer au-dessus du Grand nid, et tout se rejoue au tour suivant.
  a.pos = 0;
}

// ---------------------------------------------------------------------------
// Lac givré : la Tempête des glaces
// ---------------------------------------------------------------------------

/** La tempête frappe à partir du tour 2. */
export const STORM_FROM_TDJ = 2;
export const STORM_NAME = 'Tempête des glaces';
/** Côté des zones frappées, et leur nombre. */
export const STORM_SIZE = 5, STORM_ZONES = 2;

/** Deux zones de 5 × 5 tirées au hasard sur le plateau, sans se chevaucher (coins hauts x, y). */
export function stormZones(map, rng) {
  const span = (n) => Math.max(1, n - STORM_SIZE + 1);
  const pick = () => ({ x: Math.min(span(map.width) - 1, Math.floor(rng() * span(map.width))), y: Math.min(span(map.height) - 1, Math.floor(rng() * span(map.height))) });
  const apart = (a, b) => Math.abs(a.x - b.x) >= STORM_SIZE || Math.abs(a.y - b.y) >= STORM_SIZE;
  const zones = [pick()];
  for (let tries = 0; zones.length < STORM_ZONES && tries < 200; tries++) {
    const z = pick();
    if (zones.every((o) => apart(o, z))) zones.push(z);
  }
  // Repli (jamais atteint sur 18 × 18) : la zone du coin opposé.
  if (zones.length < STORM_ZONES) zones.push({ x: map.width - STORM_SIZE - zones[0].x, y: map.height - STORM_SIZE - zones[0].y });
  return zones;
}

/**
 * Des pics de glace s'abattent sur deux zones de 5 × 5 tirées au hasard (sans chevauchement) : chaque héros qui s'y
 * tient perd 1 PV et 1 de mouvement jusqu'à la fin du tour.
 */
function iceStorm(s, rng) {
  if (s.map.meteors) return meteorRain(s, rng);
  // Hangar à vapeur : la chaîne de montage passe par la même attente (annonce, puis ICE_STORM).
  if (s.map.crates) return dropCrates(s, rng, damage);
  delete s.stormPending;
  const zones = stormZones(s.map, rng);
  const cells = zones.map((z) => Array.from({ length: STORM_SIZE * STORM_SIZE }, (_, i) => ({ x: z.x + (i % STORM_SIZE), y: z.y + Math.floor(i / STORM_SIZE) })));
  const inside = new Set(cells.flat().map((c) => `${c.x},${c.y}`));
  const hits = s.heroes.filter((h) => h.alive && h.placed && inside.has(`${h.x},${h.y}`));
  log(s, `${STORM_NAME} : les pics de glace s'abattent${hits.length ? ` sur ${hits.map((h) => h.nom).join(', ')}` : ', personne n\'est touché'}.`, 'info');
  emit(s, { type: 'storm', zones: cells, hits: hits.map((h) => h.id) });
  for (const h of hits) {
    flushOut(s, h); damage(s, h, 1, 0, null);
    if (!h.alive) continue;
    h.mods.push({ stat: 'MOUV', v: -1, until: 'tdj', src: STORM_NAME });
    emit(s, { type: 'text', heroId: h.id, text: '-1 MOUV' });
  }
}

// ---------------------------------------------------------------------------
// Verrière des constellations : la Pluie de météorites
// ---------------------------------------------------------------------------

export const METEOR_NAME = 'Pluie de météorites';
export const METEOR_SHIELD = 'Protection étoilée';
/** Côté des zones frappées, et leur nombre. */
export const METEOR_SIZE = 3, METEOR_ZONES = 3;

/** Trois zones de 3 × 3 tirées au hasard sur le sol du plateau (hors cases vides), sans se chevaucher. */
export function meteorZones(map, rng) {
  const voids = new Set(map.obstacles.filter((o) => o.void).map((o) => `${o.x},${o.y}`));
  const cellsOf = (z) => Array.from({ length: METEOR_SIZE * METEOR_SIZE }, (_, i) => ({ x: z.x + (i % METEOR_SIZE), y: z.y + Math.floor(i / METEOR_SIZE) }));
  const all = [];
  for (let y = 0; y + METEOR_SIZE <= map.height; y++) for (let x = 0; x + METEOR_SIZE <= map.width; x++) {
    if (cellsOf({ x, y }).every((c) => !voids.has(`${c.x},${c.y}`))) all.push({ x, y });
  }
  const zones = [];
  let left = all;
  while (zones.length < METEOR_ZONES && left.length) {
    const z = left[Math.min(left.length - 1, Math.floor(rng() * left.length))];
    zones.push(z);
    left = left.filter((o) => Math.abs(o.x - z.x) >= METEOR_SIZE || Math.abs(o.y - z.y) >= METEOR_SIZE);
  }
  return zones.map(cellsOf);
}

/**
 * Trois météorites frappent chacune une zone de 3 × 3 tirée au hasard : chaque héros qui s'y tient perd 1 PV et subit
 * Aveuglement. Protection étoilée : si l'une des trois tombe sur une étoile posée (de n'importe quelle équipe), les
 * Kosmo ne subissent rien de la pluie de ce tour. Sans étoile touchée, ils la subissent comme les autres.
 */
function meteorRain(s, rng) {
  delete s.stormPending;
  const zones = meteorZones(s.map, rng);
  const inside = new Set(zones.flat().map((c) => `${c.x},${c.y}`));
  const under = s.heroes.filter((h) => h.alive && h.placed && inside.has(`${h.x},${h.y}`));
  const shield = (s.stars ?? []).some((o) => inside.has(`${o.x},${o.y}`));
  const spared = shield ? under.filter(isKosmo) : [];
  const hits = under.filter((h) => !spared.includes(h));
  log(s, `${METEOR_NAME} : trois météorites s'abattent${hits.length ? ` sur ${hits.map((h) => h.nom).join(', ')}` : ', personne n\'est blessé'}.`, 'info');
  if (shield) log(s, `${METEOR_SHIELD} : une météorite a frappé une étoile${spared.length ? `, ${spared.map((h) => h.nom).join(', ')} ne subit rien` : ''}.`, 'info');
  emit(s, { type: 'storm', meteor: true, zones, hits: hits.map((h) => h.id), shield });
  for (const h of spared) emit(s, { type: 'text', heroId: h.id, text: METEOR_SHIELD });
  for (const h of hits) {
    flushOut(s, h); damage(s, h, 1, 0, null);
    if (h.alive) addCondition(s, h, 'Aveuglement', undefined, rng);
  }
}

/** Cadence de Komoh : le bonus de MOUV dès 1 cran, l'armure dès 2, le PV dès 3. */
export const CADENCE_ARMOR_AT = 2, CADENCE_HEAL_AT = 3;

/**
 * Cadence (Komoh), au début du tour de jeu : elle monte d'un cran, puis l'aura (carré de ce rayon autour de lui)
 * donne ses bonus aux alliés qui s'y trouvent, lui compris.
 */
function cadenceBeat(s) {
  for (const k of s.heroes) {
    if (!hasPassive(k, 'cadence') || !k.alive || !k.placed || isPawn(k)) continue;
    // Elle part d'un cran : 2 crans dès le premier tour de jeu.
    k.cadence = (k.cadence ?? 1) + 1;
    emit(s, { type: 'text', heroId: k.id, text: `Cadence ${k.cadence}` });
    const inAura = s.heroes.filter((a) => a.team === k.team && a.alive && a.placed && !isPawn(a) && diagDistance(k, a) <= k.cadence);
    for (const a of inAura) {
      addMod(s, a, { stat: 'MOUV', v: 1, until: 'tdj', src: 'Cadence' });
      const armor = k.cadence >= CADENCE_ARMOR_AT;
      if (armor) { a.stats.ARM += 1; a.arm += 1; a.tempArm = (a.tempArm ?? 0) + 1; }
      const healed = k.cadence >= CADENCE_HEAL_AT ? healHero(s, a, 1, k) : 0;
      // Pour l'écran : ce que la cadence lui a donné ce tour de jeu (état « Cadence de Komoh »).
      a.cadenceAura = { by: k.nom, mouv: 1, arm: armor ? 1 : 0, pv: healed > 0 ? 1 : 0 };
    }
    log(s, `${k.nom} : cadence ${k.cadence}, ${inAura.length} allié(s) dans l'aura.`, 'skill', { heroId: k.id });
  }
}

export function startTdj(s) {
  s.tdj += 1;
  s.phase = 'BATTLE';
  // Tambour de guerre : la marque « déjà visé » ne vaut que pour le tour de jeu.
  // Rosée (Brenna) : elle tombe avec le tour de jeu où elle a été posée.
  s.heroes.forEach((h) => { delete h.drumBy; if (h.rosee && h.rosee.tdj < s.tdj) delete h.rosee; });
  // Embûche (Sobek) : qui est invisible au changement de tour.
  for (const h of s.heroes) h.lurking = !!h.invisible;
  // Œil d'Urd (Grim) : la case de chacun au début du tour de jeu.
  for (const h of onField(s)) h.tdjStart = { x: h.x, y: h.y };
  // Ébranlé (il a lâché la bannière) : jusqu'à la fin du tour de jeu suivant.
  for (const h of s.heroes) if (h.shaken < s.tdj) delete h.shaken;
  // Clairière des saisons : l'été, chaque faction n'a que 5 PE.
  const season = seasonOf(s);
  const pe = season?.id === 'ete' ? SUMMER_PE : TEAM_PE;
  s.pe = { A: pe, B: pe };
  // Offrande au Soleil : l'énergie donnée à la fin du tour précédent.
  for (const team of ['A', 'B']) if (s.offeringPe?.[team]) s.pe[team] -= s.offeringPe[team];
  s.offeringPe = null;
  s.offering = null;
  // Lune décroissante : l'armée des Kosmo a 1 PE de plus pour ce tour de jeu.
  if (moonOf(s)?.id === 'decroissante') {
    for (const team of ['A', 'B']) {
      if (!s.heroes.some((h) => isKosmo(h) && h.team === team && h.alive)) continue;
      s.pe[team] += WANING_PE;
      log(s, `Lune décroissante : +${WANING_PE} PE pour les Kosmo ce tour.`, 'info');
    }
  }
  s.healUsed = { A: false, B: false };
  s.currentPlayer = s.firstPlayer;
  s.activeHeroId = null;
  s.orbHeroes = [];
  s.bonusXp = [];
  s.activations = [];
  s.portalsUsed = [];
  s.heroes.forEach((h) => Object.assign(h, {
    activated: !h.alive, moved: false, leapt: false, struck: null, ran: false, attacked: false, peSpent: 0, runRange: null,
    passiveUsed: [], skillsUsed: [], bonusMove: 0, stance: null, escape: null, portals: 0,
  }));
  // Esprit du renard (Elyth) : jour aux tours de jeu impairs, nuit aux tours pairs.
  s.heroes.forEach((h) => {
    // Crépuscule : l'attaque armée par la bascule ne se garde pas d'un tour de jeu à l'autre.
    if (h.duskFree) h.nextAttack = null;
    delete h.duskFree;
    if (hasPassive(h, 'espritDuRenard')) setFace(s, h, s.tdj % 2 ? 'jour' : 'nuit');
  });
  // Coraux de Toa : ils durent deux tours de jeu (celui de la pose et le suivant), puis tombent sans effet.
  if (s.map.obstacles.some((o) => o.coral && o.born <= s.tdj - 2)) {
    s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => !(o.coral && o.born <= s.tdj - 2)) };
  }
  // Stalagmites d'Ymir : elles tiennent deux tours de jeu (celui de la pose et le suivant), puis fondent ; ses Runes
  // de givre et sa Muraille tombent avec elles.
  if (s.map.obstacles.some((o) => o.kind === 'stalagmite' && o.born <= s.tdj - SPIKE_TURNS)) {
    s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => !(o.kind === 'stalagmite' && o.born <= s.tdj - SPIKE_TURNS)) };
    log(s, 'Les stalagmites fondent.', 'info');
    syncRunes(s);
  }
  // Peau neuve (Toa) : +1 PV au début de chaque tour de jeu.
  s.heroes.forEach((h) => {
    if (h.alive && h.placed && hasPassive(h, 'peauNeuve') && healHero(s, h, 1) > 0) log(s, `${h.nom} : Peau neuve (+1 PV).`, 'heal', { heroId: h.id });
  });
  cadenceBeat(s);
  // Shado : dans une nappe, ou sans ennemi au contact, on redevient un chat gris.
  shadoNewTdj(s);
  // Tapis dans l'ombre (Fenka) : un critique sur un ennemi au tour de jeu d'avant, +1D DEF pour tout ce tour.
  s.heroes.forEach((h) => {
    if (h.tapisTdj === undefined) return;
    const earned = h.tapisTdj === s.tdj - 1;
    delete h.tapisTdj;
    if (!earned || !h.alive) return;
    h.mods.push({ stat: 'DEF', v: 1, until: 'tdj', src: 'Tapis dans l\'ombre' });
    emit(s, { type: 'buff', heroId: h.id, stat: 'DEF', v: 1 });
    log(s, `${h.nom} : Tapis dans l'ombre (+1D DEF jusqu'à la fin du tour).`, 'skill', { heroId: h.id });
  });
  // Rempart (Akito) : il protège jusqu'à la fin du tour de jeu où il a été lancé. Automne : premier critique à refaire.
  s.heroes.forEach((h) => { delete h.rempartBy; delete h.autumnCrit; delete h.scar; });
  log(s, `— Tour de jeu ${s.tdj} —`, 'turn');
  if (s.tdj === LAST_TDJ - 1) log(s, `Avant-dernier tour : la partie se joue aux points à la fin du tour ${LAST_TDJ}.`, 'turn');
  if (s.tdj === LAST_TDJ) log(s, 'Dernier tour : les points sont comptés à la fin de ce tour.', 'turn');
  if (season) {
    log(s, `${season.nom} : ${season.effet}.`, 'info');
    emit(s, { type: 'season', season: season.id });
    // Printemps : +2 MOUV jusqu'à la fin du tour de jeu.
    if (season.id === 'printemps') s.heroes.forEach((h) => { if (h.alive) h.mods.push({ stat: 'MOUV', v: SPRING_MOUV, until: 'tdj', src: 'Printemps' }); });
  }
  // La lune des Kosmo : une phase par tour de jeu.
  const moon = moonOf(s);
  if (moon) {
    log(s, `${moon.nom} : ${moon.effet}.`, 'info');
    emit(s, { type: 'moon', moon: moon.id });
  }
  // L'Insecti-cycle des Hexapoda : tirée avant la pose des héros (applyAction, qui a les dés) ; au tour 1 son cran
  // prend effet, ensuite la roue avance d'un cran (ou va au cran choisi en fin de tour).
  if (s.insecti) { if (s.tdj > 1) advanceInsecti(s); else applyInsecti(s); }
  // Le cycle de l'oiseau des Scribs : une phase par tour de jeu.
  s.heroes.forEach((h) => { delete h.hatch; delete h.bird; });
  const bird = birdOf(s);
  if (bird) {
    log(s, `${bird.nom} : ${bird.effet}.`, 'info');
    for (const h of s.heroes) {
      if (!h.alive || !isScribs(h) || !hasPassive(h, 'cycleDeLOiseau')) continue;
      h.bird = bird.id; // repère pour ses états à l'écran
      if (bird.id === 'envolee') h.mods.push({ stat: 'MOUV', v: 1, until: 'tdj', src: bird.nom });
      else if (bird.id === 'ponte') { if (h.placed && healHero(s, h, 1) > 0) log(s, `${h.nom} : ${bird.nom} (+1 PV).`, 'heal', { heroId: h.id }); }
      else if (bird.id === 'nid') { h.stats.ARM += 1; h.arm += 1; h.tempArm = (h.tempArm ?? 0) + 1; }
      else if (bird.id === 'naissance') h.hatch = true;
    }
  }
  // Cycle des saisons (Elfes), Harmonie élémentaire (Kawaps), Établi (Gnomes) : docs/mecaniques-factions.md.
  const elf = elfSeasonOf(s), element = elementOf(s);
  for (const h of s.heroes) {
    delete h.elfSeason; delete h.element; delete h.sunSpell; delete h.overdrive; delete h.dormant;
    if (!h.alive || isPawn(h)) continue;
    if (elf && isElf(h) && hasPassive(h, 'cycleDesSaisons')) h.elfSeason = elf.id;
    if (element && isKawap(h) && hasPassive(h, 'harmonieElementaire')) {
      h.element = element.id;
      if (element.id === 'vent') h.mods.push({ stat: 'MOUV', v: 1, until: 'tdj', src: 'Vent' });
      if (element.id === 'soleil') h.sunSpell = true;
    }
  }
  if (elf) log(s, `Cycle des saisons, ${elf.saison.toLowerCase()} : ${elf.nom} (${elf.effet}).`, 'info');
  if (element) log(s, `Harmonie élémentaire, ${element.nom} : ${element.effet}.`, 'info');
  for (const team of ['A', 'B']) {
    if (hasBench(s, team) && gainCogs(s, team, 1)) log(s, `Établi : +1 rouage (${cogsOf(s, team)}).`, 'info');
    if (hasForge(s, team)) s.forge = { A: 0, B: 0, ...s.forge };
  }
  s.forgeStruck = { A: false, B: false };
  if (s.tdj === 1) initBanners(s);
  if (s.map.gate) lavaGate(s, s.tdj % 2 === 0);
  // Arène du bison : dès le tour 2, le bison esprit attend la fin de l'annonce pour charger (BISON_CHARGE).
  if (s.map.bison && s.tdj >= BISON_FROM_TDJ) s.bisonPending = true;
  // Savane du grand acacia : de même, le troupeau attend la fin de l'annonce pour traverser (HERD_RUN).
  if (s.map.migration && s.tdj >= HERD_FROM_TDJ) s.herdPending = true;
  // Ruche d'ambre : le miel du tour d'avant a séché ; dès le tour 2, la ruche attend la fin de l'annonce (HIVE_WAKE).
  delete s.honey;
  if (s.map.hive && s.tdj >= HIVE_FROM_TDJ) s.hivePending = hiveRoll(s);
  // Nécropole : les zones éveillées au tour d'avant se rendorment ; dès le tour 2, les mains attendent la fin de
  // l'annonce pour sortir (HANDS_RISE).
  delete s.handsActive;
  if (s.map.hands && s.tdj >= HANDS_FROM_TDJ) s.handsPending = true;
  // Marécage : au passage de la surface aux profondeurs (vague) et retour (souffle), dès le tour 2.
  if (s.map.depths && s.tdj >= 2) s.tidePending = depthOf(s.tdj) ? 'vague' : 'souffle';
  // Lac givré : dès le tour 2, la tempête attend la fin de l'annonce (ICE_STORM).
  if (s.map.iceStorm && s.tdj >= STORM_FROM_TDJ) s.stormPending = true;
  // Verrière des constellations : de même pour la pluie de météorites, qui passe par la même attente (ICE_STORM).
  if (s.map.meteors && s.tdj >= STORM_FROM_TDJ) s.stormPending = true;
  // Hangar à vapeur : aux tours de livraison, la chaîne de montage attend la fin de son annonce (ICE_STORM).
  if (s.map.crates && CRATE_TDJS.includes(s.tdj)) s.stormPending = true;
  // Sanctuaire des augures : les pylônes se rallument ; dès le tour 2, le présage attend la fin de l'annonce (AUGURE_OMEN).
  // (L'augure lui-même est posé par applyAction au premier tour, qui a les dés.)
  if (s.map.augure && s.augure) { s.augure.used = []; s.augure.usedBy = {}; }
  if (s.map.augure && s.tdj >= 2) s.augurePending = true;
  if (s.map.lift) liftTo(s, liftFloor(s.tdj));
  spawnGroundOrbs(s);
  if (activatable(s).length === 0) s.currentPlayer = OTHER[s.currentPlayer];
}

/**
 * Citadelle du Soleil (Qomirs) : l'offrande au Soleil, à chaque fin de tour sauf la dernière. Chaque camp choisit son
 * sacrifice : le sang d'un de ses héros (-2 PV, jamais jusqu'au K.O. ; en échange, ce héros lance +1D à sa prochaine
 * attaque) ou l'énergie (-1 PE au tour suivant, sans cible ni bénédiction). L'offrande est obligatoire : un camp ne valide pas la fin du
 * tour sans l'avoir faite (seule la fin de tour forcée, END_TDJ, la fait à sa place : l'énergie, sans bénédiction).
 */
export const OFFERING_BLOOD = 2;
export const offeringDue = (s, team) => !!s.map?.offrande && s.tdj < LAST_TDJ && !s.offering?.[team]
  && s.heroes.some((h) => h.team === team && h.alive && !isPawn(h));
function makeOffering(s, team, h, kind) {
  if (kind === 'sang') {
    h.pv -= OFFERING_BLOOD;
    emit(s, { type: 'text', heroId: h.id, text: `-${OFFERING_BLOOD} PV` });
    log(s, `Offrande au Soleil : ${h.nom} verse son sang (-${OFFERING_BLOOD} PV).`, 'skill', { heroId: h.id });
    h.nextAttack = { ...h.nextAttack, att: (h.nextAttack?.att ?? 0) + 1 };
    emit(s, { type: 'text', heroId: h.id, text: 'Béni par Inti : +1D' });
  } else {
    s.offeringPe = { ...s.offeringPe, [team]: 1 };
    log(s, `Offrande au Soleil : ${TEAM_LABEL_LOG[team]} donne 1 PE du prochain tour.`, 'skill');
  }
  s.offering = { ...s.offering, [team]: { heroId: kind === 'sang' ? h.id : null, kind } };
}
const TEAM_LABEL_LOG = { A: 'le joueur 1', B: 'le joueur 2' };
/** Fin de tour forcée (END_TDJ) : les camps qui n'ont pas fait leur offrande donnent l'énergie. */
function settleOfferings(s, teams = ['A', 'B']) {
  for (const team of teams) if (offeringDue(s, team)) makeOffering(s, team, null, 'pe');
}

const needsCleanup = (s) => (!!s.map?.offrande && s.tdj < LAST_TDJ) || s.heroes.some((h) => h.alive && !isPawn(h) && s.pe[h.team] > 0
  && h.conditions.some((c) => CONDITIONS[c.nom]?.removable))
  // Insecti-cycle : tant que le changement de cycle n'a pas servi, la fenêtre de fin de tour s'ouvre pour le proposer.
  || (s.tdj < LAST_TDJ && Object.entries(s.insecti ?? {}).some(([team, w]) => !w.shifted
    && s.heroes.some((h) => h.team === team && h.alive && h.faction === 'hexapoda' && !h.minion && !h.decoy)));

/** Fin de TDJ : malus des conditions, durées, puis TDJ suivant. */
// ---------------------------------------------------------------------------
// Fin de partie aux points
// ---------------------------------------------------------------------------

/** Dernier tour de jeu : à sa fin, si les deux camps ont encore des héros debout, on compte les points. */
export const LAST_TDJ = 14;
/** Barème : par bannière plantée, par K.O. adverse, par bannière rapportée, par orbe ramassée, par orbe en réserve. */
export const SCORE = { plant: 6, ko: 3, returned: 2, picked: 1, reserve: 1, damage: 2 };
const SCORE_LINES = [
  ['plant', 'Bannière adverse plantée'],
  ['ko', 'Héros adverses mis K.O.'],
  ['returned', 'Bannière sauvée'],
  ['picked', 'Orbes ramassées'],
  ['reserve', 'Orbes en réserve'],
  ['damage', 'Plus de dégâts infligés'],
];

/**
 * Score des deux camps : { A: { lines: [{ key, label, n, pts }], total, damage }, B: … }. Le bonus de dégâts va au
 * camp qui a infligé le plus de dégâts (PV + armure) ; à égalité, personne ne l'a.
 */
export function scoreBoard(s) {
  const sc = (t) => ({ ...emptyScore(), ...(s.score?.[t] ?? {}) });
  const dmg = { A: sc('A').damage, B: sc('B').damage };
  const board = {};
  for (const t of ['A', 'B']) {
    const c = sc(t);
    const count = { ...c, reserve: s.orbs?.[t] ?? 0, damage: dmg[t] > dmg[OTHER[t]] ? 1 : 0 };
    const lines = SCORE_LINES.map(([key, label]) => ({ key, label, n: count[key], pts: count[key] * SCORE[key] }));
    board[t] = { lines, total: lines.reduce((a, l) => a + l.pts, 0), damage: dmg[t] };
  }
  return board;
}

/** Fin du dernier tour : le plus de points l'emporte ; à égalité, le plus de PV restants (en %), puis de héros debout. */
function endOnPoints(s) {
  const board = scoreBoard(s);
  const side = (t) => {
    const hs = teamHeroes(s, t).filter((h) => !h.decoy);
    return { pv: hs.reduce((a, h) => a + (h.alive ? h.pv : 0), 0) / Math.max(1, hs.reduce((a, h) => a + h.stats.PV, 0)), up: hs.filter((h) => h.alive).length };
  };
  const a = side('A'), b = side('B');
  const diff = board.A.total - board.B.total || a.pv - b.pv || a.up - b.up;
  s.phase = 'END';
  s.endReason = 'points';
  s.winner = diff > 0 ? 'A' : diff < 0 ? 'B' : null;
  s.activeHeroId = null;
  log(s, `Fin du tour ${s.tdj} : ${board.A.total} points contre ${board.B.total}. ${s.winner ? `Victoire du joueur ${s.winner} !` : 'Match nul.'}`, 'end');
}

/** Chant de la terre (Zamba) : critiques faits ou subis dans un tour de jeu pour déclencher l'effet. */
export const SONG_CRITS = 4;

function finishTdj(s) {
  settleOfferings(s);
  s.cleanupReady = null;
  // Repère pour l'interface : ce qui suit (malus de fin de tour, nouveau tour) s'anime après la fenêtre du tour.
  emit(s, { type: 'tdjEnd', tdj: s.tdj });
  // Atelier, étage 0 (les chaudières) : les grilles à vapeur soufflent sur qui s'y tient.
  if (s.map.lift?.floor === 0) {
    for (const h of onField(s)) {
      if (h.decoy || !(s.map.vents ?? []).some((v) => v.x === h.x && v.y === h.y)) continue;
      log(s, `La grille à vapeur souffle sous ${h.nom} : -${VENT_DAMAGE} PV.`, 'condition');
      emit(s, { type: 'text', heroId: h.id, text: 'Vapeur !' });
      flushOut(s, h); damage(s, h, VENT_DAMAGE, 0, null);
    }
  }
  for (const h of s.heroes) {
    if (!h.alive || isPawn(h)) continue;
    for (const c of h.conditions) {
      const def = CONDITIONS[c.nom];
      if (def?.dot && h.alive) {
        // Bois sec (Vivécorce) : la brûlure lui coûte 1 PV de plus.
        // Malédiction (Malkhor) : un état empilé coûte 1 PV par charge.
        const n = dotOf(h, c.nom) * (c.stacks ?? 1);
        log(s, `${h.nom} perd ${n} PV (${c.nom}${c.stacks > 1 ? ` ×${c.stacks}` : ''}${dotOf(h, c.nom) > def.dot ? ', Bois sec' : ''}).`, 'condition');
        damage(s, h, n, 0, null);
      }
    }
    h.conditions = h.conditions
      .map((c) => (c.turns ? { ...c, turns: c.turns - 1 } : c))
      .filter((c) => c.turns === undefined || c.turns > 0);
    delete h.mirrorGuard;
    // Signal (Hotaru) et Étreinte des branches (Vivécorce) : jusqu'à la fin du tour de jeu.
    delete h.markedBy;
    delete h.heldBy;
    delete h.curse; // Malédiction (Malkhor) : l'écoute des critiques s'arrête, les charges posées restent
    delete h.duelWith; // Duel (Takouba) : jusqu'à la fin du tour de jeu
    delete h.extraMelee; // Roulement final (Komoh) : perdu s'il n'a pas servi
    // Brise-armure : l'armure retirée revient à la fin du tour de jeu (sans dépasser le maximum).
    if (h.brokenArm) {
      const back = Math.min(h.brokenArm, h.stats.ARM - h.arm);
      if (back > 0) { h.arm += back; emit(s, { type: 'text', heroId: h.id, text: `+${back} 🛡` }); log(s, `${h.nom} retrouve ${back} d'armure.`, 'info'); }
      delete h.brokenArm;
    }
    // Posture guerrière : l'armure temporaire s'en va (ce qu'il en reste).
    if (h.tempArm) {
      h.stats.ARM -= h.tempArm; h.arm = Math.min(h.arm, h.stats.ARM);
      delete h.tempArm;
    }
    delete h.cadenceAura;
    // `tdj+1` (Désorientation) : le malus tient encore tout le tour de jeu suivant.
    h.mods = h.mods.filter((m) => m.until !== 'tdj').map((m) => (m.until === 'tdj+1' ? { ...m, until: 'tdj' } : m));
  }
  // Fumigène à vapeur : la fumée se dissipe. Sceau de lumière : il s'éteint à la fin du tour de jeu qui suit sa pose.
  s.smokes = [];
  s.glyphs = (s.glyphs ?? []).filter((g) => g.until > s.tdj);
  // Nappes d'ombre des Shado : de même.
  expireShadows(s);
  // La Forge refroidit : -1 à la fin d'un tour de jeu où aucun Nain n'a réussi d'attaque au corps à corps.
  for (const team of ['A', 'B']) {
    if (forgeHeat(s, team) > 0 && !s.forgeStruck?.[team]) {
      s.forge[team] -= 1;
      log(s, `La forge refroidit (chaleur ${s.forge[team]}).`, 'info');
    }
  }
  // Chant de la terre (passif d'armée des Zamba) : 4 critiques faits ce tour, +1 dégât sur la première touche de
  // chacun au tour suivant ; 4 critiques subis, cette première touche ne fait aucun dégât. Les deux s'annulent.
  const song = s.songCrits; s.songCrits = null;
  for (const h of s.heroes) {
    if (!hasPassive(h, 'chantDeLaTerre')) continue;
    const up = (song?.[h.team]?.made ?? 0) >= SONG_CRITS, down = (song?.[h.team]?.taken ?? 0) >= SONG_CRITS;
    h.warSong = h.alive && !isPawn(h) && up !== down ? (up ? 'bonus' : 'malus') : null;
    if (h.warSong) {
      emit(s, { type: 'text', heroId: h.id, text: up ? 'Chant de la terre !' : 'Chant brisé' });
      log(s, up ? `${h.nom} : Chant de la terre, sa première touche du prochain tour fera +1 dégât.` : `${h.nom} : Chant brisé, sa première touche du prochain tour ne fera aucun dégât.`, 'skill', { heroId: h.id });
    }
  }
  if (s.phase !== 'END' && s.tdj >= LAST_TDJ) endOnPoints(s);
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
  // Débusqué par un effet de zone : l'interdit d'invisibilité tombe à la fin de cette activation.
  h.exposed = false;
  h.moveBody = null;
  h.stance = null;
  h.escape = null;
  h.activated = true;
  s.activations.push(h.id);
  afterActivation(s);
}

/**
 * Le héros actif. Sauf `pendingOk`, il ne doit pas avoir de choix en attente : sa posture (s'il en a une) se choisit
 * avant d'agir, et une fuite lancée se termine avant toute autre action.
 */
/**
 * Le double de Wyrn marche de son côté. Le journal le nomme comme Wyrn : l'adversaire ne doit pas savoir quel corps
 * a bougé. Pièges, réactions ennemies et portails le touchent comme un héros (un coup ennemi le dissipe).
 */
function moveDouble(s, h, d, x, y, via, rng) {
  if (d.moved) fail('Ce corps s\'est déjà déplacé ce tour.');
  const planned = movePath(s, x, y, via);
  if (!planned.length) fail('Case hors de portée.');
  const path = bumpInto(s, d, planned);
  const from = { x: d.x, y: d.y };
  ({ x, y } = path.at(-1) ?? from);
  breakEngagements(s, d);
  Object.assign(d, { x, y, moved: true });
  if (!path.length) { h.moveBody = null; return; }
  // Le corps suivant à bouger est le vrai Wyrn (s'il le peut encore).
  h.moveBody = null;
  s.lastEvent = { type: 'move', heroId: d.id, path };
  s.events.push({ type: 'move', heroId: d.id, path: [from, ...path], kind: 'walk' });
  log(s, `${h.nom} marche de ${path.length} case(s).`, 'info', { heroId: h.id, action: 'move' });
  afterMove(s, d, path, rng);
}

function requireActive(s, { pendingOk = false } = {}) {
  const h = activeHero(s);
  if (!isActive(s, h)) fail('Aucun héros activé.');
  if (!pendingOk && stancePending(s, h)) fail(`Choisissez d'abord l'effet de ${h.competences[stanceSkill(h)].nom}.`);
  if (!pendingOk && h.escape) fail(`Choisissez d'abord la case où ${h.nom} prend la fuite.`);
  return h;
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

const handlers = {
  ICE_STORM(s, action, rng) {
    if (!s.stormPending) fail('La tempête est déjà passée ce tour-ci.');
    iceStorm(s, rng);
  },
  TIDE(s, action, rng) {
    if (!s.tidePending) fail('La marée est déjà passée ce tour-ci.');
    tideSweep(s, rng);
  },
  HIVE_WAKE(s, action, rng) {
    if (!s.hivePending) fail('La ruche s\'est déjà éveillée ce tour-ci.');
    hiveWake(s, rng);
  },
  HANDS_RISE(s, action, rng) {
    if (!s.handsPending) fail('Les morts se sont déjà éveillés ce tour-ci.');
    handsRise(s, rng);
  },
  AUGURE_OMEN(s, action, rng) {
    if (!s.augurePending) fail('Le présage a déjà frappé ce tour-ci.');
    augureOmen(s, rng);
  },
  /** Le héros actif, à côté d'un pylône (ou du Grand nid), pousse l'augure d'un cran vers un camp (`dir` : -1 bleu, +1 rouge). */
  // Héros imposant : il casse une dune ennemie voisine (Séí), pour 1 PE, une fois par tour de jeu.
  BREAK_DUNE(s, { x, y }) {
    const h = requireActive(s);
    if (!isImposing(h)) fail(`${h.nom} n'est pas assez imposant pour casser une dune.`);
    if (h.duneBreakTdj === s.tdj) fail(`${h.nom} a déjà cassé une dune ce tour-ci.`);
    const d = s.map.obstacles.find((o) => o.kind === 'dune' && o.x === x && o.y === y);
    if (!d) fail('Il n\'y a pas de dune ici.');
    if (d.team === h.team) fail('On ne casse pas une dune de son camp.');
    if (!bodiesOf(s, h).some((b) => diagDistance(b, d) <= 1)) fail(`${h.nom} doit se tenir juste à côté de la dune.`);
    spend(s, h, DUNE_BREAK_COST);
    h.duneBreakTdj = s.tdj;
    s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => o !== d) };
    emit(s, { type: 'area', cells: [{ x, y }], heroId: h.id, name: 'Dune brisée' });
    log(s, `${h.nom} écrase la dune de tout son poids.`, 'skill', { heroId: h.id });
  },
  PYLON(s, { x, y, dir }) {
    const h = requireActive(s);
    const a = s.augure, pylon = s.map.augure?.pylons.find((p) => p.x === x && p.y === y);
    if (a && !a.awake) fail('L\'augure dort encore : il s\'éveille au début du tour 2.');
    if (!a || !pylon) fail('Il n\'y a pas de pylône ici : seuls les pierres levées, les mâts à l\'aigle et l\'œuf du Grand nid s\'activent.');
    const names = PYLON_NAMES[pylon.kind] ?? PYLON_NAMES.pierre;
    if (dir !== 1 && dir !== -1) fail('Vers quel camp pousser l\'augure ?');
    // Wyrn dédoublé : l'un ou l'autre de ses corps suffit.
    if (!bodiesOf(s, h).some((b) => diagDistance(b, pylon) <= 1)) fail(`${h.nom} est trop loin : il faut être juste à côté ${names.de}.`);
    if (a.used.includes(key(x, y))) fail(`${names.nom} : éteint${names.e} jusqu'au tour suivant.`);
    if (Math.abs(a.pos + dir) > AUGURE_MAX) fail(`L'augure est déjà au bout de la voie, côté ${dir < 0 ? 'bleu' : 'rouge'}.`);
    a.used.push(key(x, y));
    a.usedBy = { ...a.usedBy, [key(x, y)]: h.team };
    const from = a.pos;
    a.pos += dir;
    log(s, `${h.nom} active ${names.un} : l'augure glisse vers le camp ${dir < 0 ? 'bleu' : 'rouge'} (cran ${a.pos > 0 ? '+' : ''}${a.pos}).`, 'skill', { heroId: h.id });
    emit(s, { type: 'augure', heroId: h.id, pylon: { x, y }, from, to: a.pos });
  },
  HERD_RUN(s, action, rng) {
    if (!s.herdPending) fail('Le troupeau est déjà passé ce tour-ci.');
    herdRun(s, rng);
  },
  BISON_CHARGE(s, action, rng) {
    if (!s.bisonPending) fail('Le bison a déjà chargé ce tour-ci.');
    bisonCharge(s, rng);
  },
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

  ACTIVATE(s, { heroId }, rng) {
    if (s.phase !== 'BATTLE') fail('Ce n\'est pas la phase de combat.');
    // Cliquer le double de Wyrn active Wyrn.
    const picked = getHero(s, heroId);
    const h = isPawn(picked) ? getHero(s, picked.ownerId) : picked;
    if (!h || h.team !== s.currentPlayer) fail('Ce héros n\'appartient pas au joueur actif.');
    if (!h.alive || h.activated) fail(`${h.nom} a déjà été activé ce tour.`);
    const cur = activeHero(s);
    if (cur && (cur.moved || doubleOf(s, cur)?.moved || cur.attacked || cur.peSpent > 0 || cur.runRange || cur.skillsUsed.length || cur.stance || cur.benchUsed || cur.quenched)) {
      fail(`Terminez d'abord l'activation de ${cur.nom}.`);
    }
    s.activeHeroId = h.id;
    h.moveBody = null;
    h.skillsUsed = [];
    h.stance = null;
    h.escape = null;
    // Embûche (Sobek) : invisible depuis avant le début du tour de jeu, il peut bondir pendant cette activation.
    h.ambush = !!(h.invisible && h.lurking);
    // L'invisibilité dure jusqu'à la prochaine activation du héros.
    if (h.invisible) { h.invisible = false; log(s, `${h.nom} redevient visible.`); }
    // Grande envergure (Kuntur) : ses ailes se referment au début de son activation suivante.
    delete h.wings;
    h.critsOn = null; h.steps = 0; h.wake = false;
    // La Forge : chaleur gagnée pendant cette activation (2 au plus). L'Établi : une dépense par activation.
    h.forgeGain = 0; h.benchUsed = false; h.quenched = false;
    // Sable (Harmonie élémentaire) : l'ennemi qui commence son activation au contact d'un Kawap perd 1 MOUV.
    const sand = s.heroes.find((o) => o.alive && o.team !== h.team && o.element === 'sable' && diagDistance(o, h) <= 1);
    if (sand && !isPawn(h)) {
      h.mods.push({ stat: 'MOUV', v: -1, until: 'tdj', src: 'Sable' });
      emit(s, { type: 'text', heroId: h.id, text: 'Sable' });
      log(s, `${h.nom} : Sable de ${sand.nom} (-1 MOUV).`, 'info', { heroId: h.id });
    }
    // Point de non-retour (Wezen) : l'ennemi qui commence son activation dans le carré de 3 × 3 du trou noir perd 1 PV.
    const pit = heldByHole(s, h);
    if (pit) {
      emit(s, { type: 'text', heroId: h.id, text: 'Point de non-retour' });
      log(s, `${h.nom} : Point de non-retour de ${pit.nom} (−${NO_RETURN_DMG} PV).`, 'attack', { heroId: h.id });
      damage(s, h, NO_RETURN_DMG, 0, s.heroes.find((o) => o.id === pit.owner && o.alive) ?? null);
    }
    // Pesanteur (Rigel) : -1 MOUV pour l'ennemi qui commence son activation à 2 cases ou moins de son étoile.
    const heavy = s.heroes.find((o) => o.alive && o.team !== h.team && hasPassive(o, 'pesanteur')
      && (s.stars ?? []).some((st) => st.owner === o.id && Math.max(Math.abs(st.x - h.x), Math.abs(st.y - h.y)) <= 2));
    if (heavy) {
      h.mods.push({ stat: 'MOUV', v: -1, until: 'tdj', src: 'Pesanteur' });
      emit(s, { type: 'text', heroId: h.id, text: 'Pesanteur' });
      log(s, `${h.nom} : Pesanteur de ${heavy.nom} (-1 MOUV).`, 'info', { heroId: h.id });
    }
    // Pique-bœufs (Bogo) : au début de son activation, ses oiseaux lui retirent un état.
    if (hasPassive(h, 'piqueBoeufs') && h.conditions.length) {
      const [gone, ...rest] = h.conditions;
      h.conditions = rest;
      emit(s, { type: 'text', heroId: h.id, text: 'Purifié' });
      log(s, `${h.nom} : Pique-bœufs, il est libéré de : ${gone.nom}.`, 'heal', { heroId: h.id });
    }
    // Âme en paix (Philipp) : +1 PV au début de chacune de ses activations.
    if (hasPassive(h, 'amePaisible') && healHero(s, h, 1) > 0) log(s, `${h.nom} : Âme en paix (+1 PV).`, 'heal');
    // Miel (Mitsuki) : l'ennemi qui commence son activation dans une nappe est englué.
    stickHoney(s, h);
    // Péage (Sirius) : l'ennemi qui commence son activation dans la barrière paie.
    payToll(s, h, [h], rng);
    // Gelée royale (Mitsuki) : sur son miel, elle regagne 1 armure.
    if (hasPassive(h, 'geleeRoyale') && h.arm < h.stats.ARM && (s.glyphs ?? []).some((g) => g.honey && !g.frost && g.team === h.team && g.cells.some((c) => c.x === h.x && c.y === h.y))) {
      h.arm += 1;
      emit(s, { type: 'text', heroId: h.id, text: '+1 🛡' });
      log(s, `${h.nom} : Gelée royale (+1 armure).`, 'heal', { heroId: h.id });
    }
    // Sceau de lumière (Bromm) : l'allié qui commence son activation sur le sceau récupère des PV.
    for (const g of s.glyphs ?? []) {
      if (g.honey || g.team !== h.team || !g.cells.some((c) => c.x === h.x && c.y === h.y)) continue;
      const n = healHero(s, h, g.heal, getHero(s, g.owner));
      if (n > 0) log(s, `${h.nom} : ${g.name} (+${n} PV).`, 'heal');
    }
  },

  /** Bombardement (Zefyn) : le héros actif largue sa bombe en attente, gratuitement, pas avant le tour de jeu qui suit son marquage. */
  DROP_BOMB(s, _, rng) {
    if (s.phase !== 'BATTLE') fail('Ce n\'est pas la phase de combat.');
    const h = activeHero(s);
    if (!h) fail('Aucun héros actif.');
    if (!pendingBomb(s, h)) fail('Aucune bombe en attente.');
    if (!bombReady(s, h)) fail('La bombe pourra tomber à partir du prochain tour de jeu.');
    emit(s, { type: 'text', heroId: h.id, text: 'Bombe larguée !' });
    dropBombs(s, h, rng);
    // Le Bombardement a servi pour cette activation : pas de nouvelle zone avant la suivante.
    const index = h.competences.findIndex((c) => SKILL_DEFS[skillKey(h.nom, c.nom)]?.bomb);
    if (index >= 0 && !h.skillsUsed.includes(index)) h.skillsUsed.push(index);
  },

  /** Après « Dédoublement » : le joueur dit lequel des deux est le vrai Wyrn (`swap` : il prend la case du double). Sans trace à l'écran. */
  CHOOSE_REAL(s, { swap }) {
    const h = activeHero(s);
    if (!h?.doubleChoice) fail('Aucun double à placer.');
    h.doubleChoice = false;
    if (swap) swapDouble(s, h, doubleOf(s, h));
  },

  /** Posture du héros actif pour cette activation : `variant`, le n° de l'option choisie. Gratuit, avant toute action. */
  CHOOSE_STANCE(s, { variant }) {
    const h = requireActive(s, { pendingOk: true });
    const index = stanceSkill(h);
    if (index < 0) fail(`${h.nom} n'a pas d'effet à choisir.`);
    if (h.stance) fail('L\'effet de ce tour est déjà choisi.');
    if (h.moved || h.attacked || h.runRange || h.peSpent > 0 || h.skillsUsed.length) fail('L\'effet se choisit au début de l\'activation.');
    const comp = h.competences[index];
    if (!SKILL_DEFS[skillKey(h.nom, comp.nom)].variants[variant]) fail('Choisissez une option.');
    h.stance = { index, variant };
    const st = heroStance(h);
    log(s, `${h.nom} choisit ${comp.nom} : ${st.label}.`, 'skill', { heroId: h.id, action: 'skill', skill: index });
    emit(s, { type: 'buff', heroId: h.id, stat: 'ATT' });
    emit(s, { type: 'text', heroId: h.id, text: st.label });
  },

  START_RUN(s, _a, rng) {
    const h = requireActive(s);
    // Pas spectral : Alfred ne marche ni ne court, il se téléporte seulement.
    if (teleports(h)) fail(`${h.nom} ne court pas : il se téléporte.`);
    if (hasPassive(h, 'sansCourse')) fail(`${h.nom} est trop lourd pour courir.`);
    if (h.banner) fail(`${h.nom} porte la Grande Bannière : il ne court pas.`);
    if (h.moved) fail(`${h.nom} s'est déjà déplacé ce tour.`);
    if (isEngaged(h)) fail(`${h.nom} est engagé au CàC : désengagez-vous d'abord.`);
    if (effStat(h, 'MOUV') <= 0) fail(`${h.nom} ne peut pas bouger.`);
    if (h.runRange) fail('La course est déjà lancée.');
    spend(s, h, 1);
    const die = roll(6, rng);
    const mouv = effStat(h, 'MOUV');
    h.runRange = mouv + die;
    h.ran = true;
    s.lastEvent = { type: 'run', heroId: h.id, die, mouv };
    emit(s, { type: 'text', heroId: h.id, text: `🏃 +${die}` });
    log(s, `${h.nom} court : MOUV ${effStat(h, 'MOUV')} + 1D6 (${die}) = ${h.runRange}.`, 'info', { heroId: h.id, action: 'run', die });
  },

  MOVE(s, { x, y, path: via }, rng) {
    const h = requireActive(s);
    const body = mover(s);
    if (body !== h) { moveDouble(s, h, body, x, y, via, rng); return; }
    const bonus = onBonusMove(h);
    if (h.moved && !bonus) fail(`${h.nom} s'est déjà déplacé ce tour.`);
    const tele = teleports(h);
    if (!bonus && isEngaged(h) && !tele) fail(`${h.nom} est engagé au CàC : désengagez-vous d'abord.`);
    const planned = movePath(s, x, y, via);
    if (!planned.length) fail('Case hors de portée.');
    if (!leashAllows(s, h, { x, y })) fail(`Regard du léopard : ${h.nom} ne peut pas sortir de l'allonge de ${leopardLeash(s, h).nom} ce tour.`);
    // Ennemi invisible sur le trajet : arrêt juste avant lui, il est débusqué ; le déplacement est dépensé.
    const path = bumpInto(s, h, planned);
    const from = { x: h.x, y: h.y };
    ({ x, y } = path.at(-1) ?? from);
    if (bonus) h.bonusMove = 0;
    h.steps = (h.steps ?? 0) + path.length;
    if (bonus || tele) breakEngagements(s, h);
    Object.assign(h, { x, y, moved: true });
    if (!path.length) return;
    s.lastEvent = { type: 'move', heroId: h.id, path };
    s.events.push({ type: 'move', heroId: h.id, path: [from, ...path], kind: tele ? 'teleport' : flies(h) ? 'leap' : 'walk', ...(h.ran && !bonus ? { run: true } : {}) });
    const how = tele ? `se téléporte à ${distance(from, { x, y })} case(s)` : flies(h) ? `vole sur ${distance(from, { x, y })} case(s)` : `${bonus ? 'se replie' : h.ran ? 'court' : 'marche'} de ${path.length} case(s)`;
    log(s, `${h.nom} ${how}.`, 'info', { heroId: h.id, action: 'move' });
    afterMove(s, h, path, rng);
  },

  /** Pattes collantes : le joueur de Shinzu dit si elle suit l'ennemi qui s'est éloigné (`follow`). */
  STICKY_FOLLOW(s, { follow }) {
    const q = s.sticky;
    if (!q) fail('Aucune question en attente.');
    s.sticky = null;
    const g = getHero(s, q.heroId), e = getHero(s, q.targetId);
    if (!follow || !g?.alive || !e?.alive) { if (g) log(s, `${g.nom} reste où elle est.`); return; }
    const spot = freeAround(s, e, g, g.id)[0];
    if (!spot || !triggerPassive(g, 'pattesCollantes')) return;
    relocate(s, g, spot.x, spot.y, 'leap');
    emit(s, { type: 'text', heroId: g.id, text: 'Collée !' });
    log(s, `${g.nom} : Pattes collantes, elle se repose au contact de ${e.nom}.`, 'skill', { heroId: g.id, targetId: e.id });
  },

  /** Rempart de plumes : le joueur de Kuntur dit s'il intercepte l'attaque en attente (`intercept`). */
  FEATHER_ANSWER(s, { intercept }, rng) {
    const q = s.feather;
    if (!q || q.pick) fail('Aucune question en attente.');
    const g = getHero(s, q.heroId), t = getHero(s, q.allyId);
    if (intercept && g?.alive && t?.alive && featherCells(s, t).length) { s.feather = { ...q, pick: true }; return; }
    s.feather = null;
    if (g) log(s, `${g.nom} laisse passer l'attaque.`);
    handlers.MELEE(s, { targetId: q.allyId }, rng, { free: true });
  },

  /** Rempart de plumes : Kuntur prend la place de l'allié, envoyé sur la case libre (x, y), et subit l'attaque. */
  FEATHER_TO(s, { x, y }, rng) {
    const q = s.feather;
    if (!q?.pick) fail('Aucune interception en cours.');
    const g = getHero(s, q.heroId), t = getHero(s, q.allyId);
    if (!featherCells(s, t).some((c) => c.x === x && c.y === y)) fail(`Choisissez une case libre à ${FEATHER_RANGE} cases ou moins de ${t.nom}.`);
    s.feather = null;
    triggerPassive(g, 'rempartDePlumes');
    const spot = { x: t.x, y: t.y };
    relocate(s, t, x, y, 'leap');
    relocate(s, g, spot.x, spot.y, 'leap');
    emit(s, { type: 'text', heroId: g.id, text: 'Rempart de plumes', tone: 'gain' });
    log(s, `${g.nom} : Rempart de plumes, il prend la place de ${t.nom} et subit l'attaque.`, 'skill', { heroId: g.id, targetId: t.id });
    grantXp(s, g, 1);
    handlers.MELEE(s, { targetId: g.id }, rng, { free: true });
  },

  /** Le corps actif prend le portail voisin en (x, y) : il ressort à côté de l'autre portail, désorienté. */
  ENTER_PORTAL(s, { x, y }, rng) {
    const h = requireActive(s);
    const portal = portalAt(s.map, x, y);
    if (!portal) fail('Aucun portail sur cette case.');
    const body = mover(s);
    const why = portalBlocker(s, h, body, portal);
    if (why) fail(why);
    takePortal(s, h, body, portal, rng);
  },

  /** Wyrn dédoublé : choisit le corps qui se déplace (`double` : son double, sinon lui). */
  SELECT_BODY(s, { double }) {
    const h = requireActive(s);
    if (double && !doubleOf(s, h)) fail(`${h.nom} n'a pas de double en jeu.`);
    h.moveBody = double ? 'double' : null;
  },

  DISENGAGE(s) {
    const h = requireActive(s);
    // Pas spectral : Alfred se téléporte même engagé, il n'a pas à se désengager.
    if (teleports(h)) fail(`${h.nom} n'a pas à se désengager : il se téléporte.`);
    if (!isEngaged(h)) fail(`${h.nom} n'est pas engagé.`);
    if (h.moved) fail(`${h.nom} s'est déjà déplacé ce tour.`);
    if (heldBack(s, h)) fail(`${h.nom} est retenu par ${getHero(s, h.heldBy).nom} : il ne peut pas se désengager ce tour.`);
    const cost = disengageCost(h);
    if (cost) spend(s, h, cost);
    breakEngagements(s, h);
    log(s, `${h.nom} se désengage (${cost ? `${cost} PE` : 'gratuit'}).`, 'info', { heroId: h.id, action: 'disengage' });
  },

  MELEE(s, { targetId }, rng, { free = false } = {}) {
    const h = requireActive(s);
    const t = getHero(s, targetId);
    if (h.attacked) fail(`${h.nom} a déjà attaqué pendant cette activation.`);
    if (h.ran) fail(`${h.nom} a couru : plus d'attaque possible ce tour.`);
    if (!meleeTargets(s).some((e) => e.id === targetId)) fail('Cible hors d\'allonge.');
    // Posture (Tranchoir courroucé) : elle change le coût, les dés ou les suites de cette attaque.
    const stance = heroStance(h);
    if (!canSpend(s, h, meleeCost(h))) fail(`Plus assez de PE pour l'équipe (${meleeCost(h)} PE).`);
    // Rempart de plumes (Kuntur) : l'attaque attend que son joueur dise s'il intercepte (FEATHER_ANSWER).
    if (!free) {
      const guard = featherGuard(s, h, t);
      if (guard) {
        s.feather = { heroId: guard.id, allyId: t.id, attackerId: h.id };
        log(s, `${h.nom} attaque ${t.nom} : ${guard.nom} intercepte-t-il ?`);
        return;
      }
    }
    // Aveuglé : 1D6 avant de frapper. Sur 4+ il attaque ; sinon il frappe dans le vide : l'attaque de cette
    // activation est perdue, sans dépenser de PE.
    let blind = null;
    if (hasCondition(h, 'Aveuglement')) {
      const die = roll(6, rng);
      blind = { heroId: h.id, die, need: BLIND_NEED, success: die >= BLIND_NEED };
      if (!blind.success) {
        h.attacked = true;
        s.lastEvent = { type: 'blind', kind: 'melee', heroId: h.id, targetId: t.id, die, need: BLIND_NEED };
        // Repère : le texte flottant attend le verdict du dé.
        emit(s, { type: 'chance', heroId: h.id, index: 0 });
        emit(s, { type: 'text', heroId: h.id, text: 'Raté !' });
        log(s, `${h.nom}, aveuglé, cherche ${t.nom} (${die}) : raté, son attaque est perdue.`, 'attack', { heroId: h.id, targetId: t.id, action: 'blind', die });
        return;
      }
      log(s, `${h.nom}, aveuglé, trouve ${t.nom} (${die}).`, 'info', { heroId: h.id, targetId: t.id, action: 'blind', die });
    }
    // Double de Wyrn : s'il ne touche la cible que par son double, le coup part de la case du double.
    actFrom(h, meleeOrigin(s, h, t), () => meleeBlow(s, h, t, stance, blind, rng));
    // Cortège (Félix) : ses revenants et sa goule au contact de la cible frappent avec lui.
    if (hasPassive(h, 'cortege')) {
      let packHit = false;
      for (const m of minionsOf(s, h)) {
        if (!t.alive) break;
        if (MINIONS[m.minion].leash && m.hitTdj !== s.tdj && diagDistance(m, t) <= (m.stats.CAC || 1)) {
          packHit ||= m.minion === 'revenant';
          minionStrike(s, m, t, rng);
        }
      }
      // Les revenants frappent ensemble : dès qu'un seul a frappé, tous ont joué leur attaque du tour de jeu.
      if (packHit) for (const m of minionsOf(s, h)) if (m.minion === 'revenant') m.hitTdj = s.tdj;
    }
  },

  /** Une invocation de Félix frappe un ennemi à son contact : gratuit, une fois par tour de jeu. */
  MINION_ATTACK(s, { minionId, targetId }, rng) {
    requireActive(s);
    const m = getHero(s, minionId), t = getHero(s, targetId);
    if (!minionTargets(s, minionId).some((e) => e.id === targetId)) fail('Cette invocation ne peut pas frapper cette cible.');
    // Revenants : ils frappent ensemble. Tous ceux qui ont la cible à portée l'attaquent ; les autres sont comptés
    // comme ayant frappé aussi (dans le vide).
    if (m.minion === 'revenant') {
      const pack = minionsOf(s, getHero(s, m.ownerId)).filter((o) => o.minion === 'revenant' && o.hitTdj !== s.tdj);
      for (const o of [m, ...pack.filter((x) => x.id !== m.id)]) {
        if (o.alive && t.alive && canTarget(o, t) && diagDistance(o, t) <= (o.stats.CAC || 1)) minionStrike(s, o, t, rng);
        else o.hitTdj = s.tdj;
      }
      return;
    }
    minionStrike(s, m, t, rng);
  },

  /** Une invocation de Félix est replacée (ou le Charnier marche) : gratuit, une fois par tour de jeu. */
  MINION_MOVE(s, { minionId, x, y }, rng) {
    requireActive(s);
    const m = getHero(s, minionId);
    if (!minionMoveCells(s, minionId).some((c) => c.x === x && c.y === y)) fail('Case hors de portée pour cette invocation.');
    m.movedTdj = s.tdj;
    relocate(s, m, x, y, 'walk');
    log(s, `${m.nom} se replace.`, 'info', { heroId: m.id, action: 'move' });
    afterMove(s, m, [{ x, y }], rng);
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
    strike(s, h, t, { kind: 'ranged', basic: true }, rng);
    // Tir en course (Bok) : après son tir, il peut finir le déplacement entamé (les cases de MOUV qu'il lui reste).
    const rest = effStat(h, 'MOUV') - (h.steps ?? 0);
    if (h.alive && h.moved && rest > 0 && hasPassive(h, 'tirEnCourse')) {
      h.bonusMove = Math.max(h.bonusMove ?? 0, rest);
      log(s, `${h.nom} : Tir en course, il peut encore se déplacer de ${rest} case(s).`, 'skill', { heroId: h.id });
    }
  },

  /** Attaque de base sur une dune : elle n'a qu'1 PV et ne se défend pas, un seul dé réussi (4+) la détruit. */
  ATTACK_DUNE(s, { x, y }, rng) {
    const h = requireActive(s);
    const dune = duneTargets(s).find((d) => d.x === x && d.y === y);
    if (!dune) fail('Dune ou totem hors de portée ou hors de vue.');
    spend(s, h, dune.kind === 'melee' ? meleeCost(h) : rangedCost(h));
    h.attacked = true;
    const dice = rollMany(attackDice(h, null, dune.kind === 'melee' ? meleeStrike(h) : { kind: 'ranged' }), 6, rng);
    const hit = dice.some((d) => d >= 4);
    const target = s.map.obstacles.find((o) => o.dune && o.x === x && o.y === y);
    const totem = target?.totem, coral = !!target?.coral, crate = !!target?.crate;
    emit(s, { type: 'area', cells: [{ x, y }], heroId: h.id, name: totem ? 'Totem' : coral ? 'Corail' : crate ? 'Caisse' : 'Dune' });
    if (hit && crate) emit(s, { type: 'area', cells: [{ x, y }], heroId: h.id, name: `Éclat de caisse ${target.crate}` });
    if (hit) s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => !(o.dune && o.x === x && o.y === y)) };
    // Caisse de Zefyn brisée : elle explose, -1 PV sur les 8 cases autour.
    if (hit && crate) crateBlast(s, h, target);
    emit(s, { type: 'text', heroId: h.id, text: hit ? (totem ? 'Totem abattu !' : coral ? 'Corail brisé !' : crate ? 'Caisse brisée !' : 'Dune détruite !') : 'Raté !' });
    log(s, `${h.nom} attaque ${totem ? `un totem de ${totem}` : coral ? 'un corail' : crate ? 'une caisse' : 'une dune'} (${dice.join(', ')}) : ${hit ? (totem ? 'il tombe' : coral ? 'il se brise' : crate ? 'elle éclate' : 'elle s\'effondre') : 'raté'}.`, 'attack', { heroId: h.id });
  },

  /** Coulée (la Forge des Nains) : à 5 de chaleur, au début de son activation, un Nain trempe le métal. */
  QUENCH(s) {
    const h = requireActive(s);
    const why = quenchBlocker(s, h);
    if (why) fail(why);
    s.forge[h.team] = 0;
    h.quenched = true;
    emit(s, { type: 'text', heroId: h.id, text: 'Coulée !' });
    log(s, `${h.nom} trempe le métal : la forge retombe à 0, +${QUENCH_ARMOR} ARMURE pour chaque Nain.`, 'skill', { heroId: h.id });
    for (const d of onField(s).filter((o) => o.team === h.team && isDwarf(o) && hasPassive(o, 'forge'))) {
      const n = Math.min(QUENCH_ARMOR, d.stats.ARM - d.arm);
      if (n > 0) { d.arm += n; emit(s, { type: 'text', heroId: d.id, text: `+${n} 🛡` }); }
    }
  },

  /** L'Établi des Gnomes : une dépense de rouages par activation, sans PE. */
  BENCH(s, { use, targetId, choice }) {
    const h = requireActive(s);
    const why = benchBlocker(s, h, use);
    if (why) fail(why);
    const b = BENCH.find((x) => x.id === use);
    if (use === 'reparation') {
      const t = getHero(s, targetId ?? h.id);
      if (!repairTargets(s, h).some((o) => o.id === t?.id)) fail('Réparation : lui-même ou un Gnome au contact.');
      const n = Math.min(REPAIR_ARMOR, t.stats.ARM - t.arm);
      t.arm += n;
      t.conditions = t.conditions.filter((c) => c.nom !== 'Immobilisation');
      emit(s, { type: 'area', cells: [{ x: t.x, y: t.y }], heroId: h.id, name: 'Réparation' });
      emit(s, { type: 'text', heroId: t.id, text: n > 0 ? `+${n} 🛡` : 'Réparé' });
      log(s, `${h.nom} répare ${t.id === h.id ? 'son armure' : t.nom} (+${n} ARMURE).`, 'skill', { heroId: h.id, targetId: t.id });
    } else if (use === 'surregime') {
      if (!['die', 'range'].includes(choice)) fail('Surrégime : +1D ou +1 case de portée.');
      h.overdrive = choice;
      emit(s, { type: 'text', heroId: h.id, text: 'Surrégime' });
      log(s, `${h.nom} : Surrégime, sa prochaine compétence aura ${choice === 'die' ? '+1D' : '+1 case de portée'}.`, 'skill', { heroId: h.id });
    } else {
      s.pe[h.team] += REFIT_PE;
      emit(s, { type: 'pe', heroId: h.id, amount: REFIT_PE });
      log(s, `${h.nom} : Remise à neuf, l'armée regagne ${REFIT_PE} PE.`, 'skill', { heroId: h.id });
    }
    s.cogs[h.team] -= b.cogs;
    h.benchUsed = true;
  },

  HEAL(s, { targetId }, rng) {
    const h = requireActive(s);
    if (!h.heal) fail(`${h.nom} n'est pas soigneur.`);
    if (s.healUsed[h.team]) fail('Un soin a déjà été lancé par l\'équipe ce tour.');
    const t = getHero(s, targetId);
    if (!healTargets(s).some((a) => a.id === targetId)) fail('Allié hors de portée.');
    spend(s, h, HEAL_COST, { afterRun: true });
    const r = resolveHeal({ dice: effStat(h, 'SORT'), threshold: h.heal.threshold, critMin: critFace(h), rng });
    // Bonus d'élite (orbes) : +1 PV sur un soin réussi.
    if (r.amount > 0) r.amount += modSum(h, 'SORT_ONCE');
    // Éclosion (Cycle des saisons, printemps) : le soin d'un Elfe rend 1 PV de plus.
    if (r.amount > 0 && h.elfSeason === 'printemps') r.amount += 1;
    const before = t.pv;
    t.pv = Math.min(t.stats.PV, t.pv + r.amount);
    s.healUsed[h.team] = true;
    track(s, h, 'healed', t.pv - before);
    grantXp(s, h, critXp(s, h, r.crits));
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
    const h = requireActive(s);
    // Objet de caisse (Hangar à vapeur) : une compétence prêtée, qui disparaît une fois jouée.
    const item = h.competences[action.index]?.objet;
    castSkill(s, action, rng);
    if (item) dropItem(h);
  },

  /** Hangar à vapeur : le héros actif ouvre la caisse de matériel (x, y), à son contact (1 PE, une fois par tour). */
  OPEN_CRATE(s, { x, y }, rng) {
    const h = requireActive(s);
    openCrate(s, h, x, y, rng, { fail, spend });
  },

  /** Fuite en cours (Poudre d'escampette) : le héros actif se téléporte sur la case libre choisie. */
  ESCAPE_TO(s, { x, y }, rng) {
    const h = requireActive(s, { pendingOk: true });
    escapeTo(s, h, x, y, rng);
  },

  /** Le héros actif ramasse ce qui est posé sur la case (x, y) : les orbes du tour pour son équipe, ou une bannière. */
  PICKUP(s, { x, y }) {
    const h = requireActive(s);
    // Planter : clic sur sa base, en portant la bannière adverse, depuis la base ou une case voisine.
    const home = h.banner && baseOf(s, h.team);
    if (home && home.x === x && home.y === y) {
      if (diagDistance(h, home) > PICKUP_RANGE) fail(`${h.nom} est trop loin : il faut être sur sa base ou juste à côté.`);
      spend(s, h, PLANT_COST, { afterRun: true });
      plantBanner(s, h);
      return;
    }
    const orb = (s.groundOrbs ?? []).find((o) => o.x === x && o.y === y);
    const banner = orb ? null : bannerToPick(s, h, x, y);
    if (!orb && !banner && Object.values(s.banners ?? {}).some((b) => b.x === x && b.y === y && b.team !== h.team && ['base', 'ground'].includes(b.state)) && !h.banner) {
      if (h.shaken >= s.tdj) fail(`${h.nom} est ${SHAKEN.toLowerCase()} : il ne peut plus porter la bannière avant la fin du prochain tour.`);
      if (h.pv < h.stats.PV * BANNER_DROP_RATIO) fail(`${h.nom} est trop blessé pour porter la bannière (moins de la moitié de ses PV).`);
    }
    if (banner) {
      if (diagDistance(h, banner) > PICKUP_RANGE) fail(`${h.nom} est trop loin : il faut être sur la case ou juste à côté.`);
      const cost = bannerCost(s, banner, h);
      if (cost) spend(s, h, cost, { afterRun: true });
      if (banner.team === h.team) {
        // Sa propre bannière, tombée au sol : elle retourne à son point de départ (sa base, ou le centre).
        const home = banner.home ?? baseOf(s, h.team);
        Object.assign(banner, { state: 'base', x: home.x, y: home.y });
        scoreAdd(s, h.team, 'returned');
        emit(s, { type: 'bannerReturn', heroId: h.id, team: banner.team });
        log(s, `${h.nom} renvoie la bannière de son camp sur sa base (${cost} PE).`, 'info', { heroId: h.id, action: 'banner' });
        return;
      }
      Object.assign(banner, { state: 'carried', carrier: h.id });
      h.banner = banner.team;
      emit(s, { type: 'bannerPickup', heroId: h.id, team: banner.team });
      log(s, `${h.nom} s'empare de la bannière adverse${cost ? ` (${cost} PE)` : ''} : Porteur de Grande Bannière, il ne court plus, ne bouge que de ${BANNER_MAX_MOVE} cases au plus et ne peut pas être immobilisé.`, 'info', { heroId: h.id, action: 'banner' });
      return;
    }
    if (!orb) fail('Rien à ramasser sur cette case.');
    if (!bodiesOf(s, h).some((b) => diagDistance(b, orb) <= PICKUP_RANGE)) fail(`${h.nom} est trop loin : il faut être sur la case ou juste à côté.`);
    spend(s, h, PICKUP_COST, { afterRun: true });
    s.groundOrbs = s.groundOrbs.filter((o) => o !== orb);
    s.orbs[h.team] += orb.n;
    scoreAdd(s, h.team, 'picked', orb.n);
    // L'animation part du corps qui touche l'orbe (le vrai Wyrn ou son double) : elle ne trahit pas le vrai.
    const by = bodiesOf(s, h).find((c) => diagDistance(c, orb) <= PICKUP_RANGE) ?? h;
    emit(s, { type: 'orbPickup', heroId: by.id, x, y, amount: orb.n });
    log(s, `${h.nom} ramasse ${orb.n} orbe${orb.n > 1 ? 's' : ''} (${PICKUP_COST} PE).`, 'info', { heroId: h.id, action: 'orbs' });
  },

  END_ACTIVATION(s) {
    const h = requireActive(s, { pendingOk: true });
    log(s, `${h.nom} termine son activation.`);
    endActivation(s, h);
  },

  CLEANSE(s, { heroId, condition }) {
    if (s.phase !== 'CLEANUP') fail('La suppression de malus se fait en fin de tour.');
    const h = getHero(s, heroId);
    if (!h?.alive || !hasCondition(h, condition)) fail('Condition absente.');
    if (s.cleanupReady?.[h.team]) fail('Cette équipe a déjà validé la fin du tour.');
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

  /**
   * Fin du tour validée par une équipe (« Prêt ») : le tour ne se termine que lorsque les deux ont validé, pour
   * que personne ne ferme la fenêtre avant que l'autre (ou l'IA) ait retiré ses malus. Une fois prête, une équipe
   * ne retire plus de malus.
   */
  READY_TDJ(s, { team }) {
    if (s.phase !== 'CLEANUP') fail('Le tour n\'est pas terminé.');
    if (!['A', 'B'].includes(team)) fail('Équipe inconnue.');
    if (s.cleanupReady?.[team]) fail('Cette équipe a déjà validé la fin du tour.');
    if (offeringDue(s, team)) fail('L\'offrande au Soleil est obligatoire avant de valider la fin du tour.');
    s.cleanupReady = { ...s.cleanupReady, [team]: true };
    if (s.cleanupReady.A && s.cleanupReady.B) finishTdj(s);
  },

  /** Offrande au Soleil (Citadelle du Soleil) : `kind` « sang » (-2 PV au héros `heroId`, +1D) ou « pe » (-1 PE au tour suivant, sans cible). */
  OFFER(s, { team, heroId, kind }) {
    if (s.phase !== 'CLEANUP') fail('L\'offrande se fait en fin de tour.');
    if (!['A', 'B'].includes(team)) fail('Équipe inconnue.');
    if (s.cleanupReady?.[team]) fail('Cette équipe a déjà validé la fin du tour.');
    if (!offeringDue(s, team)) fail('Pas d\'offrande à faire.');
    if (!['sang', 'pe'].includes(kind)) fail('Offrande inconnue.');
    if (kind === 'pe') { makeOffering(s, team, null, 'pe'); return; }
    const h = getHero(s, heroId);
    if (!h?.alive || h.team !== team || isPawn(h)) fail('Choisissez un héros vivant de votre équipe.');
    if (kind === 'sang' && h.pv <= OFFERING_BLOOD) fail(`${h.nom} n'a pas assez de PV pour verser son sang.`);
    makeOffering(s, team, h, kind);
  },

  /** Fin du tour sans attendre (didacticiel, démo, tests, équipe adverse qui n'a rien à retirer). */
  /** Insecti-cycle (Hexapoda) : une fois par partie, en fin de tour, avance (dir +1) ou recule (-1) le cran du tour suivant. */
  INSECTI_SHIFT(s, { team, dir }) {
    if (![1, -1].includes(dir)) fail('Sens inconnu.');
    shiftInsecti(s, team, dir, LAST_TDJ, fail);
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
  // Éveil jumelé (Elyth : rang II de jour et de nuit) : la jumelle s'éveille avec elle, sans autre point.
  const twin = twinIndex(h, index);
  if (twin != null && !h.unlocked.includes(twin)) awakenSkill(s, h, twin, { auto });
}
/** Index de la compétence jumelle de `index` (`twin` dans SKILL_DEFS), ou null. */
function twinIndex(h, index) {
  const name = SKILL_DEFS[skillKey(h.nom, h.competences[index]?.nom)]?.twin;
  const i = name ? h.competences.findIndex((c) => c.nom === name) : -1;
  return i >= 0 ? i : null;
}

/**
 * Pas de choix, pas de clic : un point d'éveil qui ne peut débloquer qu'une seule compétence (un seul rang II
 * verrouillé pour un point du palier de 3 XP, une dernière compétence pour un point de 6 XP) l'éveille tout seul.
 */
function settleAwakenings(s) {
  if (!['BATTLE', 'CLEANUP'].includes(s.phase)) return;
  for (const h of s.heroes) {
    if (!h.alive || !h.unlocked || isPawn(h)) continue;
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

/**
 * Pattes collantes : avant une action, les ennemis au contact (diagonales comprises) de chaque héros qui a la passive
 * (pas encore servie ce tour de jeu) ; après, le premier d'entre eux qui a bougé et ne la touche plus, s'il reste une
 * case libre à son contact, ouvre la question { heroId, targetId } (action STICKY_FOLLOW).
 */
function stickyWatch(s) {
  return s.heroes.filter((g) => g.alive && g.placed && !g.decoy && hasPassive(g, 'pattesCollantes') && !g.passiveUsed.includes('pattesCollantes'))
    .flatMap((g) => enemiesOf(s, g).filter((e) => !e.decoy && diagDistance(g, e) <= 1).map((e) => ({ g: g.id, e: e.id, x: e.x, y: e.y })));
}
function stickyCheck(s, watch) {
  // La question passe par la barre d'actions du héros actif : sans activation en cours, elle n'est pas posée.
  if (s.phase !== 'BATTLE' || !isActive(s, activeHero(s))) return null;
  for (const w of watch) {
    const g = getHero(s, w.g), e = getHero(s, w.e);
    if (!g?.alive || !e?.alive || !e.placed || (e.x === w.x && e.y === w.y) || diagDistance(g, e) <= 1) continue;
    if (g.passiveUsed.includes('pattesCollantes') || !freeAround(s, e, g, g.id).length) continue;
    log(s, `${e.nom} s'éloigne de ${g.nom} : Pattes collantes, le suit-elle ?`);
    return { heroId: g.id, targetId: e.id };
  }
  return null;
}

/** Rempart de plumes (Kuntur) : portée de l'interception, et distance à laquelle l'allié est envoyé. */
export const FEATHER_RANGE = 3;
/** Cases libres où Kuntur peut envoyer l'allié `t` dont il prend la place : à 3 cases ou moins de là. */
export function featherCells(s, t) {
  const blocked = blockedCells(s, t.id), cells = [];
  for (let x = Math.max(0, t.x - FEATHER_RANGE); x <= Math.min(s.map.width - 1, t.x + FEATHER_RANGE); x++) {
    for (let y = Math.max(0, t.y - FEATHER_RANGE); y <= Math.min(s.map.height - 1, t.y + FEATHER_RANGE); y++) {
      if ((x !== t.x || y !== t.y) && !blocked.has(key(x, y))) cells.push({ x, y });
    }
  }
  return cells;
}
/**
 * Rempart de plumes : avant l'attaque de base au corps à corps de `h` sur `t`, un Kuntur allié de `t` à 3 cases ou
 * moins (passif pas encore servi ce tour de jeu, libre de bouger) peut l'intercepter. Renvoie ce Kuntur, ou null.
 * L'allié qui porte la bannière ne se déplace pas ainsi (le poids de la bannière).
 */
function featherGuard(s, h, t) {
  if (!t || t.team === h.team || t.decoy || t.minion || t.banner) return null;
  return s.heroes.find((g) => g.alive && g.placed && !g.decoy && g.team === t.team && g.id !== t.id && hasPassive(g, 'rempartDePlumes')
    && !g.passiveUsed.includes('rempartDePlumes') && !g.banner && !hasCondition(g, 'Immobilisation')
    && diagDistance(g, t) <= FEATHER_RANGE && featherCells(s, t).length) ?? null;
}

export function applyAction(state, action, rng = Math.random) {
  if (state.phase === 'END') fail('La partie est terminée.');
  const handler = handlers[action.type];
  if (!handler) fail(`Action inconnue : ${action.type}`);
  const s = structuredClone(state);
  s.seq = (state.seq ?? 0) + 1;
  s.lastEvent = null;
  s.events = [];
  // Pattes collantes (Shinzu) : tant que son joueur n'a pas dit si elle suit, rien d'autre ne se joue.
  if (state.sticky && action.type !== 'STICKY_FOLLOW') fail(`${getHero(state, state.sticky.heroId)?.nom ?? 'Shinzu'} : suit-elle l'ennemi ? Répondez d'abord.`);
  // Rempart de plumes (Kuntur) : de même tant que son joueur n'a pas dit s'il intercepte, puis où il envoie l'allié.
  if (state.feather && !['FEATHER_ANSWER', 'FEATHER_TO'].includes(action.type)) fail(`${getHero(state, state.feather.heroId)?.nom ?? 'Kuntur'} : intercepte-t-il ? Répondez d'abord.`);
  // Arène du bison : une action jouée avant la fin de l'annonce déclenche d'abord la charge.
  if (s.bisonPending && action.type !== 'BISON_CHARGE') bisonCharge(s, rng);
  if (s.herdPending && action.type !== 'HERD_RUN') herdRun(s, rng);
  // Ruche d'ambre : de même, la ruche s'éveille avant toute autre action.
  if (s.hivePending && action.type !== 'HIVE_WAKE') hiveWake(s, rng);
  // Nécropole : de même, les mains sortent avant toute autre action.
  if (s.handsPending && action.type !== 'HANDS_RISE') handsRise(s, rng);
  // Marécage : de même, la vague ou le souffle passe avant toute autre action.
  if (s.tidePending && action.type !== 'TIDE') tideSweep(s, rng);
  // Lac givré : de même, la tempête frappe avant toute autre action.
  if (s.stormPending && action.type !== 'ICE_STORM') iceStorm(s, rng);
  // Sanctuaire des augures : de même, le présage frappe avant toute autre action.
  if (s.augurePending && action.type !== 'AUGURE_OMEN') augureOmen(s, rng);
  const watch = s.phase === 'BATTLE' ? stickyWatch(s) : [];
  if (s.heroes.some((m) => m.minion && !m.alive)) s.heroes = s.heroes.filter((m) => !m.minion || m.alive);
  // Quipu des Qomirs : l'action noue un nœud, et l'offrande qu'elle termine la renforce (qomirs.js).
  const quipu = quipuBefore(s, action, rng);
  // Shado : nappes laissées, chats montrés ou regrisés (shado.js).
  const shado = shadoBefore(s, action);
  handler(s, action, rng);
  if (quipuHappened(s, action, quipu)) quipuAfter(s, action, quipu, rng);
  shadoAfter(s, action, shado, rng);
  tagGreyLog(s, shado);
  if (s.minionBursts || s.heroes.some((m) => m.minion)) settleMinions(s, rng);
  if (s.map.augure && !s.augure && s.phase === 'BATTLE') initAugure(s, rng);
  if (!s.insecti && ['PLACEMENT', 'BATTLE'].includes(s.phase) && hasHexapoda(s)) initInsecti(s, rng);
  // Hangar à vapeur : les trappes de la prochaine livraison s'allument un tour à l'avance.
  if (s.map.crates && s.phase === 'BATTLE') planCrates(s, rng);
  if (!s.sticky) s.sticky = stickyCheck(s, watch);
  // Un héros mis hors de combat pendant sa propre activation (piège, riposte…) la termine.
  const h = activeHero(s);
  if (s.phase === 'BATTLE' && h && !h.alive) endActivation(s, h);
  syncBanners(s);
  settleAwakenings(s);
  syncLanterns(s);
  syncTotems(s);
  // Bombardement (Zefyn) : hors de combat, plus personne n'actionne le largage.
  if (s.bombs?.length) s.bombs = s.bombs.filter((b) => getHero(s, b.owner)?.alive);
  // Caisses de Zefyn : chaque héros retient les sortes dont il profite (`crateAura`), pour ses pastilles et sa fiche.
  if (s.map.obstacles.some((o) => o.crate) || s.heroes.some((o) => o.crateAura)) {
    for (const o of s.heroes) {
      const auras = o.alive && o.placed ? crateAuras(s, o) : [], had = o.crateAura ?? [];
      // Le nom de la caisse au-dessus du héros : en vert quand il entre dans son aura, en rouge quand il en sort.
      if (o.alive) {
        for (const type of auras) if (!had.includes(type)) emit(s, { type: 'text', heroId: o.id, text: CRATE_NAME[type] ?? 'Caisse', tone: 'gain' });
        for (const type of had) if (!auras.includes(type)) emit(s, { type: 'text', heroId: o.id, text: CRATE_NAME[type] ?? 'Caisse', tone: 'loss' });
      }
      if (auras.length) o.crateAura = auras; else delete o.crateAura;
    }
  }
  // Kosmo : étoiles des héros tombés, murs passés, et Œil d'aigle (Altaïr : +2 de portée sur une étoile ou un trait).
  syncStars(s);
  // Ciel étoilé : bonus et malus de mouvement, de sort et d'attaque dans la zone des étoiles, selon leur nombre.
  syncStarAura(s);
  // Repères pour l'écran : `starShelter` (sur une étoile ou un trait : +1D de défense), `starMoon` (Kosmo à côté
  // d'une étoile alliée, à la pleine lune ou à la lune décroissante), `starShine` / `starDim` (allié / ennemi à côté
  // d'une étoile qui rayonne : Constellation).
  const moonNow = moonOf(s)?.id;
  for (const o of s.heroes) {
    const live = o.alive && o.placed && s.phase === 'BATTLE', foe = o.team === 'A' ? 'B' : 'A';
    const flags = {
      starShelter: live && sheltered(s, o),
      starMoon: live && isKosmo(o) && nearStar(s, o) && moonNow === 'pleine' ? moonNow : false,
      starShine: live && shining(s, o.team) && nearStar(s, o),
      starDim: live && shining(s, foe) && nearStar(s, o, 1, foe),
      // Grande envergure (Kuntur) : l'allié est dans la zone couverte par ses ailes.
      wingShield: live && s.heroes.some((g) => g.team === o.team && g.id !== o.id && wingCells(s, g).some((c) => c.x === o.x && c.y === o.y)),
    };
    for (const [k, v] of Object.entries(flags)) { if (v) o[k] = v; else delete o[k]; }
  }
  for (const o of s.heroes) {
    if (!hasPassive(o, 'oeilDAigle')) continue;
    const on = o.alive && o.placed && sheltered(s, o), has = o.mods.some((m) => m.eagle);
    if (on && !has) o.mods.push({ stat: 'DIST', v: 2, until: 'partie', src: 'Œil d\'aigle', eagle: true });
    else if (!on && has) o.mods = o.mods.filter((m) => !m.eagle);
  }
  syncDoubles(s);
  syncRunes(s);
  if (s.phase === 'BATTLE') syncCorals(s);
  return s;
}

/**
 * Runes de givre (Ymir) : +1 ARMURE (maximum compris) par stalagmite à lui encore debout à son contact, diagonales
 * comprises. Recalculé après chaque action : une stalagmite abattue, ou Ymir qui s'en éloigne, lui retire ce point.
 */
/** Stalagmites d'Ymir : nombre de tours de jeu qu'elles tiennent (celui de la pose compris). */
export const SPIKE_TURNS = 2;
/** Tours de jeu qu'il reste à une stalagmite, celui en cours compris (2 à la pose, 1 au tour suivant). */
export const spikeTurnsLeft = (s, o) => Math.max(0, (o.born ?? s.tdj) + SPIKE_TURNS - s.tdj);

function syncRunes(s) {
  for (const h of s.heroes) {
    if (!h.alive || !hasPassive(h, 'runesDeGivre')) continue;
    const n = s.map.obstacles.filter((o) => o.kind === 'stalagmite' && o.owner === h.id && diagDistance(o, h) <= 1).length;
    const delta = n - (h.runeArm ?? 0);
    if (!delta) continue;
    h.runeArm = n;
    h.stats.ARM += delta;
    h.arm = Math.max(0, Math.min(h.stats.ARM, h.arm + delta));
    emit(s, { type: 'text', heroId: h.id, text: `${delta > 0 ? '+' : ''}${delta} 🛡` });
  }
}
