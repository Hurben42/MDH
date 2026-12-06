/**
 * Compétences : ciblage, zones (avec jet de précision), effets, pièges,
 * et passives déclenchées par les déplacements ou la fin d'activation.
 */
import { roll } from './dice.js';
import { key, distance, diagDistance, inBounds, isObstacle, hasLineOfSight, reachableCells, DIRS } from './grid.js';
import {
  fail, log, emit, getHero, activeHero, effStat, blockedCells, onField, enemiesOf, alliesOf, hasPassive,
  triggerPassive, damage, healHero, addCondition, addMod, push, slide, freeAdjacent, relocate, autoRetreat,
  breakEngagements, isEngaged, CONDITIONS, track, bonusXp,
} from './core.js';
import { strike, spellBonus, chanceRoll, veilIgnores } from './combat.js';
import { SKILL_DEFS, skillKey, passiveIndex } from './skillDefs.js';
import { skillRank, unlockHint, RANK_LABEL } from './ranks.js';

/** Définition (éventuellement la variante choisie) de la compétence n°`index` du héros. */
export function skillDef(h, index, variant) {
  const comp = h.competences[index];
  if (!comp) return null;
  const base = SKILL_DEFS[skillKey(h.nom, comp.nom)];
  if (!base) return { manual: true, comp, cost: 0, note: 'Pas encore traduite en effets.' };
  const cost = comp.pe === 'Passif' ? 0 : parseInt(comp.pe, 10) || 0;
  const v = base.variants && variant != null ? base.variants[variant] : null;
  return { ...base, ...(v ?? {}), comp, cost };
}

// Portée d'une compétence : diagonales comprises (comme le tir), sauf au CàC et pour les charges à portée de MOUV.
const rangeDistance = (range) => (range === 'CAC' || range === 'MOUV' ? distance : diagDistance);
const resolveRange = (h, r) => (r === 'DIST' ? effStat(h, 'DIST') : r === 'CAC' ? effStat(h, 'CAC') : r === 'MOUV' ? effStat(h, 'MOUV') : r ?? 0);
const needsLos = (def) => def.los ?? (def.range !== 'CAC');

/** Peut-on lancer cette compétence maintenant ? Renvoie un message d'erreur ou null. */
export function skillBlocker(s, h, index) {
  const def = skillDef(h, index);
  if (!def) return 'Compétence inconnue.';
  if (h.unlocked && !h.unlocked.includes(index)) {
    const rank = skillRank(def.comp);
    return `Verrouillée (rang ${RANK_LABEL[rank - 1]}) : à éveiller avec le ${unlockHint(rank)}.`;
  }
  if (def.manual) return 'Effet non automatisé.';
  if (def.passive && !def.activePassive) return 'Compétence passive : elle agit toute seule.';
  if (h.ran) return 'Après une course, plus de compétence ce tour.';
  if (def.activePassive) {
    if (h.passiveUsed.includes(def.comp.nom)) return 'Déjà utilisée ce tour.';
  } else if (h.skillsUsed.includes(index)) return 'Déjà utilisée pendant cette activation.';
  if (s.pe[h.team] < def.cost) return 'Plus assez de PE.';
  if ((def.target !== 'self') && skillTargets(s, h, index).length === 0) return 'Aucune cible à portée.';
  return null;
}

const visibleTo = (h, t) => t.team === h.team || !t.invisible;

/** Cibles possibles : liste de héros (id) ou de cases selon `def.target`. */
export function skillTargets(s, h, index, variant) {
  const def = skillDef(h, index, variant);
  if (!def || def.target === 'self') return [];
  const r = resolveRange(h, def.range), dist = rangeDistance(def.range);
  const blockers = blockedCells(s);
  const sees = (c) => !needsLos(def) || distance(h, c) === 0 || hasLineOfSight(h, c, blockers);
  if (def.target === 'cell' || def.target === 'freeCell') {
    const cells = [];
    for (let x = 0; x < s.map.width; x++) {
      for (let y = 0; y < s.map.height; y++) {
        const d = dist(h, { x, y });
        if (d === 0 || d > r || isObstacle(s.map, x, y)) continue;
        if (def.target === 'freeCell' && blockers.has(key(x, y))) continue;
        if (sees({ x, y })) cells.push({ x, y });
      }
    }
    return cells;
  }
  return onField(s).filter((t) => {
    if (def.target === 'enemy' && (t.team === h.team || !visibleTo(h, t))) return false;
    if (def.target === 'ally' && (t.team !== h.team || t.id === h.id)) return false;
    if (def.target === 'allyOrSelf' && t.team !== h.team) return false;
    if (dist(h, t) > r) return false;
    if (def.leap === 'toTarget' && !freeAdjacent(s, t, h, h.id).length && distance(h, t) > 1) return false;
    return sees(t);
  }).map((t) => t.id);
}

/** Cases de portée à afficher (bleu / bleu pâle hors de vue). */
export function skillRangeCells(s, h, index, variant) {
  const def = skillDef(h, index, variant);
  if (!def || def.target === 'self') return [];
  const r = resolveRange(h, def.range), dist = rangeDistance(def.range);
  const blockers = blockedCells(s);
  const cells = [];
  for (let x = Math.max(0, h.x - r); x <= Math.min(s.map.width - 1, h.x + r); x++) {
    for (let y = Math.max(0, h.y - r); y <= Math.min(s.map.height - 1, h.y + r); y++) {
      const d = dist(h, { x, y });
      if (d > r || (d === 0 && def.target !== 'allyOrSelf') || isObstacle(s.map, x, y)) continue;
      cells.push({ x, y, los: !needsLos(def) || d === 0 || hasLineOfSight(h, { x, y }, blockers) });
    }
  }
  return cells;
}

/** Cases touchées par une zone centrée sur `c` (ou autour de `origin` pour les rayons). */
export function areaCells(s, h, area, c) {
  const cells = [];
  const add = (x, y) => { if (inBounds(s.map, x, y) && !isObstacle(s.map, x, y)) cells.push({ x, y }); };
  if (area.shape === 'radius') {
    const r = area.r === 'CAC' ? effStat(h, 'CAC') : area.r;
    const o = c ?? h;
    for (let x = o.x - r; x <= o.x + r; x++) {
      for (let y = o.y - r; y <= o.y + r; y++) if (distance(o, { x, y }) <= r) add(x, y);
    }
  } else if (area.shape === 'square') {
    const lo = -Math.floor((area.size - 1) / 2);
    for (let dx = lo; dx < lo + area.size; dx++) for (let dy = lo; dy < lo + area.size; dy++) add(c.x + dx, c.y + dy);
  } else if (area.shape === 'line') {
    const dx = c.x - h.x, dy = c.y - h.y;
    const [sx, sy] = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
    for (let i = 1; i <= area.length; i++) add(h.x + sx * i, h.y + sy * i);
  }
  return cells;
}

/** Héros d'une zone filtrés selon `affects`, lanceur exclu. */
function heroesIn(s, h, cells, affects) {
  const set = new Set(cells.map((c) => key(c.x, c.y)));
  return onField(s).filter((t) => t.id !== h.id && set.has(key(t.x, t.y))
    && (affects === 'all' || (affects === 'enemies' ? t.team !== h.team : t.team === h.team)));
}

/**
 * Jet de précision des règles : 1D6 ≥ 3 réussi ; sinon déviation de 1D3 cases,
 * direction 1D4 (1 face, 2 arrière, 3 gauche, 4 droite) vue depuis le lanceur.
 */
function precision(s, h, c, rng) {
  const d = roll(6, rng);
  if (d >= 3) return { cell: c, die: d };
  const dist = roll(3, rng), dir = roll(4, rng);
  const dx = c.x - h.x, dy = c.y - h.y;
  const fwd = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx) || 1, 0] : [0, Math.sign(dy) || 1];
  const vec = { 1: fwd, 2: [-fwd[0], -fwd[1]], 3: [fwd[1], -fwd[0]], 4: [-fwd[1], fwd[0]] }[dir];
  const cell = {
    x: Math.min(s.map.width - 1, Math.max(0, c.x + vec[0] * dist)),
    y: Math.min(s.map.height - 1, Math.max(0, c.y + vec[1] * dist)),
  };
  const dirLabel = { 1: 'en avant', 2: 'en arrière', 3: 'à gauche', 4: 'à droite' }[dir];
  log(s, `Jet de précision raté (${d}) : la zone dévie de ${dist} case(s) ${dirLabel}.`);
  emit(s, { type: 'text', heroId: h.id, text: `Dévié ${dirLabel}` });
  return { cell, die: d, deviation: { dist, dir } };
}

/** Bonus des sorts offensifs (élite, Afflux de mana, Gribouillage) : voir combat.js. */
export { spellBonus };

/** Applique une liste d'effets d'un lanceur `h` sur `t`. */
function applyEffects(s, h, t, effects, rng) {
  for (const e of effects ?? []) {
    if (!t.alive) return;
    if (e.dmg) {
      const n = e.dmg + spellBonus(s, h, t);
      log(s, `${t.nom} perd ${n} PV${n > e.dmg ? ` (dont +${n - e.dmg} de passive)` : ''}.`, 'attack');
      damage(s, t, n, 0, h);
    }
    if (e.heal && healHero(s, t, e.heal, h) > 0) bonusXp(s, h, 'heal');
    if (e.arm) { const before = t.arm; t.arm = Math.min(t.stats.ARM, t.arm + e.arm); if (t.arm > before) emit(s, { type: 'text', heroId: t.id, text: `+${t.arm - before} 🛡` }); }
    if (e.cond) { addCondition(s, t, e.cond, e.turns); if (t.team !== h.team && t.alive) bonusXp(s, h, 'cond'); }
    if (e.mod) {
      const v = e.mod.v === 'BASE' ? t.stats[e.mod.stat] : e.mod.v;
      const until = e.until ?? (t.team !== h.team ? 'next' : 'tdj');
      addMod(s, t, { ...e.mod, v, until, src: h.nom });
      emit(s, { type: 'text', heroId: t.id, text: `${v > 0 ? '+' : ''}${v} ${e.mod.stat.replace('DMG_ONCE', 'DMG').replace('DMG_EACH', 'DMG/dé').replace('ATTACKER_ATT', 'ATT adverse')}` });
    }
    if (e.pe) { s.pe[t.team] = Math.max(0, s.pe[t.team] + e.pe); emit(s, { type: 'text', heroId: t.id, text: `${e.pe} PE` }); log(s, `L'équipe de ${t.nom} perd ${-e.pe} PE.`, 'condition'); }
    if (e.cleanse) {
      const n = e.cleanse === 'all' ? t.conditions.length : e.cleanse;
      if (n > 0 && t.conditions.length) {
        const removed = t.conditions.slice(0, n).map((c) => c.nom);
        t.conditions = t.conditions.slice(n);
        log(s, `${t.nom} est libéré de : ${removed.join(', ')}.`, 'heal');
        emit(s, { type: 'text', heroId: t.id, text: 'Purifié' });
      }
    }
    if (e.next) {
      const cur = t.nextAttack ?? {};
      t.nextAttack = {
        att: (cur.att ?? 0) + (e.next.att ?? 0), dmgOnce: (cur.dmgOnce ?? 0) + (e.next.dmgOnce ?? 0),
        dmgEach: (cur.dmgEach ?? 0) + (e.next.dmgEach ?? 0), conds: [...(cur.conds ?? []), ...(e.next.conds ?? [])],
        ignoreArmor: cur.ignoreArmor || e.next.ignoreArmor,
      };
      emit(s, { type: 'buff', heroId: t.id, next: true });
    }
    if (e.push) { const n = push(s, t, h, e.push); log(s, `${t.nom} est repoussé de ${n} case(s).`); }
    if (e.pull) {
      const spot = freeAdjacent(s, h, t, t.id)[0];
      if (spot) { relocate(s, t, spot.x, spot.y, 'pull'); log(s, `${t.nom} est attiré au contact de ${h.nom}.`); }
    }
    if (e.pullBy) {
      const n = drawToward(s, t, h, e.pullBy);
      if (n) log(s, `${t.nom} est attiré de ${n} case(s) vers ${h.nom}.`);
    }
    if (e.strike) {
      const extra = (e.strike.extraFromTarget ? effStat(t, 'ATT') : 0) + (e.strike.extraDice ?? 0);
      strike(s, h, t, {
        kind: e.strike.kind ?? 'melee', dice: e.strike.dice, extraDice: extra, noDefense: e.strike.noDefense, consumeNext: !e.strike.dice,
        critMin: e.strike.critMin, critBonus: e.strike.critBonus, ignoreArmor: e.strike.ignoreArmor, healOnKill: e.strike.healOnKill,
        label: `(${h.lastSkill})`, skill: h.competences.findIndex((c) => c.nom === h.lastSkill),
      }, rng);
    }
    if (e.engage && h.alive && t.alive && distance(h, t) <= effStat(h, 'CAC')) {
      if (!h.engagedWith.includes(t.id)) h.engagedWith.push(t.id);
      if (!t.engagedWith.includes(h.id)) t.engagedWith.push(h.id);
    }
    if (e.invisible) { t.invisible = true; emit(s, { type: 'text', heroId: t.id, text: 'Invisible' }); log(s, `${t.nom} devient invisible.`); }
    if (e.bonusMove) { t.bonusMove = e.bonusMove; log(s, `${t.nom} peut se déplacer de ${e.bonusMove} case(s) gratuitement.`); }
    if (e.flee) flee(s, t, rng);
  }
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

function flee(s, h, rng) {
  const dist = roll(3, rng), dir = roll(4, rng);
  const foe = enemiesOf(s, h).sort((a, b) => distance(a, h) - distance(b, h))[0] ?? { x: h.x + 1, y: h.y };
  const dx = h.x - foe.x, dy = h.y - foe.y;
  const away = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx) || 1, 0] : [0, Math.sign(dy) || 1];
  const vec = { 1: away, 2: [-away[0], -away[1]], 3: [away[1], -away[0]], 4: [-away[1], away[0]] }[dir];
  log(s, `${h.nom} prend la fuite : ${dist} case(s), direction ${dir}.`);
  slide(s, h, vec[0], vec[1], dist);
}

/**
 * Lance la compétence n°`index` du héros actif.
 * action : { index, variant?, targetId?, cell?, cell2? }
 */
export function castSkill(s, { index, variant, targetId, cell, cell2, sprits }, rng) {
  const h = activeHero(s);
  if (!h) fail('Aucun héros activé.');
  const def = skillDef(h, index, variant);
  const blocker = skillBlocker(s, h, index);
  if (blocker) fail(blocker);
  if (def.variants && variant == null) fail('Choisissez une option.');
  const name = def.comp.nom;
  h.lastSkill = name;

  // Validation de la cible.
  let target = null, at = null;
  if (def.sprits) {
    const allowed = skillTargets(s, h, index, variant);
    if (!Array.isArray(sprits) || sprits.length !== def.sprits) fail(`Posez ${def.sprits} Sprit(s).`);
    const seen = new Set();
    for (const sp of sprits) {
      if (!SPRIT_KINDS[sp?.kind]) fail('Un Sprit est de feu ou d\'air.');
      if (!allowed.some((c) => c.x === sp.x && c.y === sp.y)) fail('Un Sprit se pose sur une case libre, à portée.');
      if (seen.has(key(sp.x, sp.y))) fail('Deux Sprits ne peuvent pas partager une case.');
      seen.add(key(sp.x, sp.y));
    }
  } else if (def.target === 'cell' || def.target === 'freeCell') {
    if (!cell || !skillTargets(s, h, index, variant).some((c) => c.x === cell.x && c.y === cell.y)) fail('Case hors de portée.');
    at = cell;
  } else if (def.target !== 'self') {
    if (!skillTargets(s, h, index, variant).includes(targetId)) fail('Cible invalide ou hors de portée.');
    target = getHero(s, targetId);
  }
  if (def.moveTarget) {
    const allowed = moveTargetCells(s, h, index, targetId);
    if (!cell2 || !allowed.some((c) => c.x === cell2.x && c.y === cell2.y)) fail('Choisissez une case d\'arrivée valide.');
  }

  // Coût.
  s.pe[h.team] -= def.cost;
  h.peSpent += def.cost;
  track(s, h, 'pe', def.cost);
  track(s, h, 'skills');
  if (def.activePassive) h.passiveUsed.push(name); else h.skillsUsed.push(index);
  log(s, `${h.nom} lance ${name}${def.cost ? ` (${def.cost} PE)` : ''}${target ? ` sur ${target.nom}` : ''}.`, 'skill', { heroId: h.id, targetId: target?.id, action: 'skill', skill: index });
  emit(s, { type: 'skill', heroId: h.id, name, targetId: target?.id });
  s.lastEvent = { type: 'skill', heroId: h.id, name, targetId: target?.id };

  // Sprits : posés un par un, ils explosent ensemble (3×3 chacun).
  if (def.sprits) {
    summonSprits(s, h, sprits, rng);
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Bonds.
  if (def.leap === 'cell') {
    relocate(s, h, at.x, at.y, def.teleport ? 'teleport' : 'leap');
    afterMove(s, h, [at], rng);
  } else if (def.leap === 'toTarget' && distance(h, target) > 1) {
    const spot = freeAdjacent(s, target, h, h.id)[0];
    if (spot) { relocate(s, h, spot.x, spot.y, 'leap'); afterMove(s, h, [spot], rng); }
  }

  // Pièges.
  if (def.trap) {
    const cells = areaCells(s, h, def.area, at);
    s.traps.push({ id: `${h.id}-${s.log.length}`, team: h.team, owner: h.id, name, cells, effects: def.effects });
    log(s, `${h.nom} pose un piège (${name}).`, 'skill');
    applyEffects(s, h, h, def.self, rng);
    return;
  }

  // Zones.
  if (def.area) {
    let center = at;
    let deviation = null;
    if (def.area.precision && at) {
      const p = precision(s, h, at, rng);
      center = p.cell; deviation = p.deviation ?? null;
      s.lastEvent = { ...s.lastEvent, precision: p.die, deviation, cell: center };
    }
    const origin = def.area.at === 'self' ? null : center;
    const cells = areaCells(s, h, def.area, origin ?? (def.area.shape === 'radius' ? null : center));
    emit(s, { type: 'area', cells, heroId: h.id, name });
    const hit = heroesIn(s, h, cells, def.area.affects);
    if (!hit.length) log(s, 'La zone ne touche personne.');
    hit.forEach((t) => { if (!veilIgnores(s, h, t, rng)) applyEffects(s, h, t, def.effects, rng); });
  } else if (target) {
    if (veilIgnores(s, h, target, rng)) { applyEffects(s, h, h, def.self, rng); return; }
    applyEffects(s, h, target, def.effects, rng);
    if (def.moveTarget && target.alive) {
      relocate(s, target, cell2.x, cell2.y, 'forced');
      log(s, `${target.nom} est déplacé.`);
      if (target.team !== h.team) afterMove(s, target, [cell2], rng);
    }
  }
  applyEffects(s, h, h, def.self, rng);
}

/** Les deux Sprits d'Alfred : le feu blesse les ennemis, l'air soigne les alliés (lanceur compris). */
export const SPRIT_KINDS = {
  feu: { nom: 'Sprit de feu', affects: 'enemies', effects: [{ dmg: 1 }] },
  air: { nom: 'Sprit d\'air', affects: 'allies', effects: [{ heal: 1 }] },
};

function summonSprits(s, h, sprits, rng) {
  emit(s, { type: 'sprits', heroId: h.id, sprits: sprits.map(({ x, y, kind }) => ({ x, y, kind })) });
  s.lastEvent = { ...s.lastEvent, sprits };
  for (const sp of sprits) {
    const kind = SPRIT_KINDS[sp.kind];
    const cells = areaCells(s, h, { shape: 'square', size: 3 }, sp);
    emit(s, { type: 'area', cells, heroId: h.id, name: kind.nom });
    const set = new Set(cells.map((c) => key(c.x, c.y)));
    const hit = onField(s).filter((t) => set.has(key(t.x, t.y)) && (kind.affects === 'enemies' ? t.team !== h.team : t.team === h.team));
    log(s, `${kind.nom} explose${hit.length ? ` : ${hit.map((t) => t.nom).join(', ')}` : ', sans toucher personne'}.`, 'skill');
    hit.forEach((t) => { if (!veilIgnores(s, h, t, rng)) applyEffects(s, h, t, kind.effects, rng); });
  }
}

/** Cases d'arrivée possibles pour un déplacement imposé (Mauvais présage, Purgatoire…). */
export function moveTargetCells(s, h, index, targetId) {
  const def = skillDef(h, index);
  const t = targetId && getHero(s, targetId);
  if (!def?.moveTarget || !t) return [];
  const n = def.moveTarget === 'MOUV' ? effStat(h, 'MOUV') : def.moveTarget;
  return [...reachableCells(s.map, t, n, blockedCells(s, t.id)).values()].map(({ x, y }) => ({ x, y }));
}

// ---------------------------------------------------------------------------
// Passives déclenchées
// ---------------------------------------------------------------------------

/** Après qu'un héros a fini de bouger (marche, course, bond ou déplacement imposé). */
export function afterMove(s, mover, path, rng) {
  if (!mover.alive) return;
  // Pièges ennemis traversés (Pas spectral : le héros qui se téléporte ne les déclenche pas).
  const pathKeys = new Set(hasPassive(mover, 'pasSpectral') ? [] : path.map((c) => key(c.x, c.y)));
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
  if (h.alive && hasPassive(h, 'donMereNature') && h.pv < h.stats.PV) {
    healHero(s, h, 1);
    log(s, `${h.nom} : Don de mère nature (+1 PV).`, 'heal');
  }
  h.mods = h.mods.filter((m) => m.until !== 'activation' && m.until !== 'next');
  h.bonusMove = 0;
}

export { isEngaged, CONDITIONS, alliesOf };
