/**
 * Résolution d'une attaque (de base, gratuite ou issue d'une compétence)
 * avec tous les modificateurs : bonus en cours, prochaine attaque préparée,
 * passives offensives et défensives.
 */
import { roll, rollMany, readAttackDice, readDefenseDice } from './dice.js';
import { diagDistance, inBounds, isObstacle, key } from './grid.js';
import {
  log, emit, effStat, modSum, hasPassive, triggerPassive, grantXp, damage, healHero, addCondition, addMod,
  alliesOf, onField, breakEngagements, autoRetreat, XP_CRIT, bonusXp, castsMagic, rangedStat,
} from './core.js';
import { passiveIndex } from './skillDefs.js';

/**
 * Jet de chance d'une passive (Venin, Regard sournois, Fuite…) : 1D6, réussi sur `need`+.
 * Le jet est joint au dernier évènement (`s.lastEvent.chances`) pour que le panneau de dés l'anime après le jet
 * d'attaque ou le déplacement qui l'a déclenché ; sans évènement en cours, il devient l'évènement (type 'chance').
 * `ok` / `ko` : verdict affiché ({ text, detail }). Renvoie { die, success }.
 */
export function chanceRoll(s, h, { passive, need = 4, targetId = null, ok, ko }, rng) {
  const die = roll(6, rng);
  const success = die >= need;
  const entry = { heroId: h.id, targetId, passive, die, need, success, ok, ko };
  // Repère dans les évènements : ce qui suit (condition, recul…) n'apparaît qu'au verdict du dé.
  emit(s, { type: 'chance', heroId: h.id, index: s.lastEvent?.chances?.length ?? 0 });
  if (s.lastEvent) s.lastEvent = { ...s.lastEvent, chances: [...(s.lastEvent.chances ?? []), entry] };
  else s.lastEvent = { type: 'chance', heroId: h.id, chances: [entry] };
  return { die, success };
}

/** La magie : attaque magique et compétences des mages et des soigneurs. */
export const isMagicCaster = (h) => !!h.isMage || !!h.heal;

/**
 * Voile nécrotique (passif d'armée des Nécro) : quand un effet magique de `h` vise ou touche `t`, ennemi, 1D6 : sur 5+,
 * `t` l'ignore. Renvoie true si l'effet est ignoré. Le jet est montré comme les autres jets de chance.
 */
export function veilIgnores(s, h, t, rng) {
  if (!t?.alive || t.team === h.team || !hasPassive(t, 'voileNecrotique') || !isMagicCaster(h)) return false;
  const { die, success } = chanceRoll(s, t, {
    passive: 'voileNecrotique', need: 5, targetId: h.id,
    ok: { text: 'Voile !', detail: `${t.nom} ignore la magie de ${h.nom}` }, ko: { text: 'Raté', detail: 'il fallait 5+' },
  }, rng);
  if (success) {
    log(s, `Voile nécrotique de ${t.nom} (${die}) : la magie de ${h.nom} est ignorée.`, 'info', { heroId: t.id, targetId: h.id, die });
    emit(s, { type: 'text', heroId: t.id, text: 'Voile !' });
  } else log(s, `Voile nécrotique de ${t.nom} (${die}) : raté.`, 'info', { heroId: t.id, targetId: h.id, die });
  return success;
}

/**
 * Bonus propres aux sorts offensifs de `h` sur `t` (ennemi) : Afflux de mana +2, Gribouillage +1 si un allié est à
 * portée. `elite` : compter aussi le bonus d'élite aux sorts (SORT_ONCE) ; l'attaque magique ne le compte pas, elle
 * le reçoit déjà comme toute attaque (DMG_ONCE).
 */
export function spellBonus(s, h, t, { elite = true } = {}) {
  if (!t || t.team === h.team) return 0;
  let n = elite ? modSum(h, 'SORT_ONCE') : 0;
  if (hasPassive(h, 'affluxMana')) n += 2;
  if (hasPassive(h, 'gribouillage') && alliesOf(s, h).some((a) => diagDistance(a, h) <= effStat(h, 'DIST'))) n += 1;
  return n;
}

/**
 * Bonus de dégâts applicables pour une attaque de `h` (« sur un dé réussi » = une fois,
 * « sur chaque dé réussi » = par dé qui passe). L'attaque magique (mage, `kind` 'ranged') prend les bonus
 * « à distance » et ceux de ses sorts.
 */
export function damageBonus(s, h, kind, t = null) {
  const scope = kind === 'ranged' ? 'ranged' : 'melee';
  let once = modSum(h, 'DMG_ONCE', scope) + (h.nextAttack?.dmgOnce ?? 0);
  if (kind === 'ranged' && castsMagic(h)) once += spellBonus(s, h, t, { elite: false });
  let each = modSum(h, 'DMG_EACH', scope) + (h.nextAttack?.dmgEach ?? 0);
  // Aura naturelle : les alliés à portée d'un héros qui la possède frappent plus fort.
  if (alliesOf(s, h).some((a) => hasPassive(a, 'auraNaturelle') && diagDistance(a, h) <= effStat(a, 'DIST'))) once += 1;
  return { once, each };
}

/**
 * Dés d'attaque de `h` sur `t` : ATT au corps à corps ; à distance (`kind`), TIR, ou SORT pour l'attaque magique
 * d'un mage. Sauf nombre imposé (`dice`).
 */
export function attackDice(h, t, { dice, extraDice = 0, kind = 'melee' } = {}) {
  const base = dice ?? effStat(h, kind === 'ranged' ? rangedStat(h) : 'ATT') + (h.nextAttack?.att ?? 0);
  return Math.max(0, base + extraDice + (t ? modSum(t, 'ATTACKER_ATT') : 0));
}

// Les mages lancent des sorts et ne tirent pas : plus de « tir magique qui ignore l'armure ».
export const ignoresArmor = (h, kind) => (kind === 'melee' && hasPassive(h, 'couvertureEmaillee'))
  || !!h.nextAttack?.ignoreArmor;

/**
 * Frappe `t` avec `h`.
 * opts : kind ('melee' | 'ranged'), dice (remplace l'ATT ou le TIR), extraDice, noDefense,
 *        consumeNext (consomme la « prochaine attaque » préparée), label.
 * Renvoie le détail du jet (aussi stocké dans s.lastEvent pour l'affichage des dés).
 */
export function strike(s, h, t, opts, rng) {
  const {
    kind = 'melee', noDefense = false, consumeNext = true, label, skill = null, passive = false,
    critMin = 6, critBonus = 0, healOnKill = 0,
  } = opts;
  // Passives qui ont modifié ce jet (affichées avec les dés) : { heroId, skill }.
  const modifiers = [];
  const noteMod = (hero, id) => { const i = passiveIndex(hero, id); if (i >= 0) modifiers.push({ heroId: hero.id, skill: i }); };

  // Insaisissable : 1D6, sur 5+ l'attaque est annulée. Le jet est montré à l'écran (dé animé et compétence),
  // réussi (évènement « dodge ») comme raté (`dodge` joint au jet d'attaque qui suit).
  let dodge = null;
  if (hasPassive(t, 'insaisissable') && triggerPassive(t, 'insaisissable')) {
    const d = roll(6, rng);
    dodge = { heroId: t.id, die: d, skill: passiveIndex(t, 'insaisissable'), success: d >= 5 };
    if (dodge.success) {
      log(s, `${t.nom} est insaisissable (${d}) : l'attaque de ${h.nom} est annulée.`, 'attack', { heroId: t.id, targetId: h.id, action: 'dodge', die: d });
      emit(s, { type: 'dodge', heroId: t.id, byId: h.id, kind });
      emit(s, { type: 'text', heroId: t.id, text: 'Esquive !' });
      s.lastEvent = { type: 'dodge', kind, heroId: h.id, targetId: t.id, die: d, skill: dodge.skill };
      if (consumeNext) h.nextAttack = null;
      return null;
    }
    log(s, `${t.nom} tente d'être insaisissable (${d}) : raté.`);
  }

  // Voile nécrotique : l'attaque magique d'un mage peut être ignorée (5+). Le jet raté reste affiché avec l'attaque.
  let veil = null;
  if (kind === 'ranged' && castsMagic(h)) {
    const before = s.lastEvent;
    if (veilIgnores(s, h, t, rng)) {
      if (consumeNext) h.nextAttack = null;
      return null;
    }
    if (s.lastEvent !== before) { veil = s.lastEvent.chances.at(-1); s.lastEvent = before; }
  }

  const n = attackDice(h, t, opts);
  let atkDice = rollMany(n, 6, rng);
  const rerolled = [];

  // Relances de dés ratés : Double lame (bonus REROLL) et Visée ajustée (1 dé, à distance).
  let rerolls = modSum(h, 'REROLL') + (kind === 'ranged' && hasPassive(h, 'viseeAjustee') ? 1 : 0);
  atkDice = atkDice.map((v) => {
    if (v < 4 && rerolls > 0) { rerolls--; const nv = roll(6, rng); rerolled.push(nv); return nv; }
    return v;
  });
  if (rerolled.length && kind === 'ranged' && hasPassive(h, 'viseeAjustee')) noteMod(h, 'viseeAjustee');
  // Défense renforcée : l'attaquant relance un de ses dés réussis.
  if (hasPassive(t, 'defenseRenforcee')) {
    const i = atkDice.findIndex((v) => v === 4 || v === 5);
    const j = i >= 0 ? i : atkDice.findIndex((v) => v === 6);
    if (j >= 0) { atkDice[j] = roll(6, rng); noteMod(t, 'defenseRenforcee'); }
  }

  let { hits, crits } = readAttackDice(atkDice, critMin);
  // Aura protectrice : aucun critique contre ce héros (ils deviennent des touches normales).
  if (crits > 0 && hasPassive(t, 'auraProtectrice')) { hits += crits; crits = 0; noteMod(t, 'auraProtectrice'); }

  const defDice = noDefense ? [] : rollMany(effStat(t, 'DEF'), 6, rng);
  let { blocks, crits: defCrits } = readDefenseDice(defDice);
  // Perse muraille : après un déplacement (charge), un dé de défense est ignoré.
  if (kind === 'melee' && h.moved && hasPassive(h, 'perseMuraille') && blocks > 0) { blocks -= 1; noteMod(h, 'perseMuraille'); }

  const through = Math.max(0, hits - blocks) + crits;
  const bonus = damageBonus(s, h, kind, t);
  const rageAuVentre = (hasPassive(h, 'rageAuVentre') ? crits : 0) + crits * critBonus;
  if (hasPassive(h, 'rageAuVentre') && crits && through > 0) noteMod(h, 'rageAuVentre');
  const dmg = through > 0 ? through + bonus.once + bonus.each * through + rageAuVentre : 0;
  const ignoreArmor = ignoresArmor(h, kind) || !!opts.ignoreArmor;
  const absorbed = ignoreArmor ? 0 : Math.min(t.arm, dmg);
  const pvLoss = dmg - absorbed;

  const result = {
    atkDice, defDice, hits, crits, blocks, defCrits, damage: dmg, absorbed, pvLoss,
    bonus: through > 0 ? bonus.once + bonus.each * through + rageAuVentre : 0, rerolled, ignoreArmor,
  };
  const magic = kind === 'ranged' && castsMagic(h);
  s.lastEvent = {
    type: 'attack', kind, magic, heroId: h.id, targetId: t.id, label, skill, passive, modifiers, dodge, critMin, ...result,
    ...(veil ? { chances: [veil] } : {}),
  };
  // Pour l'animation du plateau : qui frappe qui, et si le coup porte.
  emit(s, { type: 'attack', kind, magic, passive, heroId: h.id, targetId: t.id, hit: dmg > 0 });
  if (crits > 0) emit(s, { type: 'crit', heroId: t.id });
  if (dmg === 0) emit(s, { type: 'text', heroId: t.id, text: 'Paré' });

  const what = label ?? (kind === 'melee' ? 'attaque au CàC' : castsMagic(h) ? 'lance une attaque magique sur' : 'tire sur');
  const detail = dmg === 0 ? 'aucun dégât'
    : `${dmg} dégât(s)${result.bonus ? ` (dont +${result.bonus} de bonus)` : ''}${absorbed ? `, ${absorbed} sur l'armure` : ''}${ignoreArmor ? ' (armure ignorée)' : ''}`;
  log(s, `${h.nom} ${what} ${t.nom} : ${detail}.`, 'attack', {
    heroId: h.id, targetId: t.id, action: magic ? 'magic' : kind, label, skill, passive,
    roll: { kind, atkDice, defDice, hits, crits, blocks, damage: dmg, absorbed, pvLoss, bonus: result.bonus, ignoreArmor, modifiers },
  });

  // Invisibilité rompue en attaquant.
  if (h.invisible) { h.invisible = false; log(s, `${h.nom} redevient visible.`); }

  // Conditions préparées (Flèche mortelle, Déluge, Balafre…) si l'attaque passe.
  const next = consumeNext ? h.nextAttack : null;
  if (consumeNext) h.nextAttack = null;

  grantXp(s, h, crits * XP_CRIT);
  grantXp(s, t, defCrits * XP_CRIT);
  damage(s, t, pvLoss, absorbed, h);
  if (through > 0 && next?.conds?.length) {
    next.conds.forEach((c) => addCondition(s, t, c));
    if (t.alive) bonusXp(s, h, 'cond');
  }

  afterStrike(s, h, t, kind, result);
  // Festin d'âmes : la cible tombe, le lanceur se soigne.
  if (healOnKill && !t.alive && h.alive) {
    const n = healHero(s, h, healOnKill);
    if (n) log(s, `${h.nom} dévore l'âme de ${t.nom} : +${n} PV.`, 'heal');
  }
  // Venin (Malfuri) : après l'attaque, 1D6 ; sur 4+ la cible est empoisonnée.
  if (hasPassive(h, 'venin') && t.alive) {
    const { die: d, success } = chanceRoll(s, h, {
      passive: 'venin', targetId: t.id,
      ok: { text: 'Empoisonné !', detail: `${t.nom} subit le poison` }, ko: { text: 'Raté', detail: 'il fallait 4+' },
    }, rng);
    if (success) {
      log(s, `Venin de ${h.nom} (${d}) : ${t.nom} est empoisonné.`, 'condition', { heroId: h.id, targetId: t.id, die: d });
      addCondition(s, t, 'Poison');
    } else log(s, `Venin de ${h.nom} (${d}) : ${t.nom} y échappe.`, 'info', { heroId: h.id, targetId: t.id, die: d });
  }
  return result;
}

/** Passives déclenchées par un coup porté. */
function afterStrike(s, h, t, kind, r) {
  // Grognement : après sa première attaque au CàC du tour, +1D DEF jusqu'à la fin du tour de jeu.
  if (kind === 'melee' && h.alive && hasPassive(h, 'grognement') && triggerPassive(h, 'grognement')) {
    addMod(s, h, { stat: 'DEF', v: 1, until: 'tdj', src: 'Grognement' });
    emit(s, { type: 'text', heroId: h.id, text: '+1 DEF' });
    log(s, `${h.nom} : Grognement (+1D DEF jusqu'à la fin du tour).`);
  }
  // Fracas : un critique au CàC immobilise les ennemis sur 3×3 autour de la cible.
  if (kind === 'melee' && r.crits > 0 && hasPassive(h, 'fracas')) {
    const cells = [];
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const x = t.x + dx, y = t.y + dy;
        if (inBounds(s.map, x, y) && !isObstacle(s.map, x, y)) cells.push({ x, y });
      }
    }
    const set = new Set(cells.map((c) => key(c.x, c.y)));
    const hit = onField(s).filter((e) => e.team !== h.team && set.has(key(e.x, e.y)));
    emit(s, { type: 'area', cells, heroId: h.id, name: 'Fracas' });
    log(s, `${h.nom} : Fracas !${hit.length ? ` ${hit.map((e) => e.nom).join(', ')} immobilisé(s).` : ''}`, 'condition');
    hit.forEach((e) => addCondition(s, e, 'Immobilisation'));
    if (hit.length) bonusXp(s, h, 'cond');
  }
  // Fardeau maudit : un critique subi au CàC fait perdre une orbe à son équipe (une fois par tour de jeu).
  if (kind === 'melee' && r.crits > 0 && t.team !== h.team && hasPassive(t, 'fardeauMaudit')
    && (s.orbs?.[t.team] ?? 0) > 0 && triggerPassive(t, 'fardeauMaudit')) {
    s.orbs[t.team] -= 1;
    emit(s, { type: 'orbLoss', heroId: t.id, team: t.team, amount: 1 });
    log(s, `${t.nom} : Fardeau maudit, son équipe perd 1 orbe.`, 'condition');
  }
  // Regain victorieux : +1 PV sur un critique.
  if (r.crits > 0 && triggerPassive(h, 'regainVictorieux')) {
    healHero(s, h, 1);
    log(s, `${h.nom} : Regain victorieux (+1 PV).`, 'heal');
  }
  // Œil du dragon : un critique à distance prépare +1 DMG sur la prochaine attaque.
  if (kind === 'ranged' && r.crits > 0 && triggerPassive(h, 'oeilDuDragon')) {
    h.nextAttack = { ...(h.nextAttack ?? {}), dmgOnce: (h.nextAttack?.dmgOnce ?? 0) + 1 };
    log(s, `${h.nom} : Œil du dragon (+1 DMG à la prochaine attaque).`);
  }
  // Piqûre : un ennemi qui blesse par critique un allié à portée subit une condition.
  if (r.crits > 0 && r.damage > 0) {
    for (const guard of onField(s)) {
      if (guard.team !== t.team || guard.team === h.team) continue;
      if (diagDistance(guard, t) <= effStat(guard, 'DIST') && hasPassive(guard, 'piqure') && triggerPassive(guard, 'piqure')) {
        const cond = kind === 'ranged' ? 'Aveuglement' : 'Immobilisation';
        log(s, `${guard.nom} : Piqûre sur ${h.nom}.`);
        addCondition(s, h, cond);
        bonusXp(s, guard, 'cond');
      }
    }
  }
  // Totem ancestral : après une attaque au CàC, sort du combat et recule (≤ 4).
  if (kind === 'melee' && t.alive && triggerPassive(t, 'totemAncestral')) {
    breakEngagements(s, t);
    if (autoRetreat(s, t, 4)) log(s, `${t.nom} : Totem ancestral, recule hors du combat.`);
  }
}
