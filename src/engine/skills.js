/**
 * Compétences : ciblage, zones, effets, pièges,
 * et passives déclenchées par les déplacements ou la fin d'activation.
 */
import { roll } from './dice.js';

/** Aveuglé, une compétence à jet (`blindCheck`, Croc de chaîne) ne part que sur ce résultat ou plus (1D6). */
export const BLIND_SKILL_NEED = 4;
import { key, distance, diagDistance, inBounds, isObstacle, hasLineOfSight, reachableCells, DIRS } from './grid.js';
import {
  fail, log, emit, getHero, activeHero, effStat, blockedCells, sightBlockers, onField, enemiesOf, alliesOf, hasPassive,
  honeyUnder, stickHoney, payToll,
  MINIONS, isPawn, minionsOf, spawnMinion, dispelMinion, bubblesOf,
  triggerPassive, damage, healHero, addCondition, addMod, push, slide, unmovable, freeAdjacent, freeAround, inContact, relocate, autoRetreat,
  breakEngagements, isEngaged, CONDITIONS, track, bonusXp, grantXp, doubleOf, dispelDouble, swapDouble, bodiesOf, actFrom, mirrorAbsorbs, critFace,
  hasCondition, stateCount, glowCount,
  attackDist, rangedStat, castsMagic,
  flushOut, defiedBy, seesInvisible, isFree,
} from './core.js';
import { strike, spellBonus, chanceRoll, veilIgnores, guardAbsorbs, markDrum, wingCells, wingZoneCells } from './combat.js';
import { SKILL_DEFS, skillKey, passiveIndex } from './skillDefs.js';
import { shadowExits, shadowStepBlocker, dissipateShadows, castOrigins, shadoActivationEnd, inShadow } from './shado.js';
import { skillElement, boostSkill, hasReach } from './factions.js';
import { skillRank, unlockHint, RANK_LABEL } from './ranks.js';
import {
  isKosmo, moonIs, hiddenByNewMoon, starsOf, starAt, nearStar, starLimit, starLinks, linkedStars, linkAt, around, removeStar, crossTraits, starZoneCells,
  holesOf, HOLE_SNUFF_DMG,
} from './kosmo.js';

/** Définition (éventuellement la variante choisie) de la compétence n°`index` du héros. */
export function skillDef(h, index, variant) {
  const comp = h.competences[index];
  if (!comp) return null;
  // `stolenFrom` : compétence volée par le Pillage de Korso, jouée avec la définition de son vrai propriétaire.
  // Compétence de faction : une seule définition pour toute la faction, sous la clé « *|nom ».
  const base = SKILL_DEFS[skillKey(comp.stolenFrom ?? h.nom, comp.nom)] ?? (comp.faction ? SKILL_DEFS[skillKey('*', comp.nom)] : undefined);
  if (!base) return { manual: true, pending: true, comp, cost: 0, note: 'Pas encore traduite en effets.' };
  const cost = comp.pe === 'Passif' ? 0 : parseInt(comp.pe, 10) || 0;
  const v = base.variants && variant != null ? base.variants[variant] : null;
  let def = { ...base, ...(v ?? {}), comp, cost };
  if (def.passive && !def.activePassive) return def;
  // Harmonie élémentaire (Kawaps) : la compétence de l'élément du tour est renforcée ; l'Orage allonge les portées.
  if (h.element && skillElement(comp.nom) === h.element) def = boostSkill(def, 'element');
  if (h.element === 'orage' && hasReach(def)) def = { ...def, rangeBonus: (def.rangeBonus ?? 0) + 1 };
  // Surrégime (l'Établi des Gnomes) : +1D à la frappe de sa prochaine compétence, ou +1 case de portée.
  if (h.overdrive === 'range' && hasReach(def)) def = { ...def, rangeBonus: (def.rangeBonus ?? 0) + 1, overdriven: true };
  if (h.overdrive === 'die' && def.effects?.some((e) => e.strike)) {
    def = { ...def, overdriven: true, effects: def.effects.map((e) => (e.strike ? { ...e, strike: { ...e.strike, extraDice: (e.strike.extraDice ?? 0) + 1 } } : e)) };
  }
  return def;
}

// Portée d'une compétence : diagonales comprises (comme le tir), sauf au CàC et pour les charges à portée de MOUV.
// Le corps à corps (allonge) compte les diagonales, comme les portées ; seule une portée de MOUV suit la marche.
const rangeDistance = (range) => (range === 'MOUV' ? distance : diagDistance);
const resolveRange = (h, r) => (r === 'CADENCE' ? (h.cadence ?? 0) : r === 'DIST' ? effStat(h, 'DIST') : r === 'DIST/2' ? Math.ceil(effStat(h, 'DIST') / 2) : r === 'CAC' ? effStat(h, 'CAC') : r === 'MOUV' ? effStat(h, 'MOUV') : r ?? 0);
/**
 * Zone visée au sol (on vise des cases, pas un héros : Poussière dorée, pièges, souffles en ligne…) : la zone de portée
 * est pleine. Toute case à portée se vise, sans ligne de vue, même celle du lanceur (sauf pour une ligne, qui part de
 * lui) ; seule une case bloquante ne donne rien.
 */
export const groundArea = (def) => def?.target === 'cell' && !!def.area;
const needsLos = (def) => def.los ?? (def.range !== 'CAC' && !groundArea(def));
/** Zones qui partent du lanceur dans une direction : la case visée ne donne que le sens. */
const DIRECTED = ['line', 'cone'];
/** La case du lanceur se vise-t-elle ? Zone au sol (pas une ligne, qui a besoin d'une direction). */
const ownCellOk = (def) => groundArea(def) && !DIRECTED.includes(def.area.shape);
/** Ligne (Bourrasque, Nodachi…) : on vise une case dans l'une des 4 directions droites, à `length` cases au plus. */
const offLine = (def, h, c) => DIRECTED.includes(def.area?.shape)
  && ((h.x !== c.x && h.y !== c.y) || Math.abs(c.x - h.x) + Math.abs(c.y - h.y) > def.area.length);

/**
 * Compétence épuisée : une autre compétence de son groupe d'exclusion (`def.exclusive`) a déjà été lancée pendant
 * cette activation (les trois assauts de Slam : Ruée, Tourbillon rouillé, Exécution). Renvoie le nom de celle-ci, ou null.
 */
export function skillExhaustedBy(h, index) {
  const group = skillDef(h, index)?.exclusive;
  if (!group) return null;
  const other = h.skillsUsed.find((j) => j !== index && skillDef(h, j)?.exclusive === group);
  return other == null ? null : h.competences[other].nom;
}

/** Compétence offensive : elle frappe (`strike`) ou inflige des dégâts (`dmg`). */
const isAttackSkill = (def) => [...(def.effects ?? []), ...(def.self ?? [])].some((e) => e.strike || e.dmg != null);

// Ce qui frappe, blesse, gêne un adversaire ou prépare une attaque : interdit après une course.
const HOSTILE_EFFECTS = ['dmg', 'strike', 'next', 'breakArmor', 'shredArmor', 'push', 'pull', 'pullBy', 'engage', 'surgical', 'ko'];
// Bonus qui ne servent qu'à attaquer ou à bouger : sans objet sur soi après une course (on ne peut plus ni l'un ni l'autre).
const ATTACK_OR_MOVE_STATS = ['ATT', 'TIR', 'SORT', 'DMG_ONCE', 'DMG_EACH', 'CRIT', 'REROLL', 'CAC', 'CAC_MAX', 'DIST', 'MOUV'];

/**
 * Compétence de soutien, permise après une course : elle ne fait pas de dégâts, ne lance pas d'attaque et ne met pas
 * d'état à un adversaire (Rempart d'Akito, soins, armure, purification, bonus aux alliés, invisibilité, dune, totem…).
 * Exclues : ce qui vise un ennemi ou touche une zone où il peut se trouver, les bonds, téléportations et fuites (la
 * course est déjà le déplacement), et les bonus à soi qui ne servent qu'à attaquer ou à bouger. `afterRun` dans
 * SKILL_DEFS force le choix (true ou false).
 */
export function usableAfterRun(def) {
  if (!def || def.manual || (def.passive && !def.activePassive) || def.stance) return false;
  if (def.afterRun != null) return def.afterRun;
  const forms = [def, ...(def.variants ?? [])];
  if (forms.some((f) => ['enemy', 'other'].includes(f.target) || (f.area && f.area.affects !== 'allies'))) return false;
  if (forms.some((f) => f.leap || f.teleport || f.escape || f.sprits || f.trap || f.maxPv || f.bury || ['burst', 'swarm'].includes(f.double))) return false;
  const effects = forms.flatMap((f) => f.effects ?? []), self = forms.flatMap((f) => f.self ?? []);
  if ([...effects, ...self].some((e) => HOSTILE_EFFECTS.some((k) => e[k] != null) || (e.pe ?? 0) < 0)) return false;
  // Rien d'utile après une course : sur soi, rien qu'un bonus d'attaque ou de mouvement (vol, désengagement, marche en
  // plus), éventuellement avec un état que l'on s'impose.
  const pointless = (e) => (e.mod && ATTACK_OR_MOVE_STATS.includes(e.mod.stat)) || e.cond || e.fly || e.bonusMove || e.disengage;
  const onlySelf = def.target === 'self' && !effects.length && !def.double;
  if (onlySelf && self.every(pointless)) return false;
  return true;
}

/** Peut-on lancer cette compétence maintenant ? Renvoie un message d'erreur ou null. */
/** Un totem de ce type (Kaliana) est-il déjà planté par `h` ? */
export const totemStanding = (s, h, type) => s.map.obstacles.some((o) => o.totem === type && o.owner === h.id);
/** Bombardement (Zefyn) : la bombe de `h` qui attend au-dessus de sa zone, ou undefined. */
export const pendingBomb = (s, h) => (s.bombs ?? []).find((b) => b.owner === h.id);
/** Peut-il la larguer maintenant ? Seulement à partir du tour de jeu qui suit le marquage. */
export const bombReady = (s, h) => { const b = pendingBomb(s, h); return !!b && b.tdj < s.tdj; };
/** Une caisse de cette sorte (Zefyn) est-elle déjà posée par `h` ? */
export const crateStanding = (s, h, type) => s.map.obstacles.some((o) => o.crate === type && o.owner === h.id);
/** Coût en PE d'une compétence pour ce héros, maintenant. Lune croissante : un Kosmo pose son étoile sans rien payer. */
export const skillPeCost = (s, h, def) => (h.freeSkill ? 0 : def.kosmo === 'star' && isKosmo(h) && moonIs(s, 'croissante') ? 0
  // Soleil (Harmonie élémentaire) : la première compétence de l'armée des Kawaps dans le tour coûte 1 PE de moins.
  : h.sunSpell && def.cost > 0 ? def.cost - 1 : def.cost);

/** Caisses de `h` que son Détonateur peut faire sauter : celles posées à un tour de jeu précédent. */
export const detonableCrates = (s, h) => s.map.obstacles.filter((o) => o.crate && o.owner === h.id && (o.tdj ?? 0) < s.tdj);

export function skillBlocker(s, h, index) {
  const def = skillDef(h, index);
  if (!def) return 'Compétence inconnue.';
  if (h.unlocked && !h.unlocked.includes(index)) {
    const rank = skillRank(def.comp);
    return `Verrouillée (rang ${RANK_LABEL[rank - 1]}) : à éveiller avec le ${unlockHint(rank, h)}.`;
  }
  if (def.manual) return 'Effet non automatisé.';
  // Compétence de faction : une fois par tour de jeu pour toute l'armée.
  if (def.factionOnce && s.factionSkill?.[h.team] === s.tdj) return 'Déjà lancée ce tour de jeu par un héros de la faction.';
  // Roulement final (Komoh) : il lui faut assez de cadence.
  // D'ombre en ombre (Shado) : debout dans une nappe, avec une nappe libre où ressortir. Bond d'ombre : depuis une nappe.
  if (def.shadowStep) { const why = shadowStepBlocker(s, h); if (why) return why; }
  if (def.needsShadow && !inShadow(s, h)) return 'Il doit se tenir dans une nappe d\'ombre.';
  if (def.cadenceMin && (h.cadence ?? 0) < def.cadenceMin) return `Il faut ${def.cadenceMin} crans de cadence (${h.cadence ?? 0}).`;
  if (def.stance) return 'Se choisit au début de l\'activation.';
  if (def.passive && !def.activePassive) return 'Compétence passive : elle agit toute seule.';
  if (def.face && (h.face ?? 'jour') !== def.face) return def.face === 'jour' ? 'Seulement de jour.' : 'Seulement de nuit.';
  if (def.double === 'spawn' && doubleOf(s, h)) return 'Son double est déjà en jeu.';
  if ((def.double === 'guard' || def.double === 'burst' || def.double === 'swap') && !doubleOf(s, h)) return 'Aucun double en jeu.';
  if (def.double === 'guard' && h.mirrorGuard) return 'Son double le protège déjà ce tour.';
  if (h.ran && !usableAfterRun(def)) return 'Après une course, seules les compétences de soutien (sans dégâts, attaque ni état) sont possibles.';
  // Besace d'Ohma : Décharge veut un 6, Court-circuit un 1, Surtension au moins un dé.
  if (def.needs && !(def.needs === 'any' ? (h.battery ?? []).length : (h.battery ?? []).includes(def.needs))) {
    return def.needs === 'any' ? 'Sa besace est vide.' : `Aucun ${def.needs} dans sa besace.`;
  }
  if (def.totems) {
    if (h.totemTdj === s.tdj) return 'Un seul totem par tour de jeu.';
    if (def.variants.every((v) => totemStanding(s, h, v.totem))) return 'Ses quatre totems sont déjà en jeu.';
  }
  if (def.crates) {
    if (h.crateTdj === s.tdj) return 'Une seule caisse par tour de jeu.';
    if (def.variants.every((v) => crateStanding(s, h, v.crate))) return 'Ses trois caisses sont déjà en jeu.';
  }
  if (def.detonate && !detonableCrates(s, h).length) return 'Aucune caisse posée à un tour précédent.';
  // Bombardement : une seule bombe à la fois ; marquée ce tour de jeu, elle ne peut pas encore tomber.
  if (def.bomb && pendingBomb(s, h)) return bombReady(s, h) ? null : 'Bombe en attente : elle pourra tomber à partir du prochain tour de jeu.';
  // Le porteur de la bannière ne fait que marcher : pas de bond, de charge, de téléportation, de fuite ni de double.
  if (h.banner && (def.leap || def.teleport || def.escape || def.double || def.vault || def.chargeLine || def.swap)) return 'Avec la bannière, on ne peut que marcher.';
  // La bannière se voit de loin : son porteur ne peut pas se rendre invisible.
  if (h.banner && [...(def.self ?? []), ...(def.effects ?? [])].some((e) => e.invisible)) return 'Avec la bannière, on ne peut pas se rendre invisible.';
  // Compétence à souffler (`rest: n`) : indisponible pendant les n tours de jeu qui suivent son usage.
  const usedAt = def.rest ? h.restedAt?.[index] : null;
  if (usedAt != null && s.tdj > usedAt && s.tdj - usedAt <= def.rest) return `Lancée au tour précédent : de nouveau disponible au tour ${usedAt + def.rest + 1}.`;
  // Sagaie (Dzata), ancienne règle : sa lance est au sol, plus d'attaque avant de l'avoir ramassée.
  if (h.spearAt && isAttackSkill(def)) return 'Désarmée : ramassez d\'abord la lance.';
  // Cuir tanné (Kifaru) : au plafond d'armure, la compétence ne se lance plus.
  const tan = (def.self ?? []).find((e) => e.tan)?.tan;
  if (tan && h.stats.ARM >= tan.max) return `Cuir au maximum (${tan.max} d'armure).`;
  // Embûche (Sobek) : seulement s'il a passé le changement de tour sous l'eau, invisible.
  if (def.ambush && !h.ambush) return 'Il doit avoir commencé le tour de jeu invisible.';
  if (def.dismiss && !minionsOf(s, h).length) return 'Aucune invocation à renvoyer.';
  // Folie furieuse (Marama) : autant de dés que de PV perdus.
  if (def.effects?.some((e) => e.strike?.dice === 'LOST_PV') && h.pv >= h.stats.PV) return 'Elle n\'a perdu aucun PV.';
  if (def.suck && !bubblesOf(s, h).length) return 'Aucune bulle d\'air en jeu.';
  // Qomirs : Le Compte est bon demande six nœuds ; les compétences de Killari coûtent des PV qu'il doit avoir.
  if (def.needKnots && (h.knots?.length ?? 0) < def.needKnots) return `Il lui faut ${def.needKnots} nœuds sur son quipu.`;
  if (def.blood && h.pv <= def.blood) return `Il lui faut plus de ${def.blood} PV pour verser son sang.`;
  if (def.recolor && !(h.knots?.length)) return 'Aucun nœud à changer.';
  if (def.summon === 'revenant' && minionsOf(s, h).filter((m) => m.minion === 'revenant').length >= MINIONS.revenant.max) return 'Il a déjà ses trois revenants.';
  if (def.summon === 'revenant' && !summonSpots(s, h).length) return 'Aucune case libre autour de lui.';
  if (def.preyOnly && !getHero(s, h.preyId)?.alive) return 'Aucune proie : elle doit d\'abord blesser un ennemi.';
  if (def.activePassive) {
    if (!def.repeat && h.passiveUsed.includes(def.comp.nom)) return 'Déjà utilisée ce tour.';
  } else if (!def.repeatable && h.skillsUsed.filter((i) => i === index).length >= (def.repeatStar ? starLimit(h) : 1)) return 'Déjà utilisée pendant cette activation.';
  if ((def.kosmo === 'constellation' || def.kosmo === 'fullMoon' || def.kosmo === 'ricochet') && !starsOf(s, h.team).length) return 'Aucune étoile en jeu.';
  if (def.starCells && !starsOf(s, h.team).length) return 'Aucune étoile en jeu.';
  if (def.needsHole && !holesOf(s, h.team).some((o) => o.owner === h.id)) return 'Son trou noir n\'est pas en jeu.';
  // Lame ensorcelée (Flink) : après elle, plus aucune attaque, ni de base ni par une compétence qui frappe ou blesse.
  const finalBlow = h.skillsUsed.find((j) => skillDef(h, j)?.lastAttack);
  if (finalBlow != null && isAttackSkill(def)) return `${h.competences[finalBlow].nom} a été sa dernière attaque de l'activation.`;
  const spentBy = skillExhaustedBy(h, index);
  if (spentBy) return `Épuisé : ${spentBy} a déjà servi pendant cette activation.`;
  // Aveuglé : portée 0, les compétences à la portée (DIST) ne se lancent plus (sinon seule sa propre case resterait visable).
  if ((def.range === 'DIST' || def.range === 'DIST/2') && resolveRange(h, def.range) === 0) {
    return hasCondition(h, 'Aveuglement') ? 'Aveuglé : portée 0, rien ne se vise à distance.' : 'Portée 0 : rien ne se vise à distance.';
  }
  // Souffle retenu (Amanda) : impossible après un déplacement, pour ne pas payer un tir sans son bonus.
  if (def.still && (h.moved || h.leapt)) return 'Impossible après un déplacement pendant cette activation.';
  // Débusqué par un effet de zone : pas d'invisibilité pendant cette activation (et aucun PE dépensé pour rien).
  // Crépuscule (Elyth) : se lance avant d'attaquer, pas pour frapper une seconde fois gratuitement.
  if (def.beforeAttack && h.attacked) return `${h.nom} a déjà attaqué pendant cette activation : ${def.comp.nom} se lance avant l'attaque.`;
  if (h.exposed && (def.self ?? []).some((e) => e.invisible)) return 'Débusqué : impossible de disparaître pendant cette activation.';
  if (s.pe[h.team] < skillPeCost(s, h, def)) return 'Plus assez de PE.';
  if (def.pillage && !skillTargets(s, h, index).some((id) => lootOptions(s, h, getHero(s, id)).length)) return 'Aucun butin à portée.';
  if (def.coralTide && !s.map.obstacles.some((o) => o.coral && o.owner === h.id)) return 'Aucun corail en jeu.';
  if ((def.target !== 'self') && skillTargets(s, h, index).length === 0) return def.maxPv ? `Aucun ennemi à ${def.maxPv} PV ou moins à portée.` : 'Aucune cible à portée.';
  return null;
}

/** Fosse d'Oktav la plus proche de `t` parmi celles qui le touchent (diagonales comprises), ou undefined. */
const pitNear = (s, t) => s.map.obstacles.filter((o) => o.pit && !o.coral && diagDistance(o, t) <= 1).sort((a, b) => distance(a, t) - distance(b, t))[0];

/** Écholocation (Tavaké) : il voit les ennemis invisibles à 3 cases ou moins. */
const visibleTo = (h, t) => t.team === h.team || !t.invisible || seesInvisible(h, t);

/** Voltige (Kito) : la case de l'autre côté de `t`, où il retombe ; null si elle n'est pas libre. */
export function vaultCell(s, h, t) {
  if (diagDistance(h, t) !== 1) return null;
  const c = { x: 2 * t.x - h.x, y: 2 * t.y - h.y };
  return isFree(s, c.x, c.y) ? c : null;
}
/** Roulade de la mort (Sobek) : la case dans le dos de Sobek, à l'opposé de `t`, où il le rejette ; null si elle n'est pas libre. */
export function tossCell(s, h, t) {
  if (diagDistance(h, t) !== 1) return null;
  const c = { x: 2 * h.x - t.x, y: 2 * h.y - t.y };
  return isFree(s, c.x, c.y) ? c : null;
}
/** Charge (Kifaru) : la cible est sur une ligne droite, en rang, en colonne ou en diagonale. */
const aligned = (h, t) => h.x === t.x || h.y === t.y || Math.abs(h.x - t.x) === Math.abs(h.y - t.y);

/** Cibles possibles : liste de héros (id) ou de cases selon `def.target`. */
export function skillTargets(s, h, index, variant, { alone = false } = {}) {
  const def = skillDef(h, index, variant);
  if (!def || def.target === 'self') return [];
  const r = resolveRange(h, def.range) + (def.rangeBonus ?? 0), rawDist = rangeDistance(def.range);
  // `blockers` : cases occupées (pour poser quelque chose) ; `sight` : ce qui coupe la vue d'une compétence, le
  // décor seul (les héros ne gênent pas les sorts).
  const blockers = sightBlockers(s);
  // Fumigène à vapeur (Fenka) : elle voit à travers le décor de sa fumée.
  const sight = smokeClear(s, h, sightBlockers(s, { heroes: false }));
  // Double de Wyrn : la portée et la vue se mesurent depuis l'un ou l'autre corps (sauf `alone` ou un bond).
  // L'ombre d'abord (Sayeh) : ses compétences partent aussi de chaque nappe d'ombre de son équipe.
  const bodies = alone || !fromEitherBody(def) ? [h] : [...bodiesOf(s, h), ...castOrigins(s, h)];
  const dist = (_, c) => Math.min(...bodies.map((b) => rawDist(b, c)));
  const sees = (c) => !needsLos(def) || bodies.some((b) => (distance(b, c) === 0 || hasLineOfSight(b, c, sight)) && rawDist(b, c) <= r);
  // D'ombre en ombre (Shado) : les nappes libres de son équipe à 6 cases ou moins.
  if (def.shadowStep) return shadowExits(s, h);
  // Ressac (Onu) : n'importe quelle case d'une de ses bulles, où qu'elle soit.
  if (def.suck && !def.suck.all) return bubblesOf(s, h).flatMap((b) => b.cells);
  // Bac à sable (Séí) : ses dunes, où qu'elles soient.
  if (def.duneMove) return dunesOf(s, h).map((o) => ({ x: o.x, y: o.y }));
  // Détonateur (Zefyn) : ses caisses posées à un tour précédent, où qu'elles soient.
  if (def.detonate) return detonableCrates(s, h).map((o) => ({ x: o.x, y: o.y }));
  // Kosmo : compétences qui visent une étoile alliée, une case de trait, ou l'étoile au bout d'un trait (Filante).
  if (def.starCells) {
    const mine = starsOf(s, h.team), near = (c) => rawDist(h, c) <= r;
    if (def.starCells === 'star') return mine.filter(near).map((o) => ({ x: o.x, y: o.y }));
    if (def.starCells === 'trait') {
      const seen = new Set();
      return starLinks(s, h.team).flatMap((l) => l.cells).filter((c) => near(c) && !seen.has(key(c.x, c.y)) && seen.add(key(c.x, c.y)));
    }
    return mine.filter((o) => diagDistance(o, h) <= 1).flatMap((o) => linkedStars(s, o))
      .filter((o, i, all) => all.indexOf(o) === i && diagDistance(o, h) > 1 && starLanding(s, o, h))
      .map((o) => ({ x: o.x, y: o.y }));
  }
  if (def.target === 'cell' || def.target === 'freeCell') {
    const cells = [];
    const loose = new Set(def.crate ? [...Object.values(s.banners ?? {}).filter((b) => b.state !== 'carried'), ...(s.groundOrbs ?? [])].map((o) => key(o.x, o.y)) : []);
    for (let x = 0; x < s.map.width; x++) {
      for (let y = 0; y < s.map.height; y++) {
        const d = dist(h, { x, y });
        if ((d === 0 && !ownCellOk(def)) || d > r || isObstacle(s.map, x, y) || offLine(def, h, { x, y })) continue;
        if (def.target === 'freeCell' && blockers.has(key(x, y))) continue;
        // Caisse larguée (Zefyn) : jamais sur une bannière au sol ni sur une orbe, qu'elle rendrait imprenables.
        if (def.crate && loose.has(key(x, y))) continue;
        // Kosmo : une étoile ne se pose pas sur une autre ; le Compas veut une étoile alliée à 3 cases ou moins.
        if ((def.kosmo === 'star' || def.kosmo === 'compas') && starAt(s, x, y)) continue;
        if (def.kosmo === 'compas' && !starsOf(s, h.team).some((o) => diagDistance(o, { x, y }) <= 3)) continue;
        if (sees({ x, y })) cells.push({ x, y });
      }
    }
    return cells;
  }
  return onField(s).filter((t) => {
    // Le poids de la bannière : un allié ne peut pas attirer son porteur jusqu'à lui (Rassemblement de Drill).
    if (def.moveTarget === 'caster' && t.banner && t.team === h.team) return false;
    // Échange (Zefyn) : pas avec l'allié qui porte la bannière, ni avec un ennemi que rien ne déplace ; sur un
    // ennemi il coûte plus cher, il faut donc avoir de quoi payer.
    if (def.swap && ((t.banner && t.team === h.team) || t.decoy || unmovable(t, h) || (t.team !== h.team && s.pe[h.team] < (def.enemyCost ?? def.cost)))) return false;
    // Œil d'Urd (Grim) : il faut une case de départ, libre, ailleurs que là où il est ; jamais le porteur de la bannière.
    if (def.rewind && (t.decoy || t.banner || !t.tdjStart || (t.tdjStart.x === t.x && t.tdjStart.y === t.y) || !isFree(s, t.tdjStart.x, t.tdjStart.y)
      || (t.team !== h.team && (unmovable(t, h) || s.pe[h.team] < (def.enemyCost ?? def.cost))))) return false;
    // Déjà-vu (Grim) : il lui faut une attaque subie pendant ce tour de jeu.
    if (def.dejaVu && !(t.lastBlow?.tdj === s.tdj && t.lastBlow.dmg > 0)) return false;
    if (def.target === 'enemy' && (t.team === h.team || !visibleTo(h, t))) return false;
    // Nouvelle lune : un Kosmo ennemi ne peut pas être visé à plus de 4 cases.
    if (t.team !== h.team && hiddenByNewMoon(s, h, t)) return false;
    // Portail (Sirius) : un allié sur une étoile ou à côté, sans ennemi à son contact, sans bannière, avec une autre étoile où arriver.
    if (def.kosmo === 'portal' && (t.decoy || t.banner || !nearStar(s, t) || enemiesOf(s, t).some((e) => diagDistance(e, t) <= 1) || !portalCells(s, t).length)) return false;
    // Conjonction (Sirius) : chacun à côté d'une étoile de Sirius ; ni porteur de bannière, ni ennemi que rien ne déplace.
    if (def.kosmo === 'conjunction' && (t.decoy || t.banner || !nearStar(s, t, 1, h.team) || (t.team !== h.team && unmovable(t, h)))) return false;
    // Coup de corne (Kifaru) : il perce l'armure, il lui faut donc une cible qui en a encore.
    if (def.armoredOnly && !(t.arm > 0)) return false;
    // Roulement final (Komoh) : pour un allié qui a encore son activation à jouer.
    if (def.freshOnly && (t.activated || t.extraMelee)) return false;
    // Ligne de mire (Amanda) : ses compétences de tir non plus ne visent pas un ennemi à 2 cases ou moins.
    if (hasPassive(h, 'ligneDeMire') && def.effects?.some((e) => e.strike?.kind === 'ranged') && diagDistance(h, t) <= 2) return false;
    if (def.target === 'ally' && (t.team !== h.team || t.id === h.id)) return false;
    if (def.target === 'allyOrSelf' && t.team !== h.team) return false;
    if (def.target === 'other' && (t.id === h.id || !visibleTo(h, t))) return false;
    // Défi (Bogo) : défié, ses compétences de corps à corps ne visent que Bogo.
    if (def.target === 'enemy' && def.range === 'CAC' && defiedBy(s, h) && defiedBy(s, h).id !== t.id) return false;
    if (def.preyOnly && h.preyId !== t.id) return false;
    if (def.vault && !vaultCell(s, h, t)) return false;
    if (def.toss && !tossCell(s, h, t)) return false;
    if (def.straight && !aligned(h, t)) return false;
    // Précision chirurgicale : une fois par partie et par héros (seulement si elle a réussi).
    if (def.oncePerTarget && (h.surgical ?? []).includes(t.id)) return false;
    if (dist(h, t) > r && !(def.range === 'CAC' && inContact(h, t))) return false;
    if (def.leap === 'toTarget' && !freeAdjacent(s, t, h, h.id).length && distance(h, t) > 1) return false;
    if (def.bury && !pitNear(s, t)) return false;
    if (def.maxPv && t.pv > def.maxPv) return false;
    // Scarification (Skara) : une seule par allié et par tour de jeu, et il doit lui rester au moins 1 PV.
    if (def.scar && (t.scar || t.pv <= def.scar)) return false;
    if (def.needsCond && !t.conditions.some((c) => c.nom === def.needsCond)) return false;
    if (def.prism && !stateCount(t)) return false; // Prisme : rien à briser sur une cible sans état
    return sees(t);
  }).map((t) => t.id);
}

/** Cases de portée à afficher (bleu / bleu pâle hors de vue). */
export function skillRangeCells(s, h, index, variant) {
  const def = skillDef(h, index, variant);
  if (!def || def.target === 'self' || def.detonate) return [];
  const r = resolveRange(h, def.range) + (def.rangeBonus ?? 0), dist = rangeDistance(def.range);
  const blockers = sightBlockers(s, { heroes: false });
  const cells = [];
  for (let x = Math.max(0, h.x - r); x <= Math.min(s.map.width - 1, h.x + r); x++) {
    for (let y = Math.max(0, h.y - r); y <= Math.min(s.map.height - 1, h.y + r); y++) {
      const d = dist(h, { x, y });
      if (d > r || (d === 0 && def.target !== 'allyOrSelf' && !ownCellOk(def)) || isObstacle(s.map, x, y) || offLine(def, h, { x, y })) continue;
      cells.push({ x, y, los: !needsLos(def) || d === 0 || hasLineOfSight(h, { x, y }, blockers) });
    }
  }
  // Compétence de corps à corps : l'ennemi engagé au contact en diagonale est à portée.
  if (def.range === 'CAC') {
    enemiesOf(s, h).filter((e) => inContact(h, e) && !cells.some((c) => c.x === e.x && c.y === e.y))
      .forEach((e) => cells.push({ x: e.x, y: e.y, los: true }));
  }
  return cells;
}

/** Sens (sx, sy) d'une zone dirigée : du lanceur vers la case visée, sur l'axe dominant. */
const aimDir = (h, c) => { const dx = c.x - h.x, dy = c.y - h.y; return Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]; };

/**
 * Cases touchées par une zone centrée sur `c` (ou autour de `origin` pour les rayons). Le décor en est exclu, sauf
 * avec `dunes` : les dunes et totems (1 PV) y restent, pour qu'une zone de dégâts puisse les abattre.
 */
export function areaCells(s, h, area, c, { dunes = false } = {}) {
  const cells = [];
  const dune = (x, y) => dunes && s.map.obstacles.some((o) => o.dune && o.x === x && o.y === y);
  const add = (x, y) => { if (inBounds(s.map, x, y) && (!isObstacle(s.map, x, y) || dune(x, y))) cells.push({ x, y }); };
  if (area.shape === 'radius') {
    // 'CADENCE' (Komoh) : le rayon de son aura, diagonales comprises.
    const r = area.r === 'CADENCE' ? (h.cadence ?? 0) : area.r === 'CAC' ? effStat(h, 'CAC') : area.r === 'DIST' ? effStat(h, 'DIST') : area.r;
    const o = c ?? h;
    for (let x = o.x - r; x <= o.x + r; x++) {
      // Zone à l'allonge (« autour de vous au CàC ») ou à la portée (Synchronie) : diagonales comprises.
      const d = area.r === 'CAC' || area.r === 'DIST' || area.r === 'CADENCE' ? diagDistance : distance;
      for (let y = o.y - r; y <= o.y + r; y++) if (d(o, { x, y }) <= r) add(x, y);
    }
  } else if (area.shape === 'square') {
    const lo = -Math.floor((area.size - 1) / 2);
    const o = c ?? h; // `at: 'self'` : carré centré sur le lanceur
    for (let dx = lo; dx < lo + area.size; dx++) for (let dy = lo; dy < lo + area.size; dy++) add(o.x + dx, o.y + dy);
  } else if (area.shape === 'line') {
    const dx = c.x - h.x, dy = c.y - h.y;
    const [sx, sy] = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
    for (let i = 1; i <= area.length; i++) {
      // `stopAtWall` (charges) : la ligne s'arrête au premier décor.
      if (area.stopAtWall && (!inBounds(s.map, h.x + sx * i, h.y + sy * i) || (isObstacle(s.map, h.x + sx * i, h.y + sy * i) && !dune(h.x + sx * i, h.y + sy * i)))) break;
      add(h.x + sx * i, h.y + sy * i);
    }
    // `both` (Volte-face) : la même ligne dans le dos du lanceur.
    if (area.both) for (let i = 1; i <= area.length; i++) add(h.x - sx * i, h.y - sy * i);
  } else if (area.shape === 'cone') {
    // Éventail (Gueule de l'enfer) : `width` cases de large, sur `length` cases devant le lanceur.
    const [sx, sy] = aimDir(h, c);
    const half = Math.floor((area.width - 1) / 2);
    for (let i = 1; i <= area.length; i++) for (let w = -half; w <= half; w++) add(h.x + sx * i + sy * w, h.y + sy * i + sx * w);
  }
  return cells;
}

/**
 * Une zone visée sur une case (L'heure du gel, pièges…) ne déborde pas de la portée de la compétence : ses cases
 * hors de portée sont retirées (effet comme aperçu). Mesurée depuis la case de `h` (le corps qui lance).
 */
export function clipToRange(h, def, cells) {
  // Une ligne part du lanceur : la case visée n'en donne que la direction (Nodachi), elle n'est pas rognée.
  if (!['cell', 'freeCell'].includes(def?.target) || def.area?.at === 'self' || DIRECTED.includes(def.area?.shape) || def.range == null) return cells;
  const r = resolveRange(h, def.range) + (def.rangeBonus ?? 0), dist = rangeDistance(def.range);
  return cells.filter((c) => { const d = dist(h, c); return (d > 0 || ownCellOk(def)) && d <= r; });
}

/** Une bulle d'Onu se referme sur `caught` : elle éclate, chacun perd 1 PV et, sur 4+, est immobilisé. */
function burstBubble(s, h, b, caught, rng) {
  s.glyphs = (s.glyphs ?? []).filter((g) => g !== b && g.id !== b.id);
  emit(s, { type: 'area', cells: b.cells, heroId: h.id, name: 'Bulle d\'air (éclate)' });
  log(s, `La bulle d'air se referme sur ${caught.map((t) => t.nom).join(', ')} et éclate.`, 'skill', { heroId: h.id });
  caught.forEach((t) => { if (t.alive) applyEffects(s, h, t, [{ dmg: 1 }, { cond: 'Immobilisation', chance: 4 }], rng); });
}
/**
 * Courant d'Onu : la bulle `b` aspire de `pull` cases chaque ennemi à `reach` cases ou moins de son centre (les plus
 * proches d'abord). Ceux qui finissent dedans sont pris, et la bulle éclate.
 */
function suckInto(s, h, b, { reach, pull }, rng, only = null) {
  const foes = enemiesOf(s, h).filter((e) => diagDistance(e, b) <= reach && (!only || only.includes(e.id))).sort((x, y) => diagDistance(x, b) - diagDistance(y, b));
  emit(s, { type: 'area', cells: b.cells, heroId: h.id, name: 'Courant' });
  for (const e of foes) {
    if (unmovable(e, h)) { emit(s, { type: 'text', heroId: e.id, text: 'Inébranlable' }); continue; }
    flushOut(s, e);
    const n = drawToward(s, e, b, pull);
    if (n) log(s, `${e.nom} est aspiré de ${n} case(s) vers la bulle.`, 'skill', { heroId: h.id, targetId: e.id });
  }
  const caught = enemiesOf(s, h).filter((e) => b.cells.some((c) => c.x === e.x && c.y === e.y));
  if (caught.length) burstBubble(s, h, b, caught, rng);
  else log(s, 'Le courant ne prend personne : la bulle reste.');
}

/**
 * Ressac et Maelström : où finirait chaque ennemi si le courant partait maintenant, sans rien jouer (pour l'aperçu sur
 * le plateau). `bubbleIds` : les bulles regardées. Ressac (une bulle au choix) : chacune est essayée seule ; Maelström
 * (toutes ensemble) : chaque ennemi ne suit que la bulle la plus proche, comme au lancement.
 * Rend [{ id, bubbleId, from, to, caught, fixed }] : `caught` s'il finit dans la bulle, `fixed` s'il est inébranlable.
 */
export function suckPreview(state, heroId, suck, bubbleIds) {
  const out = [];
  const run = (ids) => {
    const s = structuredClone(state), h = getHero(s, heroId);
    const picked = bubblesOf(s, h).filter((b) => ids.includes(b.id));
    const nearest = (e) => picked.filter((b) => diagDistance(e, b) <= suck.reach).sort((x, y) => diagDistance(e, x) - diagDistance(e, y))[0];
    const share = new Map(picked.map((b) => [b.id, []]));
    enemiesOf(s, h).forEach((e) => { const b = nearest(e); if (b) share.get(b.id).push(e); });
    for (const b of picked) {
      for (const e of share.get(b.id).sort((x, y) => diagDistance(x, b) - diagDistance(y, b))) {
        const from = { x: e.x, y: e.y }, fixed = !!unmovable(e, h);
        if (!fixed) drawToward(s, e, b, suck.pull);
        out.push({ id: e.id, bubbleId: b.id, from, to: { x: e.x, y: e.y }, fixed, caught: b.cells.some((c) => c.x === e.x && c.y === e.y) });
      }
    }
  };
  if (suck.all) run(bubbleIds); else bubbleIds.forEach((id) => run([id]));
  return out;
}

/** Cases libres à 2 cases ou moins de Félix, les plus proches d'abord : où sortent ses revenants. */
function summonSpots(s, h) {
  const spots = [];
  for (let x = h.x - 2; x <= h.x + 2; x++) for (let y = h.y - 2; y <= h.y + 2; y++) if (isFree(s, x, y)) spots.push({ x, y });
  return spots.sort((a, b) => diagDistance(a, h) - diagDistance(b, h) || distance(a, h) - distance(b, h));
}

/**
 * Héros d'une zone filtrés selon `affects`, lanceur exclu. Une zone ne vise personne : elle touche aussi les
 * invisibles. L'ennemi invisible pris dedans est débusqué (voir flushOut).
 */
function heroesIn(s, h, cells, affects) {
  const set = new Set(cells.map((c) => key(c.x, c.y)));
  const hit = onField(s).filter((t) => t.id !== h.id && set.has(key(t.x, t.y))
    && (affects === 'all' || (affects === 'enemies' ? t.team !== h.team : t.team === h.team)));
  // Une zone qui frappe le sol débusque tous ceux qu'elle touche, alliés compris (zone « tout le monde ») ; une zone
  // réservée aux alliés (soin, bonus) ne débusque personne.
  if (affects !== 'allies') for (const t of hit) flushOut(s, t);
  // Elle dissipe aussi les nappes d'ombre adverses (Shado) qu'elle couvre.
  if (affects !== 'allies' && affects !== 'none') dissipateShadows(s, h, cells);
  return hit;
}

/** Bonus des sorts offensifs (élite, Afflux de mana, Gribouillage) : voir combat.js. */
export { spellBonus };

/** Effets d'une compétence sur `t`, sans ses dégâts directs si un Bouclier vivant voisin les absorbe (les états passent). */
function afterGuard(s, h, t, effects, rng) {
  if (!(effects ?? []).some((e) => e.dmg) || !guardAbsorbs(s, h, t, rng)) return effects;
  return effects.filter((e) => !e.dmg);
}

/** Applique une liste d'effets d'un lanceur `h` sur `t`. */
export function applyEffects(s, h, t, effects, rng) {
  // Le double de Wyrn ne subit rien : la première compétence ennemie qui le touche le dissipe.
  if (t.decoy) { if (t.team !== h.team && effects?.length) dispelDouble(s, t); return; }
  // Reflet sacrifié : une compétence ennemie qui vise Wyrn frappe son double à sa place.
  if (effects?.length && mirrorAbsorbs(s, h, t)) return;
  for (const e of effects ?? []) {
    if (!t.alive) return;
    if (e.dmg) {
      const n = e.dmg + spellBonus(s, h, t);
      log(s, `${t.nom} perd ${n} PV${n > e.dmg ? ` (dont +${n - e.dmg} de passive)` : ''}.`, 'attack');
      damage(s, t, n, 0, h);
    }
    // KO direct (Point final) : tous ses PV restants, armure ignorée.
    if (e.ko) { log(s, `${h.nom} met ${t.nom} KO.`, 'attack'); emit(s, { type: 'text', heroId: t.id, text: 'KO !' }); damage(s, t, t.pv, 0, h); }
    // Éclosion (Cycle des saisons, printemps) : le soin d'un Elfe rend 1 PV de plus.
    if (e.heal && healHero(s, t, e.heal + (h.elfSeason === 'printemps' ? 1 : 0), h) > 0) bonusXp(s, h, 'heal');
    // Besace d'Ohma. Décharge : elle dépense un 6, le prochain jet d'attaque de l'allié voit son plus mauvais dé devenir
    // un 6. Court-circuit : elle dépense un 1, le prochain critique de l'ennemi devient un 1 (combat.js, strike).
    // Marchandage (Ohma) : un 6 de la besace contre +1 PE, un 1 contre +1 orbe.
    if (e.barter) {
      const i = (h.battery ?? []).indexOf(e.barter);
      if (i < 0) fail(`Aucun ${e.barter} dans sa besace.`);
      h.battery = h.battery.filter((_, k) => k !== i);
      if (e.barter === 6) { s.pe[h.team] += 1; emit(s, { type: 'text', heroId: h.id, text: '+1 PE' }); log(s, `${h.nom} marchande un 6 : +1 PE pour son équipe.`, 'skill', { heroId: h.id }); }
      else { s.orbs = { ...s.orbs, [h.team]: (s.orbs?.[h.team] ?? 0) + 1 }; emit(s, { type: 'text', heroId: h.id, text: '+1 orbe' }); log(s, `${h.nom} marchande un 1 : +1 orbe pour son équipe.`, 'skill', { heroId: h.id }); }
    }
    if (e.spend) {
      const i = (h.battery ?? []).indexOf(e.spend);
      if (i < 0) return;
      h.battery = h.battery.filter((_, k) => k !== i);
      if (e.spend === 6) { t.charge6 = { by: h.id }; emit(s, { type: 'text', heroId: t.id, text: 'Chargé' }); log(s, `${h.nom} charge ${t.nom} : à son prochain jet d'attaque, son plus mauvais dé devient un 6.`, 'skill', { heroId: h.id, targetId: t.id }); }
      else { t.short1 = { by: h.id }; emit(s, { type: 'text', heroId: t.id, text: 'Court-circuité' }); log(s, `${h.nom} court-circuite ${t.nom} : son prochain critique devient un 1.`, 'skill', { heroId: h.id, targetId: t.id }); }
    }
    // Surtension (Ohma) : toute la besace sur la cible. Chaque 6 : 2 PV ; chaque 1 : -1D DEF jusqu'à la fin du tour.
    if (e.surge) {
      const six = (h.battery ?? []).filter((v) => v === 6).length, one = (h.battery ?? []).length - six;
      log(s, `${h.nom} vide sa besace sur ${t.nom} (${(h.battery ?? []).join(', ')}).`, 'skill', { heroId: h.id, targetId: t.id });
      h.battery = [];
      if (one) addMod(s, t, { stat: 'DEF', v: -one, until: 'tdj', src: h.nom });
      if (six) { const n = six * e.surge + spellBonus(s, h, t); log(s, `${t.nom} perd ${n} PV.`, 'attack'); damage(s, t, n, 0, h); }
    }
    // Arc électrique (Ohma) : son attaque magique, puis l'éclair saute d'ennemi en ennemi tant qu'il blesse, avec un dé
    // de moins à chaque saut.
    if (e.arc) {
      const skill = h.competences.findIndex((c) => c.nom === h.lastSkill), struck = [t.id];
      let cur = t, dice = effStat(h, 'SORT');
      for (let jump = 0; jump <= e.arc.jumps && cur && dice > 0 && h.alive; jump++) {
        const before = cur.pv + cur.arm;
        strike(s, h, cur, { kind: 'ranged', dice, consumeNext: jump === 0, label: `(${h.lastSkill}${jump ? `, saut ${jump}` : ''})`, skill }, rng);
        if (cur.pv + cur.arm >= before) break;
        const from = cur;
        cur = enemiesOf(s, h).filter((o) => o.alive && !isPawn(o) && !struck.includes(o.id) && diagDistance(from, o) <= e.arc.reach)
          .sort((x, y) => diagDistance(from, x) - diagDistance(from, y))[0];
        if (cur) { struck.push(cur.id); dice -= 1; emit(s, { type: 'text', heroId: cur.id, text: 'Arc !' }); }
      }
      return;
    }
    // Malédiction (Malkhor) : la cible est maudite jusqu'à la fin du tour de jeu, puis reçoit chaque état choisi (une
    // charge de plus si elle le porte déjà). Les critiques des Drakko l'empilent ensuite (combat.js).
    if (e.curse && t.team !== h.team) {
      t.curse = { by: h.id, conds: e.curse, stack: e.stack ?? [], cap: e.cap ?? 3, tdj: s.tdj };
      emit(s, { type: 'text', heroId: t.id, text: 'Maudit' });
      log(s, `${h.nom} maudit ${t.nom} : ${e.curse.join(', ')} (${t.curse.cap} charges au plus).`, 'skill', { heroId: h.id, targetId: t.id });
      for (const c of e.curse) if (t.alive) addCondition(s, t, c, undefined, rng);
    }
    // Rosée (Brenna) : jusqu'à la fin du tour de jeu, chaque critique du porteur en attaque lui rend 1 PV (combat.js).
    if (e.rosee) {
      for (const o of s.heroes) if (o.rosee?.by === h.id) delete o.rosee;
      t.rosee = { by: h.id, tdj: s.tdj };
      emit(s, { type: 'text', heroId: t.id, text: 'Rosée' });
      log(s, `${t.nom} porte la Rosée de ${h.nom}.`, 'skill', { heroId: h.id, targetId: t.id });
    }
    // Trempe (Brenna) : le feu sur un ennemi (plus fort s'il brûle déjà, et la brûlure s'éteint), l'eau sur un allié.
    if (e.trempe) {
      if (t.team !== h.team) {
        const burning = t.conditions.some((c) => c.nom === 'Brûlure');
        if (burning) t.conditions = t.conditions.filter((c) => c.nom !== 'Brûlure');
        const n = e.trempe.dmg + (burning ? e.trempe.burning : 0) + spellBonus(s, h, t);
        log(s, `${t.nom} perd ${n} PV${burning ? ' (sa brûlure s\'éteint)' : ''}.`, 'attack');
        damage(s, t, n, 0, h);
      } else {
        if (healHero(s, t, e.trempe.heal, h) > 0) bonusXp(s, h, 'heal');
        if (t.conditions.length) {
          log(s, `${t.nom} est libéré de : ${t.conditions.map((c) => c.nom).join(', ')}.`, 'heal');
          t.conditions = [];
          emit(s, { type: 'text', heroId: t.id, text: 'Purifié' });
        }
      }
    }
    // Brise-armure : l'armure tombe jusqu'à la fin du tour de jeu (`brokenArm`, rendue par finishTdj).
    if (e.breakArmor && t.arm > 0) {
      log(s, `${t.nom} perd toute son armure (${t.arm}) jusqu'à la fin du tour de jeu.`, 'attack');
      t.brokenArm = (t.brokenArm ?? 0) + t.arm;
      damage(s, t, 0, t.arm, h);
    }
    // Sifflement du condor (Kuntur) : n points d'armure en moins jusqu'à la fin du tour de jeu (`brokenArm`).
    if (e.shredArmor) {
      const n = Math.min(e.shredArmor, t.arm);
      if (n > 0) {
        log(s, `${t.nom} perd ${n} d'armure jusqu'à la fin du tour de jeu.`, 'attack');
        t.brokenArm = (t.brokenArm ?? 0) + n;
        damage(s, t, 0, n, h);
      } else emit(s, { type: 'text', heroId: t.id, text: 'Sans armure' });
    }
    // Roulement final (Komoh) : une seconde attaque au corps à corps pendant sa prochaine activation du tour.
    if (e.extraMelee) { t.extraMelee = true; emit(s, { type: 'text', heroId: t.id, text: 'Roulement !' }); }
    // Armure temporaire (Posture guerrière) : le maximum monte aussi ; les deux redescendent à la fin du tour de jeu.
    if (e.tempArm) {
      t.stats.ARM += e.tempArm; t.arm += e.tempArm; t.tempArm = (t.tempArm ?? 0) + e.tempArm;
      emit(s, { type: 'text', heroId: t.id, text: `+${e.tempArm} 🛡` });
    }
    // Ignore la magie ennemie sur 5+ jusqu'à la fin du tour de jeu (comme le Voile nécrotique).
    if (e.veil) addMod(s, t, { stat: 'VEIL', v: 1, until: 'tdj', src: h.nom });
    if (e.arm) { const before = t.arm; t.arm = Math.min(t.stats.ARM, t.arm + e.arm); if (t.arm > before) emit(s, { type: 'text', heroId: t.id, text: `+${t.arm - before} 🛡` }); }
    // `chance` : la condition ne prend que sur un jet de 1D6 réussi (Flaque gluante : poison sur 4+).
    // `honeyChance` (Alvéole) : le jet est plus facile sur une cible prise dans le miel.
    const need = e.honeyChance && honeyUnder(s, t) ? e.honeyChance : e.chance;
    const takes = !e.cond || !e.chance || chanceRoll(s, h, {
      passive: h.lastSkill, need, targetId: t.id,
      ok: { text: `${e.cond} !`, detail: `${t.nom} est touché` }, ko: { text: 'Raté', detail: `il fallait ${need}+` },
    }, rng).success;
    if (e.cond && takes) { addCondition(s, t, e.cond, e.turns, rng, { self: t.team === h.team }); if (t.team !== h.team && t.alive) bonusXp(s, h, 'cond'); }
    if (e.disengage && t.engagedWith.length) { breakEngagements(s, t); log(s, `${t.nom} quitte le corps à corps.`); }
    if (e.mod) {
      // 'HALF' : la caractéristique tombe à sa moitié arrondie au supérieur (malus de la moitié arrondie au-dessous).
      const v = e.mod.v === 'BASE' ? t.stats[e.mod.stat] : e.mod.v === 'HALF' ? -Math.floor(effStat(t, e.mod.stat) / 2) : e.mod.v;
      const until = e.until ?? (t.team !== h.team ? 'next' : 'tdj');
      addMod(s, t, { ...e.mod, v, until, src: h.nom });
      if (e.mod.stat === 'CAC_MAX') { /* plafond d'allonge : annoncé par le bonus de CAC qui l'accompagne */ } else if (e.mod.stat === 'CRIT') emit(s, { type: 'text', heroId: t.id, text: `Critique sur ${critFace(t)}+` });
      else emit(s, { type: 'text', heroId: t.id, text: `${v > 0 ? '+' : ''}${v} ${e.mod.stat.replace('DMG_ONCE', 'DMG').replace('DMG_EACH', 'DMG/dé').replace('CRIT_DMG', 'DMG/critique').replace('ATTACKER_ATT', 'ATT adverse')}` });
    }
    if (e.pe) { const before = s.pe[t.team]; s.pe[t.team] = Math.max(0, before + e.pe); if (s.pe[t.team] !== before) emit(s, { type: 'pe', heroId: t.id, amount: s.pe[t.team] - before }); log(s, `L'équipe de ${t.nom} perd ${-e.pe} PE.`, 'condition'); }
    if (e.cleanse) {
      const n = e.cleanse === 'all' ? t.conditions.length : e.cleanse;
      if (n > 0 && t.conditions.length) {
        const removed = t.conditions.slice(0, n).map((c) => c.nom);
        t.conditions = t.conditions.slice(n);
        log(s, `${t.nom} est libéré de : ${removed.join(', ')}.`, 'heal');
        emit(s, { type: 'text', heroId: t.id, text: 'Purifié' });
      }
    }
    if (e.cleanseCond && t.conditions.some((c) => c.nom === e.cleanseCond)) {
      t.conditions = t.conditions.filter((c) => c.nom !== e.cleanseCond);
      log(s, `${t.nom} est libéré de : ${e.cleanseCond}.`, 'heal');
      emit(s, { type: 'text', heroId: t.id, text: 'Purifié' });
    }
    if (e.scarify) scarify(s, h, t, e.scarify, rng);
    // Œil de Skuld et Cercle des Nornes (Grim) : valables pour le tour de jeu en cours.
    if (e.foreseen) { t.foreseen = s.tdj; emit(s, { type: 'text', heroId: t.id, text: 'Présage' }); log(s, `${h.nom} lit l'avenir de ${t.nom} : chaque attaque contre lui relance un dé raté.`, 'skill', { heroId: h.id, targetId: t.id }); }
    if (e.norns) { t.norns = s.tdj; emit(s, { type: 'text', heroId: t.id, text: 'Nornes' }); }
    if (e.next) {
      const cur = t.nextAttack ?? {};
      t.nextAttack = {
        att: (cur.att ?? 0) + (e.next.att ?? 0), dmgOnce: (cur.dmgOnce ?? 0) + (e.next.dmgOnce ?? 0),
        dmgEach: (cur.dmgEach ?? 0) + (e.next.dmgEach ?? 0), conds: [...(cur.conds ?? []), ...(e.next.conds ?? [])],
        critBonus: (cur.critBonus ?? 0) + (e.next.critBonus ?? 0), ignoreArmor: cur.ignoreArmor || e.next.ignoreArmor,
        critMin: Math.min(cur.critMin ?? 6, e.next.critMin ?? 6),
      };
      emit(s, { type: 'buff', heroId: t.id, next: true });
    }
    if ((e.push || e.pull || e.pullBy) && unmovable(t, h)) {
      emit(s, { type: 'text', heroId: t.id, text: 'Inébranlable' });
      log(s, `${t.nom} est inébranlable : il ne bouge pas.`);
      continue;
    }
    if (e.toss) {
      const spot = tossCell(s, h, t);
      if (unmovable(t, h)) emit(s, { type: 'text', heroId: t.id, text: 'Inébranlable' });
      else if (spot) { relocate(s, t, spot.x, spot.y, 'pull'); log(s, `${h.nom} roule avec ${t.nom} et le rejette dans son dos.`); }
    }
    if (e.push) { const n = push(s, t, h, e.push); log(s, `${t.nom} est repoussé de ${n} case(s).`); }
    if (e.pull) {
      // `pull: 'around'` (Croc de chaîne) : n'importe quelle case libre autour du lanceur, diagonales comprises.
      const spot = (e.pull === 'around' ? freeAround : freeAdjacent)(s, h, t, t.id)[0];
      if (spot) { relocate(s, t, spot.x, spot.y, 'pull'); log(s, `${t.nom} est attiré au contact de ${h.nom}.`); }
    }
    if (e.pullBy) {
      const n = drawToward(s, t, h, e.pullBy);
      if (n) log(s, `${t.nom} est attiré de ${n} case(s) vers ${h.nom}.`);
    }
    if (e.strike) {
      const extra = (e.strike.extraFromTarget ? effStat(t, 'ATT') : 0) + (e.strike.extraDice ?? 0);
      const before = t.pv + t.arm, pvBefore = t.pv;
      delete t.guarded;
      strike(s, h, t, {
        // `dice: 'HALF'` (Visée mécanique) : la moitié de son ATT, arrondie au-dessus.
        kind: e.strike.kind ?? 'melee', dice: e.strike.dice === 'HALF' ? Math.ceil(effStat(h, 'ATT') / 2) : e.strike.dice === 'ATT' ? effStat(h, 'ATT') : e.strike.dice === 'LOST_PV' ? Math.max(0, h.stats.PV - h.pv) : e.strike.dice,
        extraDice: extra, noDefense: e.strike.noDefense, consumeNext: !e.strike.dice, moveOnCrit: e.strike.moveOnCrit,
        dmgOnce: (e.strike.dmgOnce ?? 0) + (e.strike.perRun ? Math.floor((h.chargeRun ?? 0) / e.strike.perRun) : 0), critConds: e.strike.critConds, plantedDice: e.strike.plantedDice, healPerCrit: e.strike.healPerCrit,
        critMin: e.strike.critMin, critBonus: e.strike.critBonus, noCrit: e.strike.noCrit, ignoreArmor: e.strike.ignoreArmor, healOnKill: e.strike.healOnKill, healOnCrit: e.strike.healOnCrit, healAllyOnHit: e.strike.healAllyOnHit,
        label: `(${h.lastSkill})`, skill: h.competences.findIndex((c) => c.nom === h.lastSkill),
      }, rng);
      // Lame ensorcelée (Flink) : il récupère les PV retirés.
      if (e.strike.lifesteal && pvBefore > t.pv && healHero(s, h, pvBefore - t.pv) > 0) log(s, `${h.nom} se nourrit de la blessure.`, 'heal');
      // Sasumata : la cible blessée subit un état.
      if (e.strike.condOnHit && t.alive && (t.pv + t.arm < before || t.guarded)) addCondition(s, t, e.strike.condOnHit, undefined, rng);
      // Coup de pelle : la cible blessée est repoussée.
      if (e.strike.pushOnHit && t.alive && t.pv + t.arm < before) {
        if (unmovable(t, h)) emit(s, { type: 'text', heroId: t.id, text: 'Inébranlable' });
        else {
          log(s, `${t.nom} est repoussé de ${push(s, t, h, e.strike.pushOnHit)} case(s).`);
          // Onu : repoussée dans une de ses bulles, la cible la fait éclater.
          const b = bubblesOf(s, h).find((g) => g.cells.some((c) => c.x === t.x && c.y === t.y));
          if (b) burstBubble(s, h, b, [t], rng);
        }
      }
    }
    // Défi (Bogo) : jusqu'à la fin du tour de jeu, la cible ne peut frapper au corps à corps que lui.
    // Nazar (Arash) : on ne le force pas à attaquer un autre héros que celui qu'il choisit.
    if (e.defi && t.alive && hasPassive(t, 'nazar')) emit(s, { type: 'text', heroId: t.id, text: 'Nazar' });
    else if (e.defi && t.alive) {
      t.defi = { by: h.id, tdj: s.tdj };
      emit(s, { type: 'text', heroId: t.id, text: 'Défié !' });
      log(s, `${h.nom} défie ${t.nom} : au corps à corps, il ne peut plus frapper que lui.`, 'skill', { heroId: h.id, targetId: t.id });
    }
    // Duel (Takouba) : +1D l'un contre l'autre, -1D contre tout autre, jusqu'à la fin du tour de jeu (combat.js).
    if (e.duel && t.alive) {
      h.duelWith = t.id;
      emit(s, { type: 'text', heroId: t.id, text: 'Duel !' });
      log(s, `${h.nom} provoque ${t.nom} en duel.`, 'skill', { heroId: h.id, targetId: t.id });
    }
    // Mauvais œil (Drill) : la cible compte comme déjà attaquée pour le Tambour de guerre.
    if (e.drum && t.alive) markDrum(s, h, t);
    // Cuir tanné (Kifaru) : 1D6, sur `need`+ il gagne 1 point d'armure pour toute la partie, jusqu'à `max`.
    if (e.tan) {
      if (t.stats.ARM >= e.tan.max) { emit(s, { type: 'text', heroId: t.id, text: 'Cuir au maximum' }); log(s, `${t.nom} : son cuir ne peut pas durcir davantage.`); }
      else {
        const { die, success } = chanceRoll(s, t, {
          passive: h.lastSkill, need: e.tan.need,
          ok: { text: '+1 🛡', detail: `${t.nom} gagne 1 point d'armure` }, ko: { text: 'Raté', detail: `il fallait ${e.tan.need}+` },
        }, rng);
        if (success) { t.stats.ARM += 1; t.arm += 1; emit(s, { type: 'text', heroId: t.id, text: '+1 🛡' }); }
        log(s, `Cuir tanné de ${t.nom} (${die}) : ${success ? `+1 armure (${t.stats.ARM})` : 'raté'}.`, 'skill', { heroId: t.id, die });
      }
    }
    // Sagaie (Dzata) : la lance reste sur la case de la cible ; elle la reprend en passant à côté (afterMove).
    if (e.spear && h.alive && diagDistance(h, t) > 1) {
      h.spearAt = { x: t.x, y: t.y };
      s.glyphs = [...(s.glyphs ?? []), { id: `spear-${h.id}`, team: h.team, owner: h.id, name: 'Sagaie', cells: [{ x: t.x, y: t.y }], heal: 0, until: 99, spear: true }];
      emit(s, { type: 'text', heroId: h.id, text: 'Désarmée' });
      log(s, `La lance de ${h.nom} reste plantée : elle doit venir la reprendre.`, 'skill', { heroId: h.id });
    }
    // `engage: 'contact'` : engagés dès qu'ils se touchent, même en diagonale.
    if (e.engage && h.alive && t.alive && (distance(h, t) <= effStat(h, 'CAC') || (e.engage === 'contact' && diagDistance(h, t) <= 1))) {
      if (!h.engagedWith.includes(t.id)) h.engagedWith.push(t.id);
      if (!t.engagedWith.includes(h.id)) t.engagedWith.push(h.id);
    }
    // Crépuscule (Elyth) : l'autre face jusqu'à la fin du tour de jeu, et sa prochaine attaque de base est gratuite.
    if (e.dusk) {
      const face = t.face === 'nuit' ? 'jour' : 'nuit';
      setFace(s, t, face); t.duskFree = true;
      // La bascule arme sa prochaine attaque : vers le jour, +2D ATT (plus vif, plus précis) ; vers la nuit, critique
      // sur 5+ (embuscade).
      const cur = t.nextAttack ?? {};
      t.nextAttack = face === 'jour' ? { ...cur, att: (cur.att ?? 0) + 2 } : { ...cur, critMin: Math.min(cur.critMin ?? 6, 5) };
      emit(s, { type: 'text', heroId: t.id, text: face === 'jour' ? '+2D ATT' : 'Critique 5+' });
    }
    // Signal (Hotaru) : un héros marqué par l'adversaire ne peut plus devenir invisible ce tour de jeu.
    if (e.invisible && t.markedBy && t.markedBy !== t.team) { emit(s, { type: 'text', heroId: t.id, text: 'Signalé' }); log(s, `${t.nom} est signalé : il ne peut pas disparaître.`); }
    else if (e.invisible) { t.invisible = true; emit(s, { type: 'text', heroId: t.id, text: 'Invisible' }); log(s, `${t.nom} devient invisible.`); }
    // Sonar (Tavaké) : l'ennemi invisible est révélé.
    if (e.reveal && t.invisible) { t.invisible = false; emit(s, { type: 'text', heroId: t.id, text: 'Repéré !' }); log(s, `${t.nom} est repéré : il redevient visible.`); }
    // Signal (Hotaru) : marqué jusqu'à la fin du tour de jeu (visible, +1D ATT pour l'équipe du lanceur contre lui).
    if (e.mark) {
      t.markedBy = h.team;
      if (t.invisible) { t.invisible = false; log(s, `${t.nom} redevient visible.`); }
      emit(s, { type: 'text', heroId: t.id, text: 'Signalé' });
      log(s, `${t.nom} est signalé : +1D ATT contre lui pour l'équipe de ${h.nom}.`, 'skill');
    }
    // Siphon (Zefyn) : jusqu'à la fin de la prochaine activation de la cible, ses critiques vont à Zefyn (combat.js).
    if (e.siphon && t.alive) {
      t.siphonBy = h.id;
      emit(s, { type: 'text', heroId: t.id, text: 'Siphonné' });
      log(s, `${t.nom} est siphonné : ses critiques iront à ${h.nom} jusqu'à la fin de sa prochaine activation.`, 'skill', { heroId: h.id, targetId: t.id });
    }
    // Esprit du vent (Nahuk) : il se téléporte au lieu de marcher jusqu'à la fin de son activation.
    if (e.windWalk) { t.windWalk = true; emit(s, { type: 'text', heroId: t.id, text: 'Vent' }); }
    // Étreinte des branches (Vivécorce) : la cible ne peut pas se désengager de lui jusqu'à la fin du tour de jeu.
    if (e.hold && t.alive && h.alive) { t.heldBy = h.id; log(s, `${t.nom} est retenu par ${h.nom}.`); }
    if (e.bonusMove) { t.bonusMove = e.bonusMove; log(s, `${t.nom} peut se déplacer de ${e.bonusMove} case(s) gratuitement.`); }
    // Vol stationnaire : il vole (par-dessus héros et obstacles) jusqu'à la fin de son activation.
    if (e.fly) { t.flying = true; emit(s, { type: 'text', heroId: t.id, text: 'En vol' }); }
    // Rempart (Akito) : jusqu'à la fin du tour de jeu, chaque attaque qui vise l'allié est détournée sur le lanceur sur 3+
    // (combat.js, strike).
    if (e.rempart) {
      t.rempartBy = h.id;
      emit(s, { type: 'text', heroId: t.id, text: 'Rempart' });
      log(s, `${h.nom} protège ${t.nom} : la prochaine attaque contre lui sera pour ${h.nom}.`, 'skill');
    }
    // Précision chirurgicale (Wagu) : sur 3+, -1D DEF à un ennemi ou +1D DEF à un allié, jusqu'à la fin de la partie.
    if (e.surgical) {
      const foe = t.team !== h.team;
      const { die, success } = chanceRoll(s, h, {
        passive: h.lastSkill, need: 3, targetId: t.id,
        ok: { text: foe ? '-1 DEF' : '+1 DEF', detail: foe ? `${t.nom} perd 1D DEF` : `${t.nom} gagne 1D DEF` },
        ko: { text: 'Raté', detail: 'il fallait 3+' },
      }, rng);
      if (success) {
        h.surgical = [...(h.surgical ?? []), t.id];
        addMod(s, t, { stat: 'DEF', v: foe ? -1 : 1, until: 'game', src: h.nom });
        emit(s, { type: 'text', heroId: t.id, text: foe ? '-1 DEF' : '+1 DEF' });
        log(s, `${h.nom} (${die}) : ${t.nom} ${foe ? 'perd' : 'gagne'} 1D DEF jusqu'à la fin de la partie.`, 'skill');
      } else log(s, `${h.nom} (${die}) : Précision chirurgicale ratée.`);
    }
  }
}

/** Caractéristiques d'attaque que la Scarification renforce, selon le rôle de la cible. */
export function scarStats(t) {
  const has = (st) => typeof t.stats[st] === 'number' && t.stats[st] > 0;
  const all = ['ATT', 'TIR', 'SORT'].filter(has);
  const byRole = { Tank: 'ATT', Guerrier: 'ATT', Guerrière: 'ATT', Assassin: 'ATT', Archer: 'TIR', Mage: 'SORT' }[t.role];
  // Chasseur et Soutien : chacune de leurs attaques. Un rôle sans sa caractéristique (cas limite) : pareil.
  return byRole && has(byRole) ? [byRole] : all;
}

/**
 * Scarification (Skara) : l'allié perd `n` PV (sans armure) et saigne ; il gagne 1 dé (1 PV), 1D3 dés (2 PV) ou
 * 1D3+1 dés (3 PV) d'attaque jusqu'à la fin du tour de jeu. `t.scar` porte ce que le Pacte de sang peut lui rendre.
 */
function scarify(s, h, t, n, rng) {
  const die = n > 1 ? roll(3, rng) : null;
  const bonus = n === 1 ? 1 : die + (n === 3 ? 1 : 0);
  log(s, `${h.nom} scarifie ${t.nom} : -${n} PV${die ? ` (1D3 : ${die})` : ''}, +${bonus} dé(s) d'attaque jusqu'à la fin du tour de jeu.`, 'skill', { heroId: h.id, targetId: t.id, die });
  damage(s, t, n, 0, h);
  if (!t.alive) return;
  t.scar = { left: n, by: h.id };
  addCondition(s, t, 'Saignement', undefined, rng, { self: true });
  for (const stat of scarStats(t)) addMod(s, t, { stat, v: bonus, until: 'tdj', src: h.nom });
  emit(s, { type: 'text', heroId: t.id, text: `+${bonus} dé${bonus > 1 ? 's' : ''}` });
  // Le 1D3 se montre à l'écran : le dernier évènement (la compétence lancée) devient ce jet.
  if (die) s.lastEvent = { ...s.lastEvent, type: 'scar', heroId: h.id, targetId: t.id, die, plus: n === 3 ? 1 : 0, bonus, pv: n, stats: scarStats(t) };
}

const FACE_SRC = 'Esprit du renard';
/**
 * Face d'Elyth (Esprit du renard) : 'jour' (+2 MOUV) ou 'nuit' (+2D DEF), jusqu'à la fin du tour de jeu. Réglée au
 * début de chaque tour de jeu (jour aux tours impairs), et retournée par Crépuscule.
 */
export function setFace(s, h, face) {
  h.face = face;
  h.mods = h.mods.filter((m) => m.src !== FACE_SRC);
  if (!h.alive) return;
  h.mods.push(face === 'jour' ? { stat: 'MOUV', v: 2, until: 'tdj', src: FACE_SRC } : { stat: 'DEF', v: 2, until: 'tdj', src: FACE_SRC });
  emit(s, { type: 'text', heroId: h.id, text: face === 'jour' ? 'Jour' : 'Nuit' });
  log(s, `${h.nom} : ${face === 'jour' ? 'face de jour (+2 MOUV)' : 'face de nuit (+2D DEF)'}.`, 'skill', { heroId: h.id });
}

/**
 * Un corail de Toa éclate : il disparaît, chaque ennemi voisin (diagonales comprises) perd `dmg` PV et chaque allié
 * voisin en récupère `heal`.
 */
export function burstCoral(s, o, { dmg = 1, heal = 1 } = {}) {
  if (!s.map.obstacles.includes(o)) return;
  s.map = { ...s.map, obstacles: s.map.obstacles.filter((c) => c !== o) };
  const owner = getHero(s, o.owner);
  emit(s, { type: 'area', cells: [{ x: o.x, y: o.y }], heroId: o.owner, name: 'Éclat de corail' });
  log(s, 'Un corail éclate.', 'attack');
  for (const t of onField(s).filter((x) => diagDistance(x, o) <= 1)) {
    if (!t.alive) continue;
    if (t.team !== o.team) { log(s, `${t.nom} perd ${dmg} PV.`, 'attack'); damage(s, t, dmg, 0, owner); }
    else if (healHero(s, t, heal, owner ?? t) > 0) log(s, `${t.nom} récupère des PV.`, 'heal');
  }
}

/**
 * Coraux de Toa : posé au tour de jeu N, un corail est armé au tour N+1 et éclate dès qu'un ennemi est voisin. À
 * appeler après chaque action (un déplacement, une poussée ou le début du tour peuvent le déclencher).
 */
export function syncCorals(s) {
  // Armé dès la fin de l'activation qui l'a posé.
  for (const o of s.map.obstacles.filter((c) => c.coral && (c.born < s.tdj || s.activeHeroId !== c.owner))) {
    if (onField(s).some((t) => t.team !== o.team && !isPawn(t) && diagDistance(t, o) <= 1)) burstCoral(s, o);
  }
}

/** Dunes de Séí (le héros `h`) en jeu. */
export const dunesOf = (s, h) => s.map.obstacles.filter((o) => o.kind === 'dune' && o.owner === h.id);
/** Bac à sable : cases libres où une dune peut glisser, à `duneMove` cases ou moins de Séí (diagonales comprises). */
export function duneMoveCells(s, h) {
  const n = SKILL_DEFS[skillKey(h.nom, 'Bac à sable')]?.duneMove ?? 4;
  const out = [];
  for (let y = 0; y < s.map.height; y++) for (let x = 0; x < s.map.width; x++) {
    if (diagDistance(h, { x, y }) <= n && isFree(s, x, y)) out.push({ x, y });
  }
  return out;
}

/** Attire `t` de `n` cases vers `h`, case par case, tant qu'une case libre l'en rapproche. Renvoie le nombre de cases. */
function drawToward(s, t, h, n) {
  let moved = 0;
  const from = { x: t.x, y: t.y };
  let at = from;
  const blocked = blockedCells(s, t.id);
  for (; moved < n; moved++) {
    const next = DIRS.map(([dx, dy]) => ({ x: at.x + dx, y: at.y + dy }))
      .filter((c) => inBounds(s.map, c.x, c.y) && !blocked.has(key(c.x, c.y)) && distance(c, h) < distance(at, h))
      .sort((a, b) => distance(a, h) - distance(b, h))[0];
    if (!next) break;
    at = next;
  }
  if (moved) relocate(s, t, at.x, at.y, 'pull');
  return moved;
}

/** Cases du carré de `range` cases autour du héros (diagonales comprises), dans la carte, la sienne exclue. */
export function escapeArea(s, h, range = h.escape?.range ?? 0) {
  const cells = [];
  for (let x = h.x - range; x <= h.x + range; x++) {
    for (let y = h.y - range; y <= h.y + range; y++) {
      if (inBounds(s.map, x, y) && (x !== h.x || y !== h.y)) cells.push({ x, y });
    }
  }
  return cells;
}

/** Cases où le héros en fuite peut se poser : les cases libres du carré de fuite. */
export function escapeCells(s, h = activeHero(s), range = h?.escape?.range ?? 0) {
  if (!h || range <= 0) return [];
  const blocked = blockedCells(s, h.id);
  return escapeArea(s, h, range).filter((c) => !blocked.has(key(c.x, c.y)));
}

/**
 * Fuite (Poudre d'escampette) : le héros quitte le corps à corps quel que soit le dé, puis 1D`max` donne la distance.
 * La case d'arrivée se choisit ensuite (`escapeTo`) ; d'ici là, `h.escape` bloque les autres actions.
 */
function startEscape(s, h, index, max, rng) {
  const die = roll(max, rng);
  const wasEngaged = isEngaged(h);
  breakEngagements(s, h);
  s.lastEvent = { type: 'escape', heroId: h.id, name: h.competences[index].nom, die, max };
  emit(s, { type: 'text', heroId: h.id, text: `Fuite : ${die}` });
  if (!escapeCells(s, h, die).length) {
    log(s, `${h.nom} prend la fuite (1D${max} : ${die}) mais aucune case libre n'est à portée${wasEngaged ? ' : elle quitte quand même le corps à corps' : ''}.`);
    return;
  }
  h.escape = { index, range: die, max, disengaged: wasEngaged };
  log(s, `${h.nom} prend la fuite : ${die} case(s) (1D${max})${wasEngaged ? ', et quitte le corps à corps' : ''}.`);
}

/** Le héros en fuite se téléporte sur la case choisie. */
export function escapeTo(s, h, x, y, rng) {
  if (!h.escape) fail(`${h.nom} n'est pas en fuite.`);
  if (!escapeCells(s, h).some((c) => c.x === x && c.y === y)) fail('Choisissez une case libre de la zone de fuite.');
  const from = { x: h.x, y: h.y };
  h.escape = null;
  relocate(s, h, x, y, 'teleport');
  log(s, `${h.nom} disparaît et reparaît à ${diagDistance(from, h)} case(s).`, 'skill', { heroId: h.id });
  afterMove(s, h, [{ x, y }], rng);
}

/**
 * Lance la compétence n°`index` du héros actif.
 * action : { index, variant?, targetId?, cell?, cell2? }
 */
/** Une compétence peut-elle partir du double de Wyrn ? Pas celles qui déplacent le lanceur ni celles du double. */
const fromEitherBody = (def) => !def.leap && !def.teleport && !def.escape && !def.double && !def.sprits && !def.moveTarget && !def.drainTo;

/**
 * Lance une compétence. Double de Wyrn : si la cible n'est à portée que de son double, la compétence part de la
 * case du double (portée, vue, poussées, zone).
 */
/**
 * Pillage (Korso) : ce qu'il peut voler à `victim`, en index de ses compétences. Une compétence active, éveillée,
 * d'un rang au plus égal au plus haut rang que Korso a lui-même éveillé, et qui ne repose pas sur un état propre à
 * son héros (double, Sprits, fosses, coraux, totems, faces, fuite, posture, options au choix).
 */
const LOOT_BARRED = ['passive', 'stance', 'manual', 'pillage', 'variants', 'double', 'sprits', 'pit', 'pits', 'coralTide', 'totems', 'face', 'escape', 'activePassive'];
export function lootOptions(s, h, victim) {
  return lootChoices(s, h, victim).filter((c) => !c.why).map((c) => c.index);
}
/**
 * Pillage, pour l'écran : chaque compétence active et éveillée de `victim`, avec la raison (`why`) qui empêche Korso
 * de la voler, ou null s'il le peut. Les passifs et les postures ne sont pas listés : ils ne se lancent pas.
 */
export function lootChoices(s, h, victim) {
  if (!victim || victim.team === h.team) return [];
  const mine = h.unlocked ?? h.competences.map((_, i) => i);
  const maxRank = Math.max(1, ...mine.map((i) => skillRank(h.competences[i])));
  return victim.competences.map((_, i) => i).flatMap((index) => {
    if (victim.unlocked && !victim.unlocked.includes(index)) return [];
    // Compétence de faction (Courant marin, Plaque de givre, Sprit gardien) : celle de toute une armée, pas un butin.
    if (victim.competences[index]?.faction) return [];
    const def = skillDef(victim, index);
    if (!def || def.passive || def.stance || def.manual || def.activePassive) return [];
    const barred = LOOT_BARRED.some((k) => def[k]) || [...(def.self ?? []), ...(def.effects ?? [])].some((e) => e.dusk);
    const rank = skillRank(def.comp);
    const why = barred ? `Propre à ${victim.nom} : elle ne se vole pas.`
      : rank > maxRank ? `Rang ${RANK_LABEL[rank - 1]} : ${h.nom} n'a éveillé que le rang ${RANK_LABEL[maxRank - 1]}.` : null;
    return [{ index, why }];
  });
}

/**
 * Korso avec son butin en main : une copie du héros dont la dernière compétence est celle volée (`loot` :
 * { heroId, index }), pour la viser et la lancer comme les siennes. Renvoie { hero, index } ou null.
 */
export function lootHero(s, h, loot) {
  const victim = loot && getHero(s, loot.heroId);
  if (!victim || !lootOptions(s, h, victim).includes(loot.index)) return null;
  const index = h.competences.length;
  return {
    index,
    hero: {
      ...h, competences: [...h.competences, { ...victim.competences[loot.index], stolenFrom: victim.nom }],
      unlocked: h.unlocked ? [...h.unlocked, index] : h.unlocked,
    },
  };
}

function castLoot(s, h, args, rng) {
  const blocker = skillBlocker(s, h, args.index);
  if (blocker) fail(blocker);
  const victim = args.loot && getHero(s, args.loot.heroId);
  if (!victim || !skillTargets(s, h, args.index).includes(victim.id)) fail('Choisissez un ennemi à portée à piller.');
  const view = lootHero(s, h, args.loot);
  if (!view) fail('Cette compétence ne se vole pas.');
  const comp = view.hero.competences[view.index];
  log(s, `${h.nom} pille ${victim.nom} : ${comp.nom}.`, 'skill', { heroId: h.id, targetId: victim.id });
  emit(s, { type: 'text', heroId: h.id, text: 'Pillage' });
  // Le butin est prêté le temps du lancer : la compétence s'ajoute à celles de Korso, se joue, puis disparaît.
  h.competences.push(comp);
  h.unlocked?.push(view.index);
  try {
    castSkillFrom(s, { ...args, index: view.index, loot: undefined }, rng);
  } finally {
    h.competences.pop();
    if (h.unlocked) h.unlocked = h.unlocked.filter((i) => i !== view.index);
    h.skillsUsed = h.skillsUsed.filter((i) => i !== view.index);
  }
  if (!h.skillsUsed.includes(args.index)) h.skillsUsed.push(args.index);
}

/** Cases couvertes par des zones carrées de `size` de côté dont `corners` sont les coins (sans doublon, dans le plateau). */
export function rainCells(s, corners, size) {
  const seen = new Map();
  for (const c of corners) {
    for (let dx = 0; dx < size; dx++) for (let dy = 0; dy < size; dy++) {
      const x = c.x + dx, y = c.y + dy;
      if (inBounds(s.map, x, y)) seen.set(key(x, y), { x, y });
    }
  }
  return [...seen.values()];
}

export function castSkill(s, args, rng) {
  const h = activeHero(s);
  if (!h) fail('Aucun héros activé.');
  if (skillDef(h, args.index)?.pillage) return castLoot(s, h, args, rng);
  const bodies = bodiesOf(s, h);
  const def = skillDef(h, args.index, args.variant);
  if (bodies.length < 2 || !def || def.target === 'self' || !fromEitherBody(def)) return castSkillFrom(s, args, rng);
  const near = skillTargets(s, h, args.index, args.variant, { alone: true });
  const mine = args.targetId ? near.includes(args.targetId) : !args.cell || near.some((c) => c.x === args.cell.x && c.y === args.cell.y);
  return actFrom(h, mine ? null : bodies[1], () => castSkillFrom(s, args, rng));
}

function castSkillFrom(s, { index, variant, targetId, targetIds, cell, cell2, allyId, sprits, cells, drop, stay }, rng) {
  const h = activeHero(s);
  if (!h) fail('Aucun héros activé.');
  const def = skillDef(h, index, variant);
  const blocker = skillBlocker(s, h, index);
  if (blocker) fail(blocker);
  if (def.variants && variant == null) fail('Choisissez une option.');
  const name = def.comp.nom;
  h.lastSkill = name;
  h.chargeRun = 0;

  // Validation de la cible.
  let target = null, at = null;
  if (def.sprits) {
    const allowed = skillTargets(s, h, index, variant);
    if (!Array.isArray(sprits) || sprits.length !== def.sprits) fail(`Posez ${def.sprits} Sprit(s).`);
    const seen = new Set();
    for (const sp of sprits) {
      const kinds = def.spritKinds ?? ['feu', 'air'];
      if (!kinds.includes(sp?.kind)) fail(`Un Sprit est ${kinds.map((k) => SPRIT_KINDS[k].de).join(' ou ')}.`);
      if (!allowed.some((c) => c.x === sp.x && c.y === sp.y)) fail('Un Sprit se pose sur une case libre, à portée.');
      if (seen.has(key(sp.x, sp.y))) fail('Deux Sprits ne peuvent pas partager une case.');
      seen.add(key(sp.x, sp.y));
    }
  } else if (def.duneMove) {
    // Bac à sable (Séí) : la dune (case), puis sa case d'arrivée (cell2).
    if (!cell || !dunesOf(s, h).some((o) => o.x === cell.x && o.y === cell.y)) fail('Choisissez une de ses dunes.');
    if (!cell2 || !duneMoveCells(s, h).some((c) => c.x === cell2.x && c.y === cell2.y)) fail(`La dune se pose sur une case libre, à ${def.duneMove} cases ou moins de ${h.nom}.`);
    at = cell;
} else if (def.pits) {
    // Fosse (Oktav) : 1 à `def.pits` cases libres à portée, où il veut (pas forcément voisines).
    cells = cells ?? (cell ? [cell] : []);
    const allowed = skillTargets(s, h, index, variant);
    if (!Array.isArray(cells) || !cells.length || cells.length > def.pits) fail(`Choisissez de 1 à ${def.pits} case(s).`);
    if (new Set(cells.map((c) => key(c.x, c.y))).size !== cells.length) fail(def.rain ? 'Deux zones ne peuvent pas partir de la même case.' : 'Deux fosses ne peuvent pas partager une case.');
    if (cells.some((c) => !allowed.some((a) => a.x === c.x && a.y === c.y))) fail(def.rain ? 'Une zone part d\'une case à portée.' : 'Une fosse se creuse sur une case libre, à portée.');
  } else if (def.target === 'cell' || def.target === 'freeCell') {
    if (!cell || !skillTargets(s, h, index, variant).some((c) => c.x === cell.x && c.y === cell.y)) fail('Case hors de portée.');
    at = cell;
  } else if (def.multi) {
    // Plusieurs cibles (Venin du boa, Chute de stalactites) : de 1 à `multi` héros différents, dans l'ordre choisi.
    targetIds = targetIds ?? (targetId ? [targetId] : []);
    const allowed = skillTargets(s, h, index, variant);
    if (!Array.isArray(targetIds) || !targetIds.length || targetIds.length > def.multi) fail(`Choisissez de 1 à ${def.multi} cible(s).`);
    if (!def.multiSame && new Set(targetIds).size !== targetIds.length) fail('Choisissez des cibles différentes.');
    if (targetIds.some((id) => !allowed.includes(id))) fail('Cible invalide ou hors de portée.');
    if (def.exact && targetIds.length !== def.exact) fail(`Choisissez ${def.exact} héros.`);
    if (def.kosmo === 'conjunction' && !conjunctionOk(s, h, targetIds.map((id) => getHero(s, id)))) fail('Les deux héros doivent être à côté de deux étoiles différentes.');
  } else if (def.target !== 'self') {
    if (!skillTargets(s, h, index, variant).includes(targetId)) fail('Cible invalide ou hors de portée.');
    target = getHero(s, targetId);
  }
  if (def.totem && totemStanding(s, h, def.totem)) fail(`Un totem de ${def.totem} de ${h.nom} est déjà en jeu.`);
  if (def.crate && crateStanding(s, h, def.crate)) fail('Cette caisse est déjà en jeu.');
  if (def.moveTarget) {
    const allowed = moveTargetCells(s, h, index, targetId);
    if (!cell2 || !allowed.some((c) => c.x === cell2.x && c.y === cell2.y)) fail('Choisissez une case d\'arrivée valide.');
  }
  if (def.allyStrike && !drainAllyTargets(s, h, index, targetId).includes(allyId)) fail('Choisissez un allié qui peut frapper cette cible.');
  if (def.drainTo && !def.allyStrike && !drainAllyTargets(s, h, index).includes(allyId)) fail(`Choisissez un allié à ${def.drainTo} cases ou moins.`);
  if (def.prism && !stateCount(target)) fail(`${target.nom} ne porte aucun état : le Prisme n'a rien à briser.`);

  // Aveuglé (Croc de chaîne, `blindCheck`) : 1D6 avant de lancer. Sur 4+ il trouve sa cible ; sinon la compétence
  // est perdue pour cette activation, sans dépenser de PE.
  let blind = null;
  if (def.blindCheck && hasCondition(h, 'Aveuglement')) {
    const die = roll(6, rng);
    blind = { type: 'blind', kind: 'skill', skill: index, heroId: h.id, targetId: target?.id, die, need: BLIND_SKILL_NEED, success: die >= BLIND_SKILL_NEED };
    if (!blind.success) {
      h.skillsUsed.push(index);
      s.lastEvent = blind;
      emit(s, { type: 'chance', heroId: h.id, index: 0 });
      emit(s, { type: 'text', heroId: h.id, text: 'Raté !' });
      log(s, `${h.nom}, aveuglé, lance ${name} dans le vide (${die}) : raté, la compétence est perdue.`, 'skill', { heroId: h.id, targetId: target?.id, action: 'blind', die });
      return;
    }
  }
  // Coût. Osselets (Drill) : 1D6 à chaque sort payant ; sur 6 il est gratuit, sur 1 il coûte 1 PE de plus (s'il reste).
  // Échange (Zefyn) : plus cher sur un ennemi.
  // Lune croissante : un Kosmo pose son étoile sans dépenser de PE.
  const baseCost = def.enemyCost && target && target.team !== h.team ? def.enemyCost : skillPeCost(s, h, def);
  let cost = baseCost;
  if (cost > 0 && hasPassive(h, 'osselets')) {
    const die = roll(6, rng);
    if (die === 6) cost = 0; else if (die === 1) cost = Math.min(s.pe[h.team], cost + 1);
    if (cost !== baseCost) emit(s, { type: 'text', heroId: h.id, text: die === 6 ? 'Osselets : gratuit !' : 'Osselets : +1 PE' });
    log(s, `Osselets de ${h.nom} (${die}) : ${die === 6 ? 'le sort est gratuit' : die === 1 ? 'le sort coûte 1 PE de plus' : 'rien'}.`, 'info', { heroId: h.id, die });
  }
  s.pe[h.team] -= cost;
  h.peSpent += cost;
  // Soleil : la remise est prise pour toute l'armée. Surrégime : il part avec la compétence qu'il renforce.
  if (h.sunSpell && def.cost > 0) for (const o of s.heroes) if (o.team === h.team) delete o.sunSpell;
  if (def.overdriven) delete h.overdrive;
  track(s, h, 'pe', cost);
  track(s, h, 'skills');
  if (def.activePassive) { if (!def.repeat) h.passiveUsed.push(name); } else h.skillsUsed.push(index);
  // Compétence à souffler (`rest`, Sagaie de Dzata) : on retient le tour de jeu où elle a servi.
  if (def.rest) h.restedAt = { ...(h.restedAt ?? {}), [index]: s.tdj };
  // Dernière attaque de l'activation (Lame ensorcelée) : plus d'attaque de base ensuite.
  if (def.lastAttack) h.attacked = true;
  if (def.cadenceCost) h.cadence = Math.max(0, (h.cadence ?? 0) - def.cadenceCost);
  log(s, `${h.nom} lance ${name}${cost ? ` (${cost} PE)` : ''}${target ? ` sur ${target.nom}` : ''}.`, 'skill', { heroId: h.id, targetId: target?.id, action: 'skill', skill: index });
  emit(s, { type: 'skill', heroId: h.id, name, targetId: target?.id });
  s.lastEvent = { type: 'skill', heroId: h.id, name, targetId: target?.id };
  // Aveuglé mais réussi : le jet s'affiche, et la suite (traction…) attend son verdict.
  if (blind) {
    s.lastEvent = blind;
    emit(s, { type: 'chance', heroId: h.id, index: 0 });
    log(s, `${h.nom}, aveuglé, trouve ${target?.nom ?? 'sa cible'} (${blind.die}).`, 'info', { heroId: h.id, targetId: target?.id, action: 'blind', die: blind.die });
  }

  // Œil d'Urd (Grim) : la cible retourne sur sa case du début du tour de jeu.
  if (def.rewind) {
    const back = { ...target.tdjStart };
    relocate(s, target, back.x, back.y, 'teleport');
    emit(s, { type: 'text', heroId: target.id, text: 'Retour !' });
    log(s, `${target.nom} retourne où il était au début du tour de jeu.`, 'skill', { heroId: h.id, targetId: target.id });
    if (target.alive) afterMove(s, target, [back], rng);
    applyEffects(s, h, h, def.self, rng);
    return;
  }
  // Déjà-vu (Grim) : la cible subit de nouveau la dernière attaque reçue ce tour de jeu.
  if (def.dejaVu) {
    if (veilIgnores(s, h, target, rng)) return;
    const n = Math.min(def.dejaVu, target.lastBlow.dmg);
    log(s, `${target.nom} revit le coup : ${n} dégât(s).`, 'skill', { heroId: h.id, targetId: target.id });
    applyEffects(s, h, target, afterGuard(s, h, target, [{ dmg: n }], rng), rng);
    return;
  }
  // Échange (Zefyn) : les deux héros changent de case et quittent leurs corps à corps.
  if (def.swap) {
    const a = { x: h.x, y: h.y }, b = { x: target.x, y: target.y };
    relocate(s, h, b.x, b.y, 'teleport');
    relocate(s, target, a.x, a.y, 'teleport');
    h.leapt = true;
    emit(s, { type: 'text', heroId: target.id, text: 'Échange !' });
    log(s, `${h.nom} et ${target.nom} échangent leurs places.`, 'skill', { heroId: h.id, targetId: target.id });
    afterMove(s, h, [b], rng);
    if (target.alive) afterMove(s, target, [a], rng);
    // Un ennemi échangé tombe au corps à corps avec les alliés de Zefyn qui touchent sa case d'arrivée.
    if (target.alive && target.team !== h.team) {
      const held = onField(s).filter((o) => o.team === h.team && o.id !== h.id && !o.decoy && diagDistance(o, target) <= 1);
      for (const o of held) {
        if (!o.engagedWith.includes(target.id)) o.engagedWith.push(target.id);
        if (!target.engagedWith.includes(o.id)) target.engagedWith.push(o.id);
      }
      if (held.length) {
        emit(s, { type: 'text', heroId: target.id, text: 'Engagé !' });
        log(s, `${target.nom} se retrouve au corps à corps avec ${held.map((o) => o.nom).join(' et ')}.`, 'skill', { heroId: target.id });
      }
    }
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Grande envergure (Kuntur) : ses ailes couvrent la zone choisie (3 × 2), tant qu'il ne bouge pas et
  // jusqu'à sa prochaine activation (wingCover, combat.js).
  if (def.wingZone != null) {
    if (!wingZoneCells(s, h.x, h.y, def.wingZone).length) fail('Cette zone est hors du plateau.');
    h.wings = { zone: def.wingZone, x: h.x, y: h.y };
    emit(s, { type: 'area', cells: wingCells(s, h), heroId: h.id, name });
    emit(s, { type: 'text', heroId: h.id, text: name, tone: 'gain' });
    log(s, `${h.nom} ouvre ses ailes : les alliés derrière elles sont couverts des tirs et de la magie.`, 'skill', { heroId: h.id });
    applyEffects(s, h, h, def.self, rng);
    return;
  }
  // Curée (Kuntur) : il picore l'ennemi au contact. Chaque 4 ou 5 lui rend 1 PV, chaque 6 lui en rend 2.
  if (def.curee) {
    // Les trois dés partent ensemble, dans le panneau des soins : chaque 4 ou 5 rend 1 PV, chaque 6 en rend 2.
    const dice = Array.from({ length: def.curee.dice }, () => roll(6, rng));
    const gain = dice.reduce((sum, d) => sum + (d === 6 ? 2 : d >= 4 ? 1 : 0), 0);
    log(s, `${name} : ${dice.join(', ')}.`, 'info', { heroId: h.id, targetId: target.id });
    const got = gain ? healHero(s, h, gain, h) : 0;
    // `curee` : le panneau de soin montre l'ennemi picoré à gauche, Kuntur qui se nourrit à droite.
    s.lastEvent = { type: 'heal', heroId: h.id, targetId: h.id, casterDice: dice, healed: got, curee: { foeId: target.id, index } };
    if (got > 0) bonusXp(s, h, 'heal');
    log(s, `${h.nom} se nourrit sur ${target.nom} : ${got ? `+${got} PV` : 'rien'}.`, 'heal', { heroId: h.id, targetId: target.id });
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Feu des lucioles (Hotaru) : 1 PV direct par état différent de la cible, puis elle se soigne.
  if (def.glow) {
    const n = glowCount(target);
    log(s, `${name} sur ${target.nom} : ${n} état${n > 1 ? 's' : ''} différent${n > 1 ? 's' : ''}.`, 'skill', { heroId: h.id, targetId: target.id });
    if (n) applyEffects(s, h, target, afterGuard(s, h, target, [{ dmg: n }], rng), rng);
    if (h.alive && def.glow.heal) healHero(s, h, def.glow.heal, h);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Prisme (Lirièn) : autant de dés que la cible porte d'états ; chaque dé réussi lui retire 1 PV.
  if (def.prism) {
    const dice = Array.from({ length: stateCount(target) }, () => roll(6, rng));
    const hits = dice.filter((d) => d >= def.prism.need).length;
    log(s, `${name} sur ${target.nom} (${dice.length} état${dice.length > 1 ? 's' : ''}) : ${dice.join(', ')}.`, 'info', { heroId: h.id, targetId: target.id });
    if (hits) applyEffects(s, h, target, afterGuard(s, h, target, [{ dmg: hits }], rng), rng);
    s.lastEvent = { type: 'heal', heroId: h.id, targetId: target.id, casterDice: dice, healed: 0, need: def.prism.need, prism: { index, hits } };
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  if (def.kosmo) { castKosmo(s, h, def, { at, target, targets: (targetIds ?? []).map((id) => getHero(s, id)), cell2 }, rng); return; }

  // Caisse larguée (Zefyn) : un obstacle bas à 1 PV, qui reste tant qu'on ne le brise pas. Une par tour de jeu.
  if (def.crate) {
    const crate = { x: at.x, y: at.y, kind: 'caisse', crate: def.crate, low: true, dune: true, tdj: s.tdj, owner: h.id, team: h.team };
    s.map = { ...s.map, obstacles: [...s.map.obstacles, crate] };
    h.crateTdj = s.tdj;
    emit(s, { type: 'area', cells: [at], heroId: h.id, name });
    log(s, `${h.nom} largue une ${def.label.toLowerCase()}.`, 'skill', { heroId: h.id });
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Détonateur (Zefyn) : une de ses caisses saute, sans blesser personne ; sa sorte redevient disponible.
  if (def.detonate) {
    const blown = s.map.obstacles.find((o) => o.crate && o.owner === h.id && o.x === at.x && o.y === at.y);
    emit(s, { type: 'area', cells: [at], heroId: h.id, name: `Éclat de caisse ${blown?.crate}` });
    s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => !(o.crate && o.owner === h.id && o.x === at.x && o.y === at.y)) };
    emit(s, { type: 'text', heroId: h.id, text: 'Détonateur !' });
    log(s, `${h.nom} fait sauter une de ses caisses.`, 'skill', { heroId: h.id });
    return;
  }

  // Bombardement (Zefyn) : la zone est marquée au sol, en secret ; la bombe tombe quand il le décide (DROP_BOMB),
  // à partir du tour de jeu suivant.
  if (def.bomb) {
    if (pendingBomb(s, h)) fail('Une bombe attend déjà : larguez-la d\'abord.');
    const cells = clipToRange(h, def, areaCells(s, h, def.area, at, { dunes: true }));
    s.bombs = [...(s.bombs ?? []), { id: `${h.id}-${s.log.length}`, team: h.team, owner: h.id, name, cells, effects: def.effects, affects: def.area.affects, bomb: true, tdj: s.tdj }];
    emit(s, { type: 'area', cells, heroId: h.id, name, secret: h.team });
    log(s, `${h.nom} marque une zone en secret : la bombe tombera quand il le décidera.`, 'skill', { heroId: h.id });
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Wyrn et son double.
  if (def.double) {
    castDouble(s, h, def, at, index, rng);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Fuite : le dé est lancé tout de suite, la case d'arrivée se choisit ensuite.
  if (def.escape) {
    startEscape(s, h, index, def.escape, rng);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Compétence de faction : marquée pour toute l'armée jusqu'au tour de jeu suivant.
  if (def.factionOnce) s.factionSkill = { ...s.factionSkill, [h.team]: s.tdj };

  // Courant marin (Nalga) : le lanceur et les Nalga alliés du courant avancent dans son sens.
  if (def.current) {
    if (!def.dir) fail('Choisissez le sens du courant.');
    const [sx, sy] = def.dir;
    const along = (o) => (o.x - h.x) * sx + (o.y - h.y) * sy;
    // `stay` : les alliés que le joueur laisse sur place (le lanceur, lui, part toujours).
    const riders = currentRiders(s, h, def).filter((o) => o.id === h.id || !stay?.includes(o.id))
      .sort((a, b) => along(b) - along(a)); // le plus avancé d'abord : il libère la place des suivants
    emit(s, { type: 'area', cells: riders.map((o) => ({ x: o.x, y: o.y })), heroId: h.id, name });
    for (const o of riders) {
      const from = { x: o.x, y: o.y };
      if (unmovable(o, h)) continue;
      slide(s, o, sx, sy, def.current);
      const n = Math.abs(o.x - from.x) + Math.abs(o.y - from.y);
      log(s, n ? `${o.nom} est emporté par le ${name} (${n} case${n > 1 ? 's' : ''}).` : `${o.nom} est bloqué : le ${name} ne l'emporte pas.`, 'skill', { heroId: o.id });
    }
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Plaque de givre (Dévian) : comme le miel de Mitsuki, une nappe qui ralentit l'ennemi, jusqu'à la fin du tour de
  // jeu suivant ; une seule pour l'armée (la nouvelle remplace l'ancienne).
  if (def.frost) {
    const cells = areaCells(s, h, def.area, at);
    s.glyphs = [...(s.glyphs ?? []).filter((g) => !(g.frost && g.team === h.team)),
      { id: `givre-${h.team}-${s.tdj}`, team: h.team, owner: h.id, name, cells, heal: 0, until: s.tdj + 1, honey: true, frost: true, mouv: def.frost.mouv }];
    emit(s, { type: 'area', cells, heroId: h.id, name });
    log(s, `${h.nom} pose une ${name}.`, 'skill');
    for (const e of onField(s).filter((o) => o.team !== h.team)) stickHoney(s, e);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Sprits : posés un par un, ils explosent ensemble (3×3 chacun).
  if (def.sprits) {
    summonSprits(s, h, sprits, rng);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Plusieurs cibles : effets sur chacune, ou un jet de dés dont chaque réussite va à une cible.
  if (def.multi) {
    // `multiSame` : une seule cible choisie reçoit tout (Double détente : les deux tirs).
    const ids = def.multiSame && targetIds.length === 1 ? Array(def.multi).fill(targetIds[0]) : targetIds;
    castMulti(s, h, def, ids.map((id) => getHero(s, id)), rng);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Marée de corail (Toa) : tous ses coraux éclatent, armés ou non.
  if (def.coralTide) {
    for (const o of s.map.obstacles.filter((c) => c.coral && c.owner === h.id)) burstCoral(s, o, def.coralTide);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Muraille de stalagmites (Ymir) : une stalagmite sur chaque case libre autour de lui.
  if (def.stalagmites) {
    raiseStalagmites(s, h, name);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Pluie de cire (Amanda) : chaque case choisie est le coin d'une zone de `rain` × `rain` cases ; un héros sous
  // plusieurs zones n'est touché qu'une fois.
  if (def.rain) {
    const area = rainCells(s, cells, def.rain);
    emit(s, { type: 'area', cells: area, heroId: h.id, name });
    const hit = heroesIn(s, h, area, 'enemies');
    if (!hit.length) log(s, 'La pluie ne touche personne.');
    breakDunes(s, h, area, 'enemies', def.effects);
    hit.forEach((t) => { if (!veilIgnores(s, h, t, rng)) applyEffects(s, h, t, afterGuard(s, h, t, def.effects, rng), rng); });
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Bulle d'air (Onu) : une zone 3 × 3, sans PV, qui reste en jeu. Deux au plus : `drop` (ids des bulles qui
  // disparaissent, sans éclater) est exigé quand les deux sont déjà posées.
  if (def.bubble) {
    const mine = bubblesOf(s, h), gone = (drop ?? []).filter((id) => mine.some((b) => b.id === id));
    if (mine.length - gone.length >= def.bubble.max) fail('Deux bulles sont déjà en jeu : choisissez celle qui disparaît.');
    s.glyphs = (s.glyphs ?? []).filter((g) => !gone.includes(g.id));
    if (gone.length) log(s, `${h.nom} laisse se dissiper ${gone.length > 1 ? 'ses deux bulles' : 'une bulle'}.`, 'skill');
    const cells = areaCells(s, h, def.area, at).filter((c) => !isObstacle(s.map, c.x, c.y));
    s.bubbleSeq = (s.bubbleSeq ?? 0) + 1;
    s.glyphs = [...(s.glyphs ?? []), { id: `bulle-${h.id}-${s.bubbleSeq}`, team: h.team, owner: h.id, name, cells, x: at.x, y: at.y, heal: 0, until: 9999, bubble: true }];
    emit(s, { type: 'area', cells, heroId: h.id, name });
    log(s, `${h.nom} pose une bulle d'air.`, 'skill', { heroId: h.id });
    return;
  }
  // Ressac et Maelström (Onu) : une bulle, ou toutes, aspirent les ennemis alentour.
  if (def.suck) {
    const mine = bubblesOf(s, h);
    const picked = def.suck.all ? mine : mine.filter((b) => b.cells.some((c) => c.x === at.x && c.y === at.y)).slice(0, 1);
    if (def.suck.heal) {
      const inside = onField(s).filter((t) => t.team === h.team && !isPawn(t) && picked.some((b) => b.cells.some((c) => c.x === t.x && c.y === t.y)));
      inside.forEach((t) => applyEffects(s, h, t, [{ heal: def.suck.heal }], rng));
    }
    // Maelström : chaque ennemi n'est aspiré que par la bulle la plus proche de lui.
    const nearest = (e) => picked.filter((b) => diagDistance(e, b) <= def.suck.reach).sort((x, y) => diagDistance(e, x) - diagDistance(e, y))[0];
    const share = new Map(picked.map((b) => [b.id, []]));
    enemiesOf(s, h).forEach((e) => { const b = nearest(e); if (b) share.get(b.id).push(e.id); });
    picked.forEach((b) => suckInto(s, h, b, def.suck, rng, share.get(b.id)));
    return;
  }
  // Renvoi (Félix) : toutes ses invocations disparaissent, sans rien blesser.
  if (def.dismiss) {
    minionsOf(s, h).forEach((m) => dispelMinion(s, m));
    return;
  }
  // Félix : revenants (jusqu'à trois, sur les cases libres les plus proches), goule (une seule), Charnier (les autres
  // invocations éclatent sans dégâts).
  if (def.summon) {
    const mine = minionsOf(s, h);
    if (def.summon === 'revenant') {
      const n = MINIONS.revenant.max - mine.filter((m) => m.minion === 'revenant').length;
      const born = summonSpots(s, h).slice(0, n).map((c) => spawnMinion(s, h, 'revenant', c));
      emit(s, { type: 'area', cells: born.map((m) => ({ x: m.x, y: m.y })), heroId: h.id, name });
      log(s, `${h.nom} : ${born.length} revenant(s) sortent de terre.`, 'skill', { heroId: h.id });
      return;
    }
    mine.filter((m) => def.summon === 'charnier' || m.minion === def.summon).forEach((m) => dispelMinion(s, m, 'éclate'));
    const m = spawnMinion(s, h, def.summon, at);
    emit(s, { type: 'area', cells: [at], heroId: h.id, name });
    log(s, `${h.nom} invoque ${m.nom === 'Goule' ? 'une goule' : 'le Charnier'}.`, 'skill', { heroId: h.id });
    return;
  }

  // Brume (Wakinya) : lui et ses alliés dans la zone deviennent invisibles ; `fog.need` : un dé à réussir d'abord.
  if (def.fog) {
    const cells = areaCells(s, h, def.area, at);
    emit(s, { type: 'area', cells, heroId: h.id, name });
    if (def.fog.need && !chanceRoll(s, h, { passive: name, need: def.fog.need, ok: 'La brume se lève', ko: 'Rien' }, rng).success) {
      log(s, `${h.nom} : ${name}, la brume ne prend pas.`, 'skill');
      return;
    }
    const inside = (t) => cells.some((c) => c.x === t.x && c.y === t.y);
    const hidden = onField(s).filter((t) => t.team === h.team && !t.decoy && inside(t));
    if (!hidden.length) log(s, 'La brume ne cache personne.');
    hidden.forEach((t) => applyEffects(s, h, t, [{ invisible: true }], rng));
    return;
  }

  // Foudre (Wakinya) : `bolts.n` éclairs de `bolts.size` × `bolts.size` cases tombent au hasard dans la zone, sans se
  // recouvrir. Chacun blesse tout héros dessous (lanceur excepté) ; un seul dé par éclair pour l'aveuglement.
  if (def.bolts) {
    const zone = areaCells(s, h, def.area, at), inZone = new Set(zone.map((c) => key(c.x, c.y)));
    const { n, size, blind } = def.bolts;
    const square = (c) => Array.from({ length: size * size }, (_, i) => ({ x: c.x + (i % size), y: c.y + Math.floor(i / size) }));
    let spots = zone.filter((c) => square(c).every((q) => inZone.has(key(q.x, q.y))));
    emit(s, { type: 'area', cells: zone, heroId: h.id, name });
    for (let b = 0; b < n && spots.length; b++) {
      const cells = square(spots[roll(spots.length, rng) - 1]);
      const taken = new Set(cells.map((c) => key(c.x, c.y)));
      spots = spots.filter((c) => square(c).every((q) => !taken.has(key(q.x, q.y))));
      emit(s, { type: 'area', cells, heroId: h.id, name: `${name} (éclair)` });
      const hit = heroesIn(s, h, cells, 'all');
      if (!hit.length) { log(s, `Un éclair de ${name} tombe sans toucher personne.`); continue; }
      breakDunes(s, h, cells, 'all', def.effects);
      hit.forEach((t) => applyEffects(s, h, t, afterGuard(s, h, t, def.effects, rng), rng));
      const dazed = hit.filter((t) => t.alive);
      if (dazed.length && chanceRoll(s, h, { passive: name, need: blind, ok: 'Aveuglés', ko: 'Rien' }, rng).success) {
        dazed.forEach((t) => addCondition(s, t, 'Aveuglement', undefined, rng));
      }
    }
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Péage (Sirius) : une barrière de 2 × 2 au sol, jusqu'à la fin du tour de jeu suivant ; une seule à la fois.
  if (def.toll) {
    const cells = clipToRange(h, def, areaCells(s, h, def.area, at));
    s.glyphs = [...(s.glyphs ?? []).filter((g) => !(g.toll && g.owner === h.id)),
      { id: `peage-${h.id}-${s.tdj}`, team: h.team, owner: h.id, name: `Péage de ${h.nom}`, cells, heal: 0, until: s.tdj + 1, toll: true }];
    emit(s, { type: 'area', cells, heroId: h.id, name });
    log(s, `${h.nom} dresse un péage.`, 'skill', { heroId: h.id });
    for (const e of onField(s).filter((o) => o.team !== h.team)) payToll(s, e, [e], rng);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Miel (Mitsuki) : une nappe au sol jusqu'à la fin du tour de jeu suivant, deux au plus (la plus ancienne part).
  if (def.honey) {
    const cells = clipToRange(h, def, areaCells(s, h, def.area, at));
    const mine = (s.glyphs ?? []).filter((g) => g.honey && g.owner === h.id);
    const drop = new Set(mine.slice(0, Math.max(0, mine.length - (def.honey.max - 1))).map((g) => g.id));
    s.honeySeq = (s.honeySeq ?? 0) + 1;
    s.glyphs = [...(s.glyphs ?? []).filter((g) => !drop.has(g.id)),
      { id: `miel-${h.id}-${s.honeySeq}`, team: h.team, owner: h.id, name, cells, heal: 0, until: s.tdj + 1, honey: true, mouv: def.honey.mouv }];
    emit(s, { type: 'area', cells, heroId: h.id, name });
    log(s, `${h.nom} répand ${name}.`, 'skill');
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Point d'eau (Sobek) : une mare au sol, une seule à la fois ; il n'y reçoit aucun état (voir addCondition).
  if (def.pond) {
    const cells = areaCells(s, h, def.area, at);
    s.glyphs = [...(s.glyphs ?? []).filter((g) => !(g.pond && g.owner === h.id)), { id: `mare-${h.id}`, team: h.team, owner: h.id, name, cells, heal: 0, until: 9999, pond: true }];
    emit(s, { type: 'area', cells, heroId: h.id, name });
    log(s, `${h.nom} creuse ${name}.`, 'skill');
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Sceau de lumière (Bromm) : un sceau au sol qui soigne les alliés qui y commencent leur activation.
  if (def.glyph) {
    const cells = clipToRange(h, def, areaCells(s, h, def.area, at));
    s.glyphs = [...(s.glyphs ?? []), { id: `${h.id}-${s.log.length}`, team: h.team, owner: h.id, name, cells, heal: def.glyph.heal, until: s.tdj + 1 }];
    emit(s, { type: 'area', cells, heroId: h.id, name });
    log(s, `${h.nom} grave ${name} au sol.`, 'skill');
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Fumigène à vapeur (Fenka) : jusqu'à la fin du tour de jeu, elle traverse et voit à travers le décor de la zone.
  if (def.smoke) {
    const lo = -Math.floor((def.area.size - 1) / 2), cells = [];
    for (let dx = lo; dx < lo + def.area.size; dx++) {
      for (let dy = lo; dy < lo + def.area.size; dy++) if (inBounds(s.map, at.x + dx, at.y + dy)) cells.push({ x: at.x + dx, y: at.y + dy });
    }
    s.smokes = [...(s.smokes ?? []), { id: `${h.id}-${s.log.length}`, team: h.team, owner: h.id, name, cells }];
  }

  // Bonds.
  if (def.leap === 'cell') {
    relocate(s, h, at.x, at.y, def.teleport ? 'teleport' : 'leap');
    h.leapt = true;
    // Pas de l'ombre (Kraama) : l'ennemi invisible à côté duquel elle surgit redevient visible.
    if (def.unveil) {
      for (const t of onField(s).filter((e) => e.team !== h.team && e.invisible && diagDistance(e, at) <= 1)) {
        t.invisible = false;
        emit(s, { type: 'text', heroId: t.id, text: 'Démasqué !' });
        log(s, `${h.nom} surgit de l'ombre : ${t.nom} redevient visible.`);
      }
    }
    afterMove(s, h, [at], rng);
  } else if (def.leap === 'toTarget' && distance(h, target) > 1) {
    const spot = freeAdjacent(s, target, h, h.id)[0], from = { x: h.x, y: h.y };
    // Charge (Kifaru) : les cases parcourues comptent pour les dégâts (`perRun`).
    if (spot) { h.chargeRun = diagDistance(from, spot); relocate(s, h, spot.x, spot.y, 'leap'); afterMove(s, h, [spot], rng); }
  } else if (def.vault) {
    // Voltige (Kito) : il saute par-dessus sa cible et retombe de l'autre côté, avant de frapper.
    const spot = vaultCell(s, h, target);
    relocate(s, h, spot.x, spot.y, 'leap');
    h.leapt = true;
    afterMove(s, h, [spot], rng);
  }

  // Bac à sable (Séí) : la dune choisie glisse sur sa nouvelle case.
  if (def.duneMove) {
    const d = dunesOf(s, h).find((o) => o.x === at.x && o.y === at.y);
    s.map = { ...s.map, obstacles: s.map.obstacles.map((o) => (o === d ? { ...o, x: cell2.x, y: cell2.y } : o)) };
    emit(s, { type: 'area', cells: [{ x: cell2.x, y: cell2.y }], heroId: h.id, name });
    log(s, `${h.nom} déplace une dune.`, 'skill', { heroId: h.id });
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Dune (Séí) : la case devient un obstacle bas, qui bloque le passage mais pas la vue.
  if (def.dune) {
    const placed = cells?.length ? cells : [at];
    s.map = { ...s.map, obstacles: [...s.map.obstacles, ...placed.map((c) => ({ x: c.x, y: c.y, low: true, kind: 'dune', dune: true, owner: h.id, team: h.team }))] };
    emit(s, { type: 'area', cells: placed.map(({ x, y }) => ({ x, y })), heroId: h.id, name });
    log(s, placed.length > 1 ? `${h.nom} dresse ${placed.length} dunes.` : `${h.nom} dresse une dune.`, 'skill');
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Fosse (Oktav) : obstacles bas comme la dune, mais indestructibles ; au-delà de `def.pit` fosses en jeu, les plus
  // anciennes se comblent.
  if (def.pit) {
    const mine = s.map.obstacles.filter((o) => o.pit && o.owner === h.id);
    const filled = new Set(mine.slice(0, Math.max(0, mine.length + cells.length - def.pit)));
    const dug = cells.map((c) => (def.coral
      ? { x: c.x, y: c.y, low: true, kind: 'corail', pit: true, coral: true, dune: true, born: s.tdj, owner: h.id, team: h.team }
      : { x: c.x, y: c.y, low: true, kind: 'fosse', pit: true, owner: h.id, team: h.team }));
    s.map = { ...s.map, obstacles: [...s.map.obstacles.filter((o) => !filled.has(o)), ...dug] };
    emit(s, { type: 'area', cells: cells.map(({ x, y }) => ({ x, y })), heroId: h.id, name });
    const n = cells.length;
    if (def.coral) log(s, `${h.nom} fait pousser ${n > 1 ? `${n} coraux` : 'un corail'}${filled.size ? ` ; ${filled.size > 1 ? `les ${filled.size} plus anciens tombent` : 'le plus ancien tombe'}` : ''}.`, 'skill');
    else log(s, `${h.nom} creuse ${n > 1 ? `${n} fosses` : 'une fosse'}${filled.size ? ` ; ${filled.size > 1 ? `les ${filled.size} plus anciennes se comblent` : 'la plus ancienne se comble'}` : ''}.`, 'skill');
    grantXp(s, h, def.xp ?? 0);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Planté totémique (Kaliana) : un totem du type choisi sur la case. Il a 1 PV comme une dune (`dune`) : une attaque
  // ennemie qui touche l'abat. Ses totems restent en jeu ensemble, un seul par type, un seul planté par tour de jeu.
  if (def.totem) {
    h.totemTdj = s.tdj;
    s.map = { ...s.map, obstacles: [...s.map.obstacles, { x: at.x, y: at.y, low: true, kind: 'totem', totem: def.totem, dune: true, owner: h.id, team: h.team }] };
    emit(s, { type: 'area', cells: [at], heroId: h.id, name });
    log(s, `${h.nom} plante un totem de ${def.totem}.`, 'skill');
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Pièges.
  if (def.trap) {
    const cells = clipToRange(h, def, areaCells(s, h, def.area, at));
    log(s, `${h.nom} pose un piège (${name}).`, 'skill');
    // À la pose, les ennemis déjà dans la zone prennent tout : dégâts et effet. Le piège reste ensuite pour le
    // premier ennemi qui y passe, qui ne reçoit que l'effet (pas les dégâts).
    const caught = heroesIn(s, h, cells, def.area.affects);
    if (caught.length) emit(s, { type: 'area', cells, heroId: h.id, name });
    caught.forEach((t) => { if (!veilIgnores(s, h, t, rng)) applyEffects(s, h, t, afterGuard(s, h, t, def.effects, rng), rng); });
    // `trapDmg` (sceaux et collets d'une case) : le premier ennemi qui y entre prend aussi les dégâts.
    const lasting = def.trapDmg ? def.effects : def.effects.filter((e) => e.dmg == null);
    if (lasting.length) s.traps.push({ id: `${h.id}-${s.log.length}`, team: h.team, owner: h.id, name, cells, effects: lasting });
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Zones.
  if (def.area) {
    const origin = def.area.at === 'self' ? null : at;
    const cells = clipToRange(h, def, areaCells(s, h, def.area, origin ?? (def.area.shape === 'radius' ? null : at)));
    emit(s, { type: 'area', cells, heroId: h.id, name });
    // `los` (Soleil levant) : seuls ceux que le lanceur voit, le décor coupant la vue.
    const seen = def.area.los ? sightBlockers(s, { heroes: false }) : null;
    const hit = heroesIn(s, h, cells, def.area.affects).filter((t) => !seen || hasLineOfSight(h, t, seen));
    if (!hit.length) log(s, 'La zone ne touche personne.');
    breakDunes(s, h, clipToRange(h, def, areaCells(s, h, def.area, origin ?? (def.area.shape === 'radius' ? null : at), { dunes: true })), def.area.affects, def.effects);
    const pvBefore = hit.reduce((n, t) => n + t.pv, 0);
    hit.forEach((t) => { if (!veilIgnores(s, h, t, rng)) applyEffects(s, h, t, afterGuard(s, h, t, def.effects, rng), rng); });
    if (def.area.duneStorm) duneStorm(s, h, hit, rng);
    // Cercle des Nornes (Grim) : le lanceur et ses alliés de la zone reçoivent leurs propres effets.
    if (def.area.allies) for (const a of [h, ...heroesIn(s, h, cells, 'allies')]) applyEffects(s, h, a, def.area.allies, rng);
    // Gueule de l'enfer : tous les héros touchés reculent dans le sens du tir (les plus loin d'abord, pour ne pas
    // se gêner), puis le lanceur recule dans l'autre sens.
    if (def.area.blast || def.area.recoil) {
      const [sx, sy] = aimDir(h, at);
      const far = (t) => (t.x - h.x) * sx + (t.y - h.y) * sy;
      for (const t of [...hit].sort((a, b) => far(b) - far(a))) {
        if (!def.area.blast || !t.alive || unmovable(t, h)) continue;
        const from = { x: t.x, y: t.y };
        slide(s, t, sx, sy, def.area.blast);
        if (t.x !== from.x || t.y !== from.y) log(s, `${t.nom} est repoussé de ${Math.abs(t.x - from.x) + Math.abs(t.y - from.y)} case(s).`);
      }
      if (def.area.recoil && h.alive) slide(s, h, -sx, -sy, def.area.recoil);
    }
    // Charge en ligne (Troupeau, Cyclone) : le lanceur finit sur la dernière case libre de la ligne.
    if (def.chargeLine && h.alive) {
      const spot = [...cells].reverse().find((c) => isFree(s, c.x, c.y));
      if (spot) { relocate(s, h, spot.x, spot.y, 'leap'); h.leapt = true; afterMove(s, h, [spot], rng); }
    }
    // Porte étendard : le lanceur gagne un bonus de plus si au moins un allié est dans la zone.
    if (def.area.selfIfAllies && hit.some((t) => t.team === h.team && t.id !== h.id)) applyEffects(s, h, h, def.area.selfIfAllies, rng);
    // Synchronie (Hotaru) : un bonus de plus pour chacun s'ils sont assez nombreux dans la zone.
    if (def.area.bonusIfCount && hit.length >= def.area.bonusIfCount.n) {
      hit.forEach((t) => applyEffects(s, h, t, def.area.bonusIfCount.effects, rng));
      if (def.area.bonusIfCount.self && !hit.includes(h)) applyEffects(s, h, h, def.area.bonusIfCount.effects, rng);
    }
    // Tourbillon de colère : -1 PE à chaque équipe qui a un héros dans la zone.
    if (def.area.drainPe) {
      const lost = {};
      for (const team of new Set(hit.map((t) => t.team))) {
        lost[team] = Math.min(def.area.drainPe, s.pe[team]);
        s.pe[team] -= lost[team];
        log(s, `L'équipe ${team} perd ${def.area.drainPe} PE.`, 'condition');
      }
      hit.forEach((t) => { if (lost[t.team]) emit(s, { type: 'pe', heroId: t.id, amount: -lost[t.team] }); });
    }
    // Donnant donnant : les alliés de la zone récupèrent ce que les ennemis viennent de perdre.
    if (def.area.healAllies) {
      const total = pvBefore - hit.reduce((n, t) => n + t.pv, 0);
      const allies = heroesIn(s, h, cells, 'allies');
      if (total > 0 && allies.length) {
        log(s, `${name} : ${total} PV rendus à ${allies.map((a) => a.nom).join(', ')}.`, 'heal');
        if (allies.filter((a) => healHero(s, a, total, h) > 0).length) bonusXp(s, h, 'heal');
      }
    }
  } else if (target) {
    if (veilIgnores(s, h, target, rng)) { applyEffects(s, h, h, def.self, rng); return; }
    // Mise en terre : la fosse voisine de la cible est comblée.
    const pit = def.bury ? pitNear(s, target) : null;
    if (pit) {
      s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => o !== pit) };
      emit(s, { type: 'area', cells: [{ x: pit.x, y: pit.y }], heroId: h.id, name });
    }
    const pvBefore = target.pv;
    // Drain de lumière (`drainDice`) : les PV retirés se jouent aux dés, 1 PV par dé réussi.
    const drainRoll = def.drainDice ? Array.from({ length: def.drainDice.dice }, () => roll(6, rng)) : null;
    const drained = drainRoll?.filter((d) => d >= def.drainDice.need).length ?? 0;
    if (drainRoll) log(s, `${name} : ${drainRoll.join(', ')}.`, 'info', { heroId: h.id, targetId: target.id });
    applyEffects(s, h, target, afterGuard(s, h, target, drainRoll ? (drained ? [{ dmg: drained }] : []) : def.effects, rng), rng);
    // Drain (Drain mécanique) : l'allié choisi récupère les PV que la cible vient de perdre.
    if (def.drainTo) {
      const ally = getHero(s, allyId), lost = pvBefore - Math.max(0, target.pv);
      if (lost > 0 && ally?.alive) {
        log(s, `${name} : ${lost} PV drainés vers ${ally.nom}.`, 'heal');
        if (healHero(s, ally, lost, h) > 0) bonusXp(s, h, 'heal');
      }
      // Le panneau de soin montre l'ennemi drainé à gauche, l'allié qui reçoit et les dés à droite.
      if (drainRoll && ally) s.lastEvent = { type: 'heal', heroId: h.id, targetId: ally.id, casterDice: drainRoll, healed: Math.max(0, lost), need: def.drainDice.need, drain: { foeId: target.id, index } };
    }
    // À la curée (Malkhor) : l'allié désigné frappe aussitôt la cible avec son attaque de base, même déjà activé.
    if (def.allyStrike) {
      const ally = getHero(s, allyId), kind = ally && allyStrikeKind(s, ally, target);
      if (kind && ally.alive && target.alive) {
        emit(s, { type: 'text', heroId: ally.id, text: 'À la curée !' });
        strike(s, ally, target, { kind, consumeNext: false, label: `(${name})`, skill: index }, rng);
      }
    }
    if (def.moveTarget && target.alive && unmovable(target, h)) {
      emit(s, { type: 'text', heroId: target.id, text: 'Inébranlable' });
      log(s, `${target.nom} est inébranlable : il ne bouge pas.`);
    } else if (def.moveTarget && target.alive) {
      relocate(s, target, cell2.x, cell2.y, 'forced');
      log(s, `${target.nom} est déplacé.`);
      if (target.team !== h.team) afterMove(s, target, [cell2], rng);
    }
  }
  applyEffects(s, h, h, def.self, rng);  // Un-deux (Ulf) : une compétence lancée sur un ennemi arme son prochain coup de poing.
  if (hasPassive(h, 'unDeux') && (def.target === 'enemy' || def.area?.affects === 'enemies')) {
    h.unDeux = true;
    emit(s, { type: 'text', heroId: h.id, text: 'Un-deux !' });
  }
}

/**
 * Compétence à plusieurs cibles (`def.multi`). Avec `diceRoll` ({ n, need, cycle }) : n dés, chaque réussite applique
 * les effets à une cible : le dé i à la i-ème cible choisie (`cycle` : on reprend la liste depuis le début, une seule
 * cible reçoit donc tout). Sinon, les effets touchent chaque cible. Sang glacé (Ymir) : +2 PV par ennemi immobilisé.
 */
function castMulti(s, h, def, targets, rng) {
  const hits = [];
  if (def.diceRoll) {
    const { n, need, cycle } = def.diceRoll;
    for (let i = 0; i < n; i++) {
      const t = cycle ? targets[i % targets.length] : targets[i];
      if (!t) break;
      const { die, success } = chanceRoll(s, h, {
        passive: def.comp.nom, need, targetId: t.id,
        ok: { text: 'Réussi !', detail: `${t.nom} est touché` }, ko: { text: 'Raté', detail: `il fallait ${need}+` },
      }, rng);
      log(s, `${def.comp.nom} : dé ${i + 1} (${die}) pour ${t.nom}${success ? '' : ', raté'}.`, 'info', { heroId: h.id, targetId: t.id, die });
      if (success) hits.push(t);
    }
  } else hits.push(...targets);
  emit(s, { type: 'area', cells: targets.map((t) => ({ x: t.x, y: t.y })), heroId: h.id, name: def.comp.nom });
  for (const [i, t] of hits.entries()) {
    if (!t.alive || !h.alive || veilIgnores(s, h, t, rng)) continue;
    const frozen = hasCondition(t, 'Immobilisation');
    // `multiDice` : dés imposés à l'attaque de la i-ème cible.
    const effects = def.multiDice ? def.effects.map((e) => (e.strike ? { ...e, strike: { ...e.strike, dice: def.multiDice[i] } } : e)) : def.effects;
    applyEffects(s, h, t, afterGuard(s, h, t, effects, rng), rng);
    if (def.coldBlood && !frozen && hasCondition(t, 'Immobilisation') && h.alive && hasPassive(h, 'sangGlace') && healHero(s, h, 2, h) > 0) {
      log(s, `${h.nom} : Sang glacé (+2 PV).`, 'heal');
    }
  }
}

/** Muraille de stalagmites (Ymir) : 1 PV chacune (comme une dune), bloque le passage sauf pour lui, pas la vue ; fond après 2 tours de jeu. */
function raiseStalagmites(s, h, name) {
  const blocked = blockedCells(s, h.id);
  const cells = [];
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      const x = h.x + dx, y = h.y + dy;
      if ((dx || dy) && inBounds(s.map, x, y) && !blocked.has(key(x, y))) cells.push({ x, y });
    }
  }
  const spikes = cells.map(({ x, y }) => ({ x, y, low: true, kind: 'stalagmite', dune: true, passOwner: true, owner: h.id, team: h.team, born: s.tdj }));
  s.map = { ...s.map, obstacles: [...s.map.obstacles, ...spikes] };
  emit(s, { type: 'area', cells, heroId: h.id, name });
  log(s, cells.length ? `${h.nom} dresse ${cells.length} stalagmite(s) autour de lui.` : 'Aucune case libre autour de lui.', 'skill');
}

/** Cases de fumée de `h` (Fumigène à vapeur), en clés. */
export const smokeKeys = (s, h) => new Set((s.smokes ?? []).filter((z) => z.owner === h.id).flatMap((z) => z.cells.map((c) => key(c.x, c.y))));
/** Retire d'un ensemble de cases bloquantes celles de la fumée de `h` : il voit (ou passe) à travers. */
export function smokeClear(s, h, set) {
  const smoke = smokeKeys(s, h);
  smoke.forEach((k) => set.delete(k));
  return set;
}

/**
 * Compétences de Wyrn autour de son double (`def.double`) :
 * 'spawn' le fait apparaître sur la case choisie (le joueur dit ensuite lequel est le vrai : action CHOOSE_REAL),
 * 'guard' : jusqu'à la fin du tour de jeu, le double prend la première attaque ennemie (Reflet sacrifié),
 * 'swap' : Wyrn et son double échangent leurs places (Volte-face), 'burst' le fait éclater sur les ennemis à 1 case de lui,
 * 'swarm' frappe au corps à corps chaque ennemi au contact de Wyrn ou du double.
 */
function castDouble(s, h, def, at, index, rng) {
  const d = doubleOf(s, h);
  const around = (c) => areaCells(s, h, { shape: 'square', size: 3 }, c);
  const near = (c) => enemiesOf(s, h).filter((e) => diagDistance(e, c) <= 1);
  const name = def.comp.nom;
  if (def.double === 'spawn') {
    const copy = structuredClone(h);
    Object.assign(copy, {
      id: `${h.id}-double`, decoy: true, ownerId: h.id, x: at.x, y: at.y, engagedWith: [], passives: [], awaken: [],
      nextAttack: null, double: false, doubleChoice: false, moved: false, moveBody: null,
    });
    s.heroes.push(copy);
    h.double = true;
    h.doubleChoice = true;
    emit(s, { type: 'area', cells: [{ x: h.x, y: h.y }, at], heroId: h.id, name: 'Reflet sacrifié' });
    log(s, `${h.nom} se dédouble : lequel est le vrai ?`, 'skill');
  } else if (def.double === 'guard') {
    h.mirrorGuard = true;
    emit(s, { type: 'area', cells: [{ x: h.x, y: h.y }, { x: d.x, y: d.y }], heroId: h.id, name });
    emit(s, { type: 'text', heroId: h.id, text: 'Reflet' });
    log(s, `${h.nom} se cache derrière son reflet : la prochaine attaque frappera son double.`, 'skill');
  } else if (def.double === 'swap') {
    emit(s, { type: 'area', cells: [{ x: h.x, y: h.y }, { x: d.x, y: d.y }], heroId: h.id, name });
    swapDouble(s, h, d);
    log(s, `${h.nom} et son double échangent leurs places.`, 'skill');
  } else if (def.double === 'burst') {
    const hit = near(d);
    emit(s, { type: 'area', cells: around(d), heroId: h.id, name });
    dispelDouble(s, d, 'éclate en spores');
    if (!hit.length) log(s, 'Les spores ne touchent personne.');
    hit.forEach((t) => { if (!veilIgnores(s, h, t, rng)) applyEffects(s, h, t, afterGuard(s, h, t, def.effects, rng), rng); });
  } else if (def.double === 'swarm') {
    const hit = enemiesOf(s, h).filter((e) => diagDistance(e, h) <= 1 || (d && diagDistance(e, d) <= 1));
    const cells = [...around(h), ...(d ? around(d) : [])];
    emit(s, { type: 'area', cells: cells.filter((c, i) => cells.findIndex((o) => o.x === c.x && o.y === c.y) === i), heroId: h.id, name });
    if (!hit.length) log(s, 'L\'essaim ne touche personne.');
    hit.forEach((t) => { if (h.alive && t.alive) strike(s, h, t, { kind: 'melee', consumeNext: false, label: `(${name})`, skill: index }, rng); });
  }
}

/** Les deux Sprits d'Alfred : le feu blesse les ennemis, l'air soigne les alliés (lanceur compris). */
/**
 * Tempête de sable (Séí) : toutes ses dunes du plateau explosent et disparaissent ; chaque ennemi pris dans la tempête
 * (`hit`) perd autant de PV qu'il y avait de dunes, où qu'elles soient.
 */
function duneStorm(s, h, hit, rng) {
  const mine = s.map.obstacles.filter((o) => o.kind === 'dune' && (o.owner ?? h.id) === h.id && o.team === h.team);
  if (!mine.length) return;
  s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => !mine.includes(o)) };
  log(s, mine.length > 1 ? `${mine.length} dunes explosent !` : 'La dune explose !', 'skill', { heroId: h.id });
  for (const d of mine) emit(s, { type: 'area', cells: [{ x: d.x, y: d.y }], heroId: h.id, name: 'Explosion de dune' });
  hit.filter((t) => t.alive && t.team !== h.team)
    .forEach((t) => { if (!veilIgnores(s, h, t, rng)) applyEffects(s, h, t, [{ dmg: mine.length }], rng); });
}

/**
 * Dunes (Séí), totems (Kaliana) et coraux (Toa, marqués `dune` eux aussi : 1 PV) ennemis pris dans une zone qui inflige des dégâts directs (`dmg`, sans jet) : ils
 * n'ont qu'1 PV, ils s'effondrent. Les dégâts lancés aux dés (`strike`) ne les touchent pas : on les attaque à part.
 */
/**
 * Caisse de Zefyn brisée par `h` (attaque ou zone) : elle explose, -1 PV à tout héros sur les 8 cases autour d'elle,
 * alliés comme ennemis. Rien si c'est son propre poseur qui la détruit (Détonateur, Bombardement).
 */
export function crateBlast(s, h, crate) {
  if (!crate?.crate || crate.owner === h.id) return;
  // L'explosion couvre le carré de 3 × 3 autour de la caisse (à l'écran, en plus de l'éclat de la caisse).
  const blast = [-1, 0, 1].flatMap((dx) => [-1, 0, 1].map((dy) => ({ x: crate.x + dx, y: crate.y + dy })))
    .filter((c) => c.x >= 0 && c.y >= 0 && c.x < s.map.width && c.y < s.map.height);
  emit(s, { type: 'area', cells: blast, heroId: h.id, name: 'Explosion de caisse' });
  const hit = onField(s).filter((t) => Math.max(Math.abs(t.x - crate.x), Math.abs(t.y - crate.y)) === 1);
  log(s, `La caisse explose${hit.length ? ` : ${hit.map((t) => t.nom).join(', ')} ${hit.length > 1 ? 'perdent' : 'perd'} 1 PV` : ', sans toucher personne'}.`, 'attack', { heroId: h.id });
  hit.forEach((t) => damage(s, t, 1, 0, h));
}

function breakDunes(s, h, cells, affects, effects) {
  if (affects === 'allies' || !effects?.some((e) => e.dmg > 0)) return;
  const set = new Set(cells.map((c) => key(c.x, c.y)));
  // Une zone qui blesse tout le monde (`affects: 'all'`, Saccageur) brise aussi ceux de son propre camp.
  const broken = s.map.obstacles.filter((o) => o.dune && (affects === 'all' || o.team !== h.team) && set.has(key(o.x, o.y)));
  if (!broken.length) return;
  s.map = { ...s.map, obstacles: s.map.obstacles.filter((o) => !broken.includes(o)) };
  for (const o of broken) if (o.crate) emit(s, { type: 'area', cells: [{ x: o.x, y: o.y }], heroId: h.id, name: `Éclat de caisse ${o.crate}` });
  for (const o of broken) if (o.crate) crateBlast(s, h, o);
  for (const o of broken) log(s, o.totem ? `Le totem de ${o.totem} tombe.` : o.coral ? 'Le corail se brise.' : o.crate ? 'La caisse éclate.' : 'La dune s\'effondre.', 'attack', { heroId: h.id });
}

/** Courant marin : le lanceur et les héros de sa faction, dans son camp, à `currentRadius` cases ou moins de lui. */
export const currentRiders = (s, h, def) => [h, ...onField(s).filter((o) => o.id !== h.id && o.team === h.team && o.faction === h.faction
  && !isPawn(o) && diagDistance(o, h) <= def.currentRadius)];
/** Courant marin : la zone du courant, les cases à `currentRadius` ou moins du lanceur (pour l'affichage). */
export function currentAura(s, h, def) {
  const r = def.currentRadius, cells = [];
  for (let x = h.x - r; x <= h.x + r; x++) for (let y = h.y - r; y <= h.y + r; y++) if (inBounds(s.map, x, y) && !isObstacle(s.map, x, y)) cells.push({ x, y });
  return cells;
}
/** Courant marin : le trajet du lanceur dans le sens de la variante (jusqu'au bord ou au premier décor). */
export function currentCells(s, h, def) {
  if (!def?.dir) return [];
  const cells = [];
  for (let i = 1; i <= def.current; i++) {
    const c = { x: h.x + def.dir[0] * i, y: h.y + def.dir[1] * i };
    if (!inBounds(s.map, c.x, c.y) || isObstacle(s.map, c.x, c.y)) break;
    cells.push(c);
  }
  return cells;
}

export const SPRIT_KINDS = {
  feu: { nom: 'Sprit de feu', de: 'de feu', affects: 'enemies', effects: [{ dmg: 1 }] },
  air: { nom: 'Sprit d\'air', de: 'd\'air', affects: 'allies', effects: [{ heal: 1 }] },
  // Sprit gardien des Nécro : un effet pour les alliés, l'inverse pour les ennemis.
  pierre: { nom: 'Sprit de pierre', de: 'de pierre', affects: 'both', allies: [{ tempArm: 1 }], effects: [{ shredArmor: 1 }] },
  boue: { nom: 'Sprit de boue', de: 'de boue', affects: 'both', allies: [{ mod: { stat: 'MOUV', v: 1 } }], effects: [{ mod: { stat: 'MOUV', v: -1 } }] },
};

function summonSprits(s, h, sprits, rng) {
  emit(s, { type: 'sprits', heroId: h.id, sprits: sprits.map(({ x, y, kind }) => ({ x, y, kind })) });
  s.lastEvent = { ...s.lastEvent, sprits };
  for (const sp of sprits) {
    const kind = SPRIT_KINDS[sp.kind];
    const cells = areaCells(s, h, { shape: 'square', size: 3 }, sp);
    emit(s, { type: 'area', cells, heroId: h.id, name: kind.nom });
    const set = new Set(cells.map((c) => key(c.x, c.y)));
    const hit = onField(s).filter((t) => set.has(key(t.x, t.y)) && (kind.affects === 'both' || (kind.affects === 'enemies' ? t.team !== h.team : t.team === h.team)));
    log(s, `${kind.nom} explose${hit.length ? ` : ${hit.map((t) => t.nom).join(', ')}` : ', sans toucher personne'}.`, 'skill');
    hit.forEach((t) => {
      if (kind.affects === 'both' && t.team === h.team) applyEffects(s, h, t, kind.allies, rng);
      else if (!veilIgnores(s, h, t, rng)) applyEffects(s, h, t, kind.effects, rng);
    });
    breakDunes(s, h, areaCells(s, h, { shape: 'square', size: 3 }, sp, { dunes: true }), kind.affects === 'both' ? 'enemies' : kind.affects, kind.effects);
  }
}

/**
 * Attaque de base dont l'allié `a` dispose contre `t` là où il se tient : 'melee' à son allonge, sinon 'ranged' (tir ou
 * attaque magique) à sa portée, en vue et sans être engagé ; null s'il ne peut pas le frapper.
 */
export function allyStrikeKind(s, a, t) {
  if (!a?.alive || !t?.alive || isPawn(a)) return null;
  if (effStat(a, 'ATT') > 0 && !hasPassive(a, 'sansArme') && bodiesOf(s, a).some((b) => diagDistance(b, t) <= effStat(a, 'CAC'))) return 'melee';
  const dist = attackDist(s, a);
  if (isEngaged(a) || dist <= 0 || effStat(a, rangedStat(a)) <= 0 || diagDistance(a, t) > dist) return null;
  return hasLineOfSight(a, t, sightBlockers(s, { heroes: !castsMagic(a) })) ? 'ranged' : null;
}

/**
 * Second héros d'une compétence en deux temps (ennemi, puis allié). `drainTo` : les alliés qui peuvent recevoir les PV
 * drainés, à n cases du lanceur au plus, lui compris. `allyStrike` (À la curée) : les alliés, lanceur exclu, qui peuvent
 * frapper l'ennemi `targetId` de leur attaque de base.
 */
export function drainAllyTargets(s, h, index, targetId) {
  const def = skillDef(h, index);
  if (def?.allyStrike) {
    const t = getHero(s, targetId);
    return t ? onField(s).filter((a) => a.team === h.team && a.id !== h.id && !a.minion && allyStrikeKind(s, a, t)).map((a) => a.id) : [];
  }
  if (!def?.drainTo) return [];
  return onField(s).filter((t) => t.team === h.team && !isPawn(t) && diagDistance(h, t) <= def.drainTo).map((t) => t.id);
}

/** Cases d'arrivée possibles pour un déplacement imposé (Mauvais présage, Purgatoire…). */
export function moveTargetCells(s, h, index, targetId) {
  const def = skillDef(h, index);
  const t = targetId && getHero(s, targetId);
  if (!def?.moveTarget || !t) return [];
  // Rassemblement (Drill) : l'allié arrive sur une case libre autour du lanceur.
  if (def.moveTarget === 'caster') return freeAround(s, h, t, t.id);
  if (def.moveTarget === 'portal') return portalCells(s, t);
  const n = def.moveTarget === 'MOUV' ? effStat(h, 'MOUV') : def.moveTarget;
  return [...reachableCells(s.map, t, n, blockedCells(s, t.id)).values()].map(({ x, y }) => ({ x, y }));
}

/**
 * Aperçu d'une compétence Kosmo : les cases qu'elle touchera si on vise `at` (ou tout de suite, pour une compétence
 * sur soi). Pour une étoile posée ou déplacée, c'est la zone que le ciel étoilé couvrira ensuite. [] sans aperçu.
 */
export function kosmoPreview(s, h, def, at) {
  const mine = starsOf(s, h.team), star = at && starAt(s, at.x, at.y, h.team);
  const rings = (list, r = 1) => list.flatMap((o) => around(s, o, r));
  switch (def?.kosmo) {
    case 'star': {
      if (!at) return [];
      const own = mine.filter((o) => o.owner === h.id);
      const kept = [...mine.filter((o) => o.owner !== h.id), ...own.slice(Math.max(0, own.length - starLimit(h) + 1))];
      return starZoneCells(s, h.team, [...kept, { x: at.x, y: at.y }]);
    }
    case 'compas': {
      if (!at) return [];
      const moved = mine.filter((o) => diagDistance(o, at) <= 3).sort((a, b) => (diagDistance(a, at) - diagDistance(b, at)) || (a.seq - b.seq))[0];
      return starZoneCells(s, h.team, [...mine.filter((o) => o !== moved), { x: at.x, y: at.y }]);
    }
    case 'wall': return at ? (linkAt(s, h.team, at)?.cells ?? []) : [];
    case 'constellation': case 'fullMoon': return rings(mine);
    case 'ricochet': return rings(mine, 2);
    case 'passage': case 'collapse': return star ? rings([star]) : [];
    case 'attract': case 'repel': case 'blackHole': return star ? rings([star], 2) : [];
    case 'dash': {
      const link = star && starLinks(s, h.team).find((l) => (l.a === star || l.b === star) && diagDistance(l.a === star ? l.b : l.a, h) <= 1);
      return link ? rings(link.cells) : [];
    }
    case 'impact': return at ? around(s, at, 1, { self: false }) : [];
    default: return [];
  }
}

// ---------------------------------------------------------------------------
// Passives déclenchées
// ---------------------------------------------------------------------------

/** Après qu'un héros a fini de bouger (marche, course, bond ou déplacement imposé). */
export function afterMove(s, mover, path, rng) {
  // Sagaie (Dzata) : elle reprend sa lance en arrivant sur la case ou à côté.
  if (mover.spearAt && mover.alive && diagDistance(mover, mover.spearAt) <= 1) {
    mover.spearAt = null;
    s.glyphs = (s.glyphs ?? []).filter((g) => g.id !== `spear-${mover.id}`);
    emit(s, { type: 'text', heroId: mover.id, text: 'Lance reprise' });
    log(s, `${mover.nom} reprend sa lance.`, 'info', { heroId: mover.id });
  }
  if (!mover.alive) return;
  // Kosmo : l'ennemi qui termine son propre déplacement sur une étoile l'éteint (un déplacement subi ne compte pas).
  const snuffed = activeHero(s)?.id === mover.id && (s.stars ?? []).find((o) => o.team !== mover.team && o.x === mover.x && o.y === mover.y);
  if (snuffed) {
    removeStar(s, snuffed);
    emit(s, { type: 'text', heroId: mover.id, text: snuffed.hole ? 'Trou noir refermé' : 'Étoile éteinte' });
    log(s, `${mover.nom} éteint ${snuffed.hole ? 'le trou noir' : 'l\'étoile'} de ${snuffed.nom}.`, 'info', { heroId: mover.id });
    // Singularité (Wezen) : le trou noir se referme sur celui qui l'éteint.
    if (snuffed.hole) damage(s, mover, HOLE_SNUFF_DMG, 0, s.heroes.find((o) => o.id === snuffed.owner && o.alive) ?? null);
    if (!mover.alive) return;
  }
  // Kosmo : un trait ennemi croisé en chemin, ou sur lequel il s'arrête, lui coûte 1 PV (une fois par tour de jeu).
  crossTraits(s, mover, path);
  if (!mover.alive) return;
  // Miel (Mitsuki) : traversé à pied, ou à l'arrivée pour qui vole ou se téléporte.
  stickHoney(s, mover, [...path, mover]);
  // Péage (Sirius) : traversé ou rejoint, il fait payer.
  payToll(s, mover, [...path, mover], rng);
  if (!mover.alive) return;
  // Pièges ennemis traversés (Pas spectral : le héros qui se téléporte ne les déclenche pas).
  const pathKeys = new Set((hasPassive(mover, 'pasSpectral') || mover.windWalk) && !mover.banner ? [] : path.map((c) => key(c.x, c.y)));
  for (const trap of [...s.traps]) {
    if (trap.team === mover.team || !trap.cells.some((c) => pathKeys.has(key(c.x, c.y)))) continue;
    s.traps = s.traps.filter((t) => t !== trap);
    log(s, `${mover.nom} déclenche le piège ${trap.name} !`, 'attack');
    // Le piège se referme : sa zone s'anime, avec l'effet de la compétence de son poseur.
    emit(s, { type: 'area', cells: trap.cells, heroId: trap.owner, name: trap.name, triggeredBy: mover.id });
    emit(s, { type: 'text', heroId: mover.id, text: 'Piège !' });
    const owner = getHero(s, trap.owner) ?? mover;
    applyEffects(s, owner, mover, trap.effects, rng);
    if (!mover.alive) return;
  }
  // Brise glaciale : les ennemis adjacents à l'arrivée prennent -4 MOUV.
  if (hasPassive(mover, 'briseGlaciale')) {
    const near = enemiesOf(s, mover).filter((e) => distance(e, mover) <= 1);
    if (near.length && triggerPassive(mover, 'briseGlaciale')) {
      log(s, `${mover.nom} : Brise glaciale.`);
      emit(s, { type: 'area', cells: [mover, ...near].map((e) => ({ x: e.x, y: e.y })), heroId: mover.id, name: 'Brise glaciale' });
      near.forEach((e) => applyEffects(s, mover, e, [{ mod: { stat: 'MOUV', v: -4 } }], rng));
    }
  }
  // Réactions des ennemis du héros qui vient de bouger.
  for (const e of enemiesOf(s, mover)) {
    if (!mover.alive || !e.alive) break;
    const d = distance(e, mover);
    if (d <= effStat(e, 'CAC') && hasPassive(e, 'riposteRageuse') && triggerPassive(e, 'riposteRageuse')) {
      log(s, `${e.nom} : Riposte rageuse !`, 'attack');
      strike(s, e, mover, { kind: 'melee', dice: 2, consumeNext: false, label: 'riposte contre', skill: passiveIndex(e, 'riposteRageuse'), passive: true }, rng);
    }
    // Garde perse (Palang) : le premier ennemi qui s'arrête dans son allonge est frappé, gratuitement.
    if (mover.alive && e.persianGuard && diagDistance(e, mover) <= effStat(e, 'CAC') && !isPawn(mover)) {
      delete e.persianGuard;
      log(s, `${e.nom} : Garde perse !`, 'attack');
      strike(s, e, mover, { kind: 'melee', consumeNext: false, label: 'garde perse contre', skill: e.competences.findIndex((c) => c.nom === 'Garde perse'), passive: true }, rng);
    }
    // Garde du loup (Elowen) : l'ennemi qui s'arrête à son contact (diagonales comprises) est mordu.
    if (mover.alive && diagDistance(e, mover) <= 1 && hasPassive(e, 'gardeDuLoup') && triggerPassive(e, 'gardeDuLoup')) {
      log(s, `Le loup de ${e.nom} mord ${mover.nom} !`, 'attack');
      strike(s, e, mover, { kind: 'melee', dice: 2, consumeNext: false, label: '(loup) mord', skill: passiveIndex(e, 'gardeDuLoup'), passive: true }, rng);
    }
    if (mover.alive && d <= 2 && hasPassive(e, 'becEtOngle') && triggerPassive(e, 'becEtOngle')) {
      log(s, `Le faucon de ${e.nom} attaque ${mover.nom} !`, 'attack');
      strike(s, e, mover, { kind: 'melee', dice: 2, noDefense: true, consumeNext: false, label: '(faucon) attaque', skill: passiveIndex(e, 'becEtOngle'), passive: true }, rng);
    }
    for (const [id, n, label] of [['regardSournois', 2, 'Regard sournois'], ['fuite', 3, 'Fuite']]) {
      if (mover.alive && d <= 2 && hasPassive(e, id) && triggerPassive(e, id)) {
        const { die, success } = chanceRoll(s, e, {
          passive: id, targetId: mover.id,
          ok: { text: 'Recul !', detail: `${e.nom} s'éloigne de ${n} case(s)` }, ko: { text: 'Raté', detail: 'il fallait 4+' },
        }, rng);
        if (success) {
          breakEngagements(s, e);
          if (autoRetreat(s, e, n)) log(s, `${e.nom} : ${label} (${die}), s'éloigne de ${n} case(s).`);
        } else log(s, `${e.nom} : ${label} raté (${die}).`);
      }
    }
  }
}

/** Fin d'activation : passives et expiration des bonus « pendant l'activation ». */
export function onActivationEnd(s, h) {
  // Ombre portée (Fanous) : sa lanterne projette une nappe derrière un allié proche.
  shadoActivationEnd(s, h);
  if (h.alive && hasPassive(h, 'donMereNature') && h.pv < h.stats.PV) {
    healHero(s, h, 1);
    log(s, `${h.nom} : Don de mère nature (+1 PV).`, 'heal');
  }
  h.mods = h.mods.filter((m) => m.until !== 'activation' && m.until !== 'next');
  h.unDeux = false;
  h.bonusMove = 0;
  h.flying = false;
  h.windWalk = false;
  delete h.siphonBy; // Siphon (Zefyn) : il tient jusqu'à la fin de la prochaine activation de sa cible
}

/**
 * Bombardement (Zefyn), au début de son activation : chaque bombe qu'il a annoncée tombe sur sa zone. Tout héros
 * dedans est touché, alliés et Zefyn compris ; les dunes, totems et caisses de la zone sont détruits.
 */
export function dropBombs(s, h, rng) {
  const mine = (s.bombs ?? []).filter((b) => b.owner === h.id);
  if (!mine.length) return;
  s.bombs = s.bombs.filter((b) => b.owner !== h.id);
  for (const b of mine) {
    emit(s, { type: 'area', cells: b.cells, heroId: h.id, name: b.name });
    const hit = heroesIn(s, h, b.cells, 'all');
    if (b.cells.some((c) => c.x === h.x && c.y === h.y)) hit.push(h);
    log(s, `${b.name} : la bombe de ${h.nom} tombe${hit.length ? ` sur ${hit.map((t) => t.nom).join(', ')}` : ', la zone est vide'}.`, 'skill', { heroId: h.id });
    breakDunes(s, h, b.cells, 'all', b.effects);
    hit.forEach((t) => { if (t.alive && !veilIgnores(s, h, t, rng)) applyEffects(s, h, t, afterGuard(s, h, t, b.effects, rng), rng); });
  }
}

export { isEngaged, CONDITIONS, alliesOf };

// ---------------------------------------------------------------------------
// Kosmo : compétences d'étoile (voir kosmo.js)
// ---------------------------------------------------------------------------

/** Case où arriver près de l'étoile `star` : elle-même si elle est libre, sinon la case libre voisine la plus proche de `near`. */
function starLanding(s, star, near) {
  return around(s, star, 1).filter((c) => isFree(s, c.x, c.y))
    .sort((a, b) => (diagDistance(a, star) - diagDistance(b, star)) || (distance(a, near) - distance(b, near)))[0] ?? null;
}
/** Portail : cases libres sur une étoile de l'équipe de `t` ou à côté, hors de celles où il se tient déjà. */
function portalCells(s, t) {
  const seen = new Set();
  return starsOf(s, t.team).filter((o) => diagDistance(o, t) > 1).flatMap((o) => around(s, o, 1))
    .filter((c) => isFree(s, c.x, c.y) && !seen.has(key(c.x, c.y)) && seen.add(key(c.x, c.y)));
}
/** Conjonction : les deux héros sont-ils chacun à côté d'une étoile différente de l'équipe de `h` ? */
function conjunctionOk(s, h, [a, b]) {
  if (!a || !b || a.id === b.id) return false;
  const stars = starsOf(s, h.team), sa = stars.filter((o) => diagDistance(o, a) <= 1), sb = stars.filter((o) => diagDistance(o, b) <= 1);
  return sa.some((x) => sb.some((y) => x !== y));
}

function castKosmo(s, h, def, { at, target, targets, cell2 }, rng) {
  const name = def.comp.nom;
  const star = at ? starAt(s, at.x, at.y, h.team) : null;
  const foes = (cells) => heroesIn(s, h, cells, 'enemies');
  const hurt = (t, effects) => { if (t.alive && !veilIgnores(s, h, t, rng)) applyEffects(s, h, t, afterGuard(s, h, t, effects, rng), rng); };
  const show = (cells) => emit(s, { type: 'area', cells, heroId: h.id, name });
  const warp = (t, c) => {
    relocate(s, t, c.x, c.y, 'teleport');
    if (t.team === h.team && hasPassive(h, 'passeur')) { t.ferried = s.tdj; addMod(s, t, { stat: 'MOUV', v: 1, until: 'tdj', src: 'Passeur' }); }
    if (t.alive) afterMove(s, t, [c], rng);
  };
  switch (def.kosmo) {
    case 'star': {
      const mine = (s.stars ?? []).filter((o) => o.owner === h.id).sort((a, b) => a.seq - b.seq);
      while (mine.length >= starLimit(h)) removeStar(s, mine.shift());
      s.stars = [...(s.stars ?? []), { id: `star-${h.id}-${s.log.length}`, x: at.x, y: at.y, owner: h.id, team: h.team, nom: h.nom, tdj: s.tdj, seq: s.log.length, ...(def.hole ? { hole: true } : {}) }];
      show([at]);
      break;
    }
    // Wezen. Absorption : l'ennemi perd ses bonus du moment (dés, mouvement, coup préparé) ; s'il en avait, Wezen
    // regagne 1 PV. Les bonus acquis pour la partie (bannière, orbes) et le ciel étoilé ne sont pas des bonus du moment.
    case 'absorb': {
      if (veilIgnores(s, h, target, rng)) break;
      const temp = (m) => m.v > 0 && !m.starAura && m.until !== 'partie' && m.until !== 'game';
      const had = target.mods.some(temp) || !!target.next;
      target.mods = target.mods.filter((m) => !temp(m));
      target.next = null;
      emit(s, { type: 'text', heroId: target.id, text: had ? 'Bonus absorbés' : 'Rien à absorber' });
      log(s, `${h.nom} absorbe les bonus de ${target.nom}${had ? '' : ' : il n\'en avait pas'}.`, 'skill', { heroId: h.id });
      if (had) healHero(s, h, 1, h);
      break;
    }
    // Lentille : jusqu'à la fin du tour de jeu, les Kosmo alliés tirent aussi depuis le trou noir (rangedTargets).
    case 'lens': s.lens = { ...(s.lens ?? {}), [h.team]: s.tdj }; show(holesOf(s, h.team).flatMap((o) => around(s, o, 1))); break;
    // Point de non-retour : jusqu'à la fin du tour suivant, le carré de 3 × 3 du trou noir retient les ennemis.
    case 'noReturn': s.noReturn = { ...(s.noReturn ?? {}), [h.team]: s.tdj + 1 }; show(holesOf(s, h.team).flatMap((o) => around(s, o, 1))); break;
    case 'compas': {
      const moved = starsOf(s, h.team).filter((o) => diagDistance(o, at) <= 3).sort((a, b) => (diagDistance(a, at) - diagDistance(b, at)) || (a.seq - b.seq))[0];
      s.stars = s.stars.map((o) => (o === moved ? { ...o, x: at.x, y: at.y } : o));
      show([at]);
      log(s, `L'étoile de ${moved.nom} se déplace.`, 'skill', { heroId: h.id });
      break;
    }
    case 'wall': {
      const link = linkAt(s, h.team, at);
      s.lightWalls = [...(s.lightWalls ?? []), { id: `wall-${s.log.length}`, team: h.team, cells: link.cells, until: s.tdj }];
      show(link.cells);
      break;
    }
    case 'constellation':
      s.constellation = { ...(s.constellation ?? {}), [h.team]: s.tdj + 1 };
      show(starsOf(s, h.team).flatMap((o) => around(s, o, 1)));
      emit(s, { type: 'text', heroId: h.id, text: 'Constellation !' });
      break;
    case 'ricochet': {
      // Toutes les étoiles de l'équipe, 2 cases autour de chacune ; un ennemi pris par deux étoiles n'est visé qu'une fois.
      const cells = starsOf(s, h.team).flatMap((o) => around(s, o, 2));
      show(cells);
      for (const t of new Set(foes(cells))) if (h.alive) hurt(t, [{ strike: { kind: 'ranged', dice: 3 } }]);
      break;
    }
    case 'starRain': {
      const cells = areaCells(s, h, def.area, at);
      const lit = cells.some((c) => starAt(s, c.x, c.y, h.team));
      show(cells);
      for (const t of foes(cells)) hurt(t, [{ dmg: lit ? 3 : 2 }]);
      break;
    }
    case 'attract': {
      const cells = around(s, star, 2);
      show(cells);
      for (const t of foes(cells).sort((a, b) => distance(a, star) - distance(b, star))) {
        if (unmovable(t, h) || veilIgnores(s, h, t, rng)) continue;
        if (drawToward(s, t, star, 1)) afterMove(s, t, [{ x: t.x, y: t.y }], rng);
      }
      break;
    }
    case 'repel': {
      const cells = around(s, star, 2);
      show(cells);
      for (const t of foes(cells).sort((a, b) => distance(b, star) - distance(a, star))) {
        if (unmovable(t, h) || veilIgnores(s, h, t, rng) || (t.x === star.x && t.y === star.y)) continue;
        const moved = push(s, t, star, 2);
        if (moved < 2) applyEffects(s, h, t, afterGuard(s, h, t, [{ dmg: 1 }], rng), rng);
        if (t.alive && moved) afterMove(s, t, [{ x: t.x, y: t.y }], rng);
      }
      break;
    }
    case 'collapse': {
      const cells = around(s, star, 1);
      show(cells);
      for (const t of foes(cells)) hurt(t, [{ dmg: 3 }, { cond: 'Immobilisation' }]);
      break;
    }
    case 'portal':
      warp(target, cell2);
      if (target.id === h.id) h.leapt = true;
      break;
    case 'conjunction': {
      const [a, b] = targets, pa = { x: a.x, y: a.y }, pb = { x: b.x, y: b.y };
      relocate(s, a, pb.x, pb.y, 'teleport');
      relocate(s, b, pa.x, pa.y, 'teleport');
      for (const t of [a, b]) if (t.team === h.team && hasPassive(h, 'passeur')) { t.ferried = s.tdj; addMod(s, t, { stat: 'MOUV', v: 1, until: 'tdj', src: 'Passeur' }); }
      if ([a, b].some((t) => t.id === h.id)) h.leapt = true;
      emit(s, { type: 'text', heroId: a.id, text: 'Conjonction !' });
      log(s, `${a.nom} et ${b.nom} échangent leurs places.`, 'skill', { heroId: h.id });
      if (a.alive) afterMove(s, a, [pb], rng);
      if (b.alive) afterMove(s, b, [pa], rng);
      break;
    }
    case 'passage': {
      show(around(s, star, 1));
      const crew = onField(s).filter((t) => t.team === h.team && isKosmo(t) && !isPawn(t) && !t.banner && diagDistance(t, star) > 1)
        .sort((a, b) => distance(a, star) - distance(b, star));
      for (const t of crew) {
        const c = starLanding(s, star, t);
        if (!c) break;
        warp(t, c);
        if (t.id === h.id) h.leapt = true;
      }
      break;
    }
    case 'moonlight': {
      const n = 2 + (hasPassive(h, 'maree') && (moonIs(s, 'croissante') || moonIs(s, 'pleine')) ? 1 : 0);
      applyEffects(s, h, target, [{ heal: n }, ...(nearStar(s, target) ? [{ cleanse: 1 }] : [])], rng);
      break;
    }
    case 'fullMoon': {
      s.moonForced = s.tdj;
      const cells = starsOf(s, h.team).flatMap((o) => around(s, o, 1));
      show(cells);
      emit(s, { type: 'text', heroId: h.id, text: 'Pleine lune !' });
      log(s, 'La lune passe en pleine lune pour le reste du tour de jeu.', 'info', { heroId: h.id });
      for (const t of foes(cells)) hurt(t, [{ dmg: 2 }]);
      break;
    }
    case 'dash': {
      const link = starLinks(s, h.team).find((l) => (l.a === star || l.b === star) && diagDistance(l.a === star ? l.b : l.a, h) <= 1);
      const land = starLanding(s, star, h);
      const cells = link.cells.flatMap((c) => around(s, c, 1));
      show(link.cells);
      relocate(s, h, land.x, land.y, 'teleport');
      h.leapt = true; h.wake = true;
      for (const t of foes(cells)) hurt(t, [{ dmg: 1 }]);
      if (h.alive) afterMove(s, h, [land], rng);
      break;
    }
    case 'impact': {
      relocate(s, h, at.x, at.y, 'leap');
      h.leapt = true;
      const cells = around(s, at, 1, { self: false });
      show(cells);
      for (const t of foes(cells)) {
        hurt(t, [{ dmg: 2 }]);
        if (t.alive && !unmovable(t, h) && push(s, t, at, 1)) afterMove(s, t, [{ x: t.x, y: t.y }], rng);
      }
      if (h.alive) afterMove(s, h, [at], rng);
      break;
    }
    case 'blackHole': {
      const cells = around(s, star, 2);
      show(cells);
      for (const t of foes(cells).sort((a, b) => distance(a, star) - distance(b, star))) {
        if (unmovable(t, h) || veilIgnores(s, h, t, rng)) continue;
        if (drawToward(s, t, star, 2)) afterMove(s, t, [{ x: t.x, y: t.y }], rng);
      }
      for (const t of foes(around(s, star, 1))) hurt(t, [{ dmg: 3 }]);
      removeStar(s, star);
      log(s, `L'étoile de ${star.nom} s'effondre.`, 'skill', { heroId: h.id });
      break;
    }
    default: break;
  }
}
