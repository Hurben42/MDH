/**
 * Résolution d'une attaque (de base, gratuite ou issue d'une compétence)
 * avec tous les modificateurs : bonus en cours, prochaine attaque préparée,
 * passives offensives et défensives.
 */
import { roll, rollMany, readAttackDice, readDefenseDice } from './dice.js';
import { distance } from './grid.js';
import {
  log, emit, effStat, modSum, hasPassive, triggerPassive, grantXp, damage, healHero, addCondition,
  alliesOf, onField, breakEngagements, autoRetreat, XP_CRIT, bonusXp,
} from './core.js';
import { passiveIndex } from './skillDefs.js';

/**
 * Bonus de dégâts applicables pour une attaque de `h` (« sur un dé réussi » = une fois,
 * « sur chaque dé réussi » = par dé qui passe).
 */
export function damageBonus(s, h, kind) {
  const scope = kind === 'ranged' ? 'ranged' : 'melee';
  let once = modSum(h, 'DMG_ONCE', scope) + (h.nextAttack?.dmgOnce ?? 0);
  let each = modSum(h, 'DMG_EACH', scope) + (h.nextAttack?.dmgEach ?? 0);
  if (kind === 'ranged') {
    if (hasPassive(h, 'gribouillage') && alliesOf(s, h).some((a) => distance(a, h) <= effStat(h, 'DIST'))) once += 1;
    if (hasPassive(h, 'affluxMana')) once += 2;
  }
  // Aura naturelle : les alliés à portée d'un héros qui la possède frappent plus fort.
  if (alliesOf(s, h).some((a) => hasPassive(a, 'auraNaturelle') && distance(a, h) <= effStat(a, 'DIST'))) once += 1;
  return { once, each };
}

/** Nombre de dés d'attaque pour une attaque de `h` sur `t`. */
export function attackDice(h, t, { dice, extraDice = 0 } = {}) {
  const base = dice ?? effStat(h, 'ATT') + (h.nextAttack?.att ?? 0);
  return Math.max(0, base + extraDice + (t ? modSum(t, 'ATTACKER_ATT') : 0));
}

export const ignoresArmor = (h, kind) => (kind === 'ranged' && h.isMage)
  || (kind === 'melee' && hasPassive(h, 'couvertureEmaillee'))
  || !!h.nextAttack?.ignoreArmor;

/**
 * Frappe `t` avec `h`.
 * opts : kind ('melee' | 'ranged'), dice (remplace l'ATT), extraDice, noDefense,
 *        consumeNext (consomme la « prochaine attaque » préparée), label.
 * Renvoie le détail du jet (aussi stocké dans s.lastEvent pour l'affichage des dés).
 */
export function strike(s, h, t, opts, rng) {
  const { kind = 'melee', noDefense = false, consumeNext = true, label, skill = null, passive = false } = opts;
  // Passives qui ont modifié ce jet (affichées avec les dés) : { heroId, skill }.
  const modifiers = [];
  const noteMod = (hero, id) => { const i = passiveIndex(hero, id); if (i >= 0) modifiers.push({ heroId: hero.id, skill: i }); };

  // Insaisissable : 1D6, sur 4+ l'attaque est annulée.
  if (hasPassive(t, 'insaisissable') && triggerPassive(t, 'insaisissable')) {
    const d = roll(6, rng);
    if (d >= 4) {
      log(s, `${t.nom} est insaisissable (${d}) : l'attaque de ${h.nom} est annulée.`, 'attack', { heroId: t.id, targetId: h.id, action: 'dodge', die: d });
      emit(s, { type: 'text', heroId: t.id, text: 'Esquive !' });
      s.lastEvent = { type: 'dodge', heroId: h.id, targetId: t.id, die: d };
      if (consumeNext) h.nextAttack = null;
      return null;
    }
    log(s, `${t.nom} tente d'être insaisissable (${d}) : raté.`);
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

  let { hits, crits } = readAttackDice(atkDice);
  // Aura protectrice : aucun critique contre ce héros (ils deviennent des touches normales).
  if (crits > 0 && hasPassive(t, 'auraProtectrice')) { hits += crits; crits = 0; noteMod(t, 'auraProtectrice'); }

  const defDice = noDefense ? [] : rollMany(effStat(t, 'DEF'), 6, rng);
  let { blocks, crits: defCrits } = readDefenseDice(defDice);
  // Perse muraille : après un déplacement (charge), un dé de défense est ignoré.
  if (kind === 'melee' && h.moved && hasPassive(h, 'perseMuraille') && blocks > 0) { blocks -= 1; noteMod(h, 'perseMuraille'); }

  const through = Math.max(0, hits - blocks) + crits;
  const bonus = damageBonus(s, h, kind);
  const rageAuVentre = hasPassive(h, 'rageAuVentre') ? crits : 0;
  if (rageAuVentre && through > 0) noteMod(h, 'rageAuVentre');
  const dmg = through > 0 ? through + bonus.once + bonus.each * through + rageAuVentre : 0;
  const ignoreArmor = ignoresArmor(h, kind);
  const absorbed = ignoreArmor ? 0 : Math.min(t.arm, dmg);
  const pvLoss = dmg - absorbed;

  const result = {
    atkDice, defDice, hits, crits, blocks, defCrits, damage: dmg, absorbed, pvLoss,
    bonus: through > 0 ? bonus.once + bonus.each * through + rageAuVentre : 0, rerolled, ignoreArmor,
  };
  s.lastEvent = { type: 'attack', kind, heroId: h.id, targetId: t.id, label, skill, passive, modifiers, ...result };
  if (crits > 0) emit(s, { type: 'crit', heroId: t.id });
  if (dmg === 0) emit(s, { type: 'text', heroId: t.id, text: 'Paré' });

  const what = label ?? (kind === 'melee' ? 'attaque au CàC' : 'tire sur');
  const detail = dmg === 0 ? 'aucun dégât'
    : `${dmg} dégât(s)${result.bonus ? ` (dont +${result.bonus} de bonus)` : ''}${absorbed ? `, ${absorbed} sur l'armure` : ''}${ignoreArmor ? ' (armure ignorée)' : ''}`;
  log(s, `${h.nom} ${what} ${t.nom} : ${detail}.`, 'attack', {
    heroId: h.id, targetId: t.id, action: kind, label, skill, passive,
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
  return result;
}

/** Passives déclenchées par un coup porté. */
function afterStrike(s, h, t, kind, r) {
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
      if (distance(guard, t) <= effStat(guard, 'DIST') && hasPassive(guard, 'piqure') && triggerPassive(guard, 'piqure')) {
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
