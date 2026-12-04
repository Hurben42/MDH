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
 *  - 1 pouce = 1 case ; distances en Manhattan.
 *  - Une attaque de base (CàC ou distance) par activation, gratuite.
 *  - Les obstacles et les héros bloquent la ligne de vue.
 *  - « +X DMG sur un dé réussi » = une fois par attaque ; « sur chaque dé » = par dé.
 *  - Zones « rayon N » = carré N×N visé, avec jet de précision.
 */

import { roll, rollMany, resolveHeal, attackOdds } from './dice.js';
import { key, distance, reachableCells, pathTo, hasLineOfSight, isObstacle } from './grid.js';
import { DEFAULT_MAP } from './maps.js';
import {
  TEAM_PE, OTHER, XP_CRIT, CONDITIONS, RuleError, fail, log, getHero, activeHero, teamHeroes,
  hasCondition, heroAt, effStat, blockedCells, isEngaged, enemiesOf, grantXp, breakEngagements,
  damage, addCondition, emit,
} from './core.js';
import { strike, attackDice, damageBonus, ignoresArmor } from './combat.js';
import { SKILL_DEFS, skillKey } from './skillDefs.js';
import { castSkill, afterMove, onActivationEnd } from './skills.js';

export {
  TEAM_PE, OTHER, CONDITIONS, RuleError, getHero, activeHero, teamHeroes, hasCondition, heroAt,
  effStat, blockedCells, addCondition, isObstacle,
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
  return {
    id: `${team}:${raw.nom}`,
    nom: raw.nom,
    faction: raw.faction,
    role: raw.role ?? null,
    team,
    isCaptain: s.PE === 5,
    isMage: raw.role === 'Mage',
    heal,
    stats: {
      PV: s.PV, ARM: arm, ATT: s.ATT ?? 0, DEF: s.DEF ?? 0, MOUV: s.MOUV ?? 0,
      CAC: s.CAC || 1, DIST: s.DIST ?? 0, SORT: heal ? heal.dice : Number(s.SORT) || 0, PE: s.PE ?? 0,
    },
    competences,
    passives: competences.map((c) => SKILL_DEFS[skillKey(raw.nom, c.nom)]?.passive).filter(Boolean),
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
    activations: [], // ordre des activations terminées pendant le TDJ en cours
    traps: [], // pièges posés { team, owner, name, cells, effects }
    winner: null,
    lastEvent: null,
    events: [], // évènements de la dernière action (pour l'affichage)
    log: [],
  };
}

// ---------------------------------------------------------------------------
// Sélecteurs
// ---------------------------------------------------------------------------

/** Plus de plafond par héros : seule la réserve de l'équipe compte (et la course bloque). */
export function canSpend(s, h, n) {
  return !h.ran && s.pe[h.team] >= n;
}

const isActive = (s, h) => s.phase === 'BATTLE' && h && h.id === s.activeHeroId;
const canTarget = (h, t) => t.team === h.team || !t.invisible;

/** Résumé de ce que le héros actif peut faire (pour les boutons de l'interface). */
export function heroOptions(s, heroId = s.activeHeroId) {
  const h = getHero(s, heroId);
  if (!isActive(s, h)) return null;
  const free = !h.moved && !isEngaged(h);
  return {
    walk: (free && (h.runRange ?? effStat(h, 'MOUV')) > 0) || (h.moved && h.bonusMove > 0),
    run: free && !h.ran && effStat(h, 'MOUV') > 0 && canSpend(s, h, 1),
    disengage: isEngaged(h) && !h.moved && canSpend(s, h, 1),
    melee: !h.attacked && meleeTargets(s).length > 0,
    ranged: !h.attacked && rangedTargets(s).length > 0,
    heal: !!h.heal && !s.healUsed[h.team] && healTargets(s).length > 0,
    engaged: isEngaged(h),
    peLeft: h.ran ? 0 : s.pe[h.team],
    mouvLeft: h.moved ? h.bonusMove : (h.runRange ?? effStat(h, 'MOUV')),
  };
}

/** Cases où le héros actif peut se déplacer (Map clé -> nœud). */
export function moveOptions(s) {
  const h = activeHero(s);
  if (!isActive(s, h)) return new Map();
  // Déplacement gratuit accordé par une compétence (ex. Tir multiple), même après avoir bougé.
  if (h.moved && h.bonusMove > 0) return reachableCells(s.map, h, h.bonusMove, blockedCells(s, h.id));
  if (h.moved || isEngaged(h)) return new Map();
  const max = h.runRange ?? effStat(h, 'MOUV');
  return reachableCells(s.map, h, max, blockedCells(s, h.id));
}

export function movePath(s, x, y) {
  return pathTo(moveOptions(s), x, y);
}

export function meleeTargets(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || h.attacked) return [];
  return enemiesOf(s, h).filter((e) => canTarget(h, e) && distance(h, e) <= effStat(h, 'CAC'));
}

export function rangedTargets(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || h.attacked) return [];
  const dist = effStat(h, 'DIST');
  if (dist <= 0) return [];
  const blockers = blockedCells(s);
  return enemiesOf(s, h).filter((e) => canTarget(h, e) && distance(h, e) <= dist && hasLineOfSight(h, e, blockers));
}

export function healTargets(s) {
  const h = activeHero(s);
  if (!isActive(s, h) || !h.heal || s.healUsed[h.team]) return [];
  const blockers = blockedCells(s);
  return s.heroes.filter((a) => a.alive && a.placed && a.team === h.team
    && distance(h, a) <= effStat(h, 'DIST') && hasLineOfSight(h, a, blockers));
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
      const d = distance(h, { x, y });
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
  const att = attackDice(h, t);
  const def = effStat(t, 'DEF');
  const bonus = damageBonus(s, h, kind);
  const ignoreArmor = ignoresArmor(h, kind);
  return {
    kind, ignoreArmor, att, def, bonus: bonus.once, bonusEach: bonus.each,
    ...attackOdds({
      att, def, armor: t.arm, ignoreArmor, pv: t.pv, once: bonus.once, each: bonus.each,
      critsAsHits: t.passives.includes('auraProtectrice'), critBonus: h.passives.includes('rageAuVentre') ? 1 : 0,
    }),
  };
}

/** Cases de départ libres pour l'équipe qui place. */
export function placementCells(s, team = s.currentPlayer) {
  if (s.phase !== 'PLACEMENT') return [];
  const blocked = blockedCells(s);
  return s.map.startZones[team].filter((c) => !blocked.has(key(c.x, c.y)));
}

/** Héros que le joueur courant peut activer. */
export function activatable(s) {
  if (s.phase !== 'BATTLE') return [];
  return teamHeroes(s, s.currentPlayer).filter((h) => h.alive && !h.activated);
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
}

function startTdj(s) {
  s.tdj += 1;
  s.phase = 'BATTLE';
  s.pe = { A: TEAM_PE, B: TEAM_PE };
  s.healUsed = { A: false, B: false };
  s.currentPlayer = s.firstPlayer;
  s.activeHeroId = null;
  s.orbHeroes = [];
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
    let A, B, rerolls = 0;
    do {
      A = rollMany(2, 6, rng); B = rollMany(2, 6, rng); rerolls++;
    } while (A[0] + A[1] === B[0] + B[1] && rerolls < 50);
    const winner = A[0] + A[1] > B[0] + B[1] ? 'A' : 'B';
    s.initiative = { A, B, winner, rerolls: rerolls - 1 };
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
    log(s, `${h.nom} court : MOUV ${effStat(h, 'MOUV')} + 1D6 (${die}) = ${h.runRange}.`);
  },

  MOVE(s, { x, y }, rng) {
    const h = requireActive(s);
    const bonus = h.moved && h.bonusMove > 0;
    if (h.moved && !bonus) fail(`${h.nom} s'est déjà déplacé ce tour.`);
    if (!bonus && isEngaged(h)) fail(`${h.nom} est engagé au CàC : désengagez-vous d'abord.`);
    const path = movePath(s, x, y);
    if (!path.length) fail('Case hors de portée.');
    const from = { x: h.x, y: h.y };
    if (bonus) { h.bonusMove = 0; breakEngagements(s, h); }
    Object.assign(h, { x, y, moved: true });
    s.lastEvent = { type: 'move', heroId: h.id, path };
    s.events.push({ type: 'move', heroId: h.id, path: [from, ...path], kind: 'walk' });
    log(s, `${h.nom} ${bonus ? 'se replie' : h.ran ? 'court' : 'marche'} de ${path.length} case(s).`);
    afterMove(s, h, path, rng);
  },

  DISENGAGE(s) {
    const h = requireActive(s);
    if (!isEngaged(h)) fail(`${h.nom} n'est pas engagé.`);
    if (h.moved) fail(`${h.nom} s'est déjà déplacé ce tour.`);
    spend(s, h, 1);
    breakEngagements(s, h);
    log(s, `${h.nom} se désengage (1 PE).`);
  },

  MELEE(s, { targetId }, rng) {
    const h = requireActive(s);
    const t = getHero(s, targetId);
    if (h.attacked) fail(`${h.nom} a déjà attaqué pendant cette activation.`);
    if (!meleeTargets(s).some((e) => e.id === targetId)) fail('Cible hors d\'allonge.');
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
    if (!rangedTargets(s).some((e) => e.id === targetId)) fail('Cible hors de portée ou hors de vue.');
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
    const before = t.pv;
    t.pv = Math.min(t.stats.PV, t.pv + r.amount);
    s.healUsed[h.team] = true;
    grantXp(s, h, r.crits * XP_CRIT);
    s.lastEvent = { type: 'heal', heroId: h.id, targetId: t.id, ...r, healed: t.pv - before };
    if (t.pv > before) emit(s, { type: 'heal', heroId: t.id, amount: t.pv - before });
    log(s, `${h.nom} soigne ${t.nom} : +${t.pv - before} PV.`, 'heal');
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

  END_TDJ(s) {
    if (s.phase !== 'CLEANUP') fail('Le tour n\'est pas terminé.');
    finishTdj(s);
  },
};

/**
 * Applique une action et renvoie le nouvel état. Ne modifie jamais `state`.
 * @throws {RuleError} si l'action est interdite par les règles.
 */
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
  return s;
}
