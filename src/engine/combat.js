/**
 * Résolution d'une attaque (de base, gratuite ou issue d'une compétence)
 * avec tous les modificateurs : bonus en cours, prochaine attaque préparée,
 * passives offensives et défensives.
 */
import { roll, rollMany, readAttackDice, readDefenseDice } from './dice.js';
import { diagDistance, inBounds, isObstacle, key } from './grid.js';
import {
  log, emit, getHero, effStat, modSum, hasPassive, triggerPassive, grantXp, damage, healHero, addCondition, addMod, mirrorAbsorbs,
  alliesOf, enemiesOf, onField, breakEngagements, autoRetreat, dispelDouble, doubleOf, XP_CRIT, bonusXp, castsMagic, rangedStat, critFace, chanceRoll, critXp,
} from './core.js';
import { SKILL_DEFS, ROLE_NEED, passiveIndex, skillKey } from './skillDefs.js';

/** Batterie (Ohma) : nombre de dés que garde sa besace. */
export const BATTERY_MAX = 5;
import { starAttack, starDefense, moonOf, horizonMalus } from './kosmo.js';
import { couveeDie, swarmRange } from './hexapoda.js';
import { shadowDice, feintTarget, isShado } from './shado.js';
import { forgeHeat, FORGE_MAX, FORGE_PER_ACTIVATION, LEAVES_RANGE, isDwarf, grudgeBonus } from './factions.js';

export { chanceRoll };

/** Rempart (Akito) : le dé qu'il faut pour prendre le coup à la place de son protégé. */
export const RAMPART_NEED = 3;

/**
 * Bouclier vivant (Krimah) : quand `h` attaque `t`, un allié de `t` qui a ce passif et se tient à 1 case de lui
 * (diagonales comprises) lance 1D6 ; sur 5+ l'attaque est absorbée. Renvoie true si elle l'est.
 * Krimah ne se protège pas lui-même. `kind` : 'melee' | 'ranged' | 'skill' (dégâts d'une compétence).
 */
export function guardAbsorbs(s, h, t, rng, kind = 'skill') {
  if (!t?.alive || t.team === h.team) return false;
  const guard = onField(s).find((g) => g.team === t.team && g.id !== t.id && hasPassive(g, 'bouclierVivant') && diagDistance(g, t) <= 1);
  if (!guard) return false;
  const d = roll(6, rng);
  if (d < 5) { log(s, `${guard.nom} tente d'absorber l'attaque visant ${t.nom} (${d}) : raté.`); return false; }
  log(s, `${guard.nom} absorbe l'attaque de ${h.nom} visant ${t.nom} (${d}).`, 'attack', { heroId: guard.id, targetId: h.id, action: 'dodge', die: d });
  emit(s, { type: 'dodge', heroId: t.id, byId: h.id, kind });
  emit(s, { type: 'text', heroId: guard.id, text: 'Absorbé !' });
  if (kind !== 'skill') s.lastEvent = { type: 'dodge', kind, heroId: h.id, targetId: t.id, die: d, skill: -1, label: 'Bouclier vivant' };
  return true;
}

/** La magie : attaque magique et compétences des mages et des soigneurs. */
export const isMagicCaster = (h) => !!h.isMage || !!h.heal;

/**
 * Voile nécrotique (passif d'armée des Nécro) : quand un effet magique de `h` vise ou touche `t`, ennemi, 1D6 : sur 5+,
 * `t` l'ignore. Renvoie true si l'effet est ignoré. Le jet est montré comme les autres jets de chance.
 */
export function veilIgnores(s, h, t, rng) {
  // Le Voile nécrotique (passif d'armée) ou une Posture guerrière en cours (Krimah, bonus VEIL jusqu'à la fin du tour).
  if (!t?.alive || t.team === h.team || !isMagicCaster(h)) return false;
  const veil = hasPassive(t, 'voileNecrotique') ? 'voileNecrotique' : modSum(t, 'VEIL') > 0 ? 'Posture guerrière' : null;
  if (!veil) return false;
  // Voile nécrotique : sur 6+ ; Posture guerrière : sur 5+.
  const need = veil === 'voileNecrotique' ? 6 : 5;
  const { die, success } = chanceRoll(s, t, {
    passive: veil, need, targetId: h.id,
    ok: { text: 'Voile !', detail: `${t.nom} ignore la magie de ${h.nom}` }, ko: { text: 'Raté', detail: `il fallait ${need}+` },
  }, rng);
  if (success) {
    log(s, `${veil === 'voileNecrotique' ? 'Voile nécrotique' : veil} de ${t.nom} (${die}) : la magie de ${h.nom} est ignorée.`, 'info', { heroId: t.id, targetId: h.id, die });
    emit(s, { type: 'text', heroId: t.id, text: 'Voile !' });
  } else log(s, `${veil === 'voileNecrotique' ? 'Voile nécrotique' : veil} de ${t.nom} (${die}) : raté.`, 'info', { heroId: t.id, targetId: h.id, die });
  return success;
}

/**
 * Bonus propres aux sorts offensifs de `h` sur `t` (ennemi) : Afflux de mana +1, Gribouillage +1 si un allié est à
 * portée. `elite` : compter aussi le bonus d'élite aux sorts (SORT_ONCE) ; l'attaque magique ne le compte pas, elle
 * le reçoit déjà comme toute attaque (DMG_ONCE).
 */
export function spellBonus(s, h, t, { elite = true } = {}) {
  if (!t || t.team === h.team) return 0;
  let n = elite ? modSum(h, 'SORT_ONCE') : 0;
  if (hasPassive(h, 'affluxMana')) n += 1;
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
/** Rage des dieux (Stig) : enragé dès qu'il a perdu 5 PV ou plus. */
export const enraged = (h) => hasPassive(h, 'rageDesDieux') && h.pv <= h.stats.PV - 5;

/** Caisses de Zefyn : rayon de leur zone de bonus, en cases, diagonales comprises (zone de 5 × 5 autour d'elle). */
export const CRATE_RADIUS = 2;
/**
 * Caisses de Zefyn : 1 si `h` se tient à 2 cases ou moins (diagonales comprises) d'une caisse de cette sorte
 * ('melee', 'tir' ou 'degats') posée par son équipe, 0 sinon. Les bonus de deux caisses de même sorte ne s'ajoutent pas.
 */
export const crateBonus = (s, h, type) => (s.map.obstacles.some((o) => o.crate === type && o.team === h.team
  && Math.max(Math.abs(o.x - h.x), Math.abs(o.y - h.y)) <= CRATE_RADIUS) ? 1 : 0);

/** Sortes de caisses de Zefyn dont `h` profite là où il se tient (les bonus de sortes différentes se cumulent). */
export const crateAuras = (s, h) => ['melee', 'tir', 'degats'].filter((type) => crateBonus(s, h, type));

/**
 * Tambour de guerre : `t` vient d'être visé par une attaque de base du camp de `h` (ou par Mauvais œil). `drumBy`,
 * remis à zéro à chaque tour de jeu, n'est posé que si ce camp a un Zamba debout : c'est l'état « Tambour de guerre »
 * affiché sur la cible, pour les deux joueurs.
 */
export function markDrum(s, h, t) {
  t.drummed = { ...(t.drummed ?? {}), [h.team]: s.tdj };
  if (s.heroes.some((a) => a.alive && a.team === h.team && hasPassive(a, 'tambourDeGuerre'))) t.drumBy = true;
}

/**
 * Muraille de stalagmites (Ymir) : tant qu'une de ses stalagmites est debout à son contact (diagonales comprises),
 * un ennemi qui le vise au tir ou à la magie lance la moitié de ses dés, arrondie au supérieur (6 → 3, 7 → 4).
 */
export const behindIce = (s, h, t) => !!t && t.alive && t.team !== h.team
  && s.map.obstacles.some((o) => o.kind === 'stalagmite' && o.owner === t.id && diagDistance(o, t) <= 1);
export const iceDice = (n) => Math.ceil(n / 2);

/** Grande envergure (Kuntur) : le jet à réussir pour qu'il prenne le tir à la place de l'allié couvert. */
export const WING_NEED = 3;
/** Kuntur tient-il encore ses ailes ouvertes ? La posture tombe dès qu'il change de case. */
export const wingsOpen = (g) => !!g?.wings && g.alive && g.placed && g.x === g.wings.x && g.y === g.wings.y;
/**
 * Les quatre zones de Grande envergure autour de Kuntur : 3 cases sur 2 chacune, en moulin, de sorte qu'ensemble elles
 * couvrent tout le carré de 2 cases autour de lui (5 × 5 sans sa case). [dx min, dx max, dy min, dy max].
 */
export const WING_ZONES = [[-2, 0, -2, -1], [1, 2, -2, 0], [0, 2, 1, 2], [-2, -1, 0, 2]];
/** Cases de la zone n°`zone` (0 à 3) autour de la case (x, y), dans le plateau. */
export function wingZoneCells(s, x, y, zone) {
  const [x0, x1, y0, y1] = WING_ZONES[zone] ?? [0, -1, 0, -1], cells = [];
  for (let dx = x0; dx <= x1; dx++) {
    for (let dy = y0; dy <= y1; dy++) {
      if (x + dx >= 0 && y + dy >= 0 && x + dx < s.map.width && y + dy < s.map.height) cells.push({ x: x + dx, y: y + dy });
    }
  }
  return cells;
}
/** Cases couvertes par ses ailes : la zone choisie (`wings.zone`), tant qu'il n'a pas bougé. */
export const wingCells = (s, g) => (wingsOpen(g) ? wingZoneCells(s, g.x, g.y, g.wings.zone) : []);
/** Le Kuntur allié de `t` dont les ailes le couvrent contre `h`, ou undefined. */
export const wingCover = (s, h, t) => s.heroes.find((g) => g.team === t.team && g.team !== h.team && g.id !== t.id && !g.decoy
  && wingCells(s, g).some((c) => c.x === t.x && c.y === t.y));

export function attackDice(h, t, { dice, extraDice = 0, kind = 'melee', plantedDice = 0 } = {}) {
  const base = dice ?? effStat(h, kind === 'ranged' ? rangedStat(h) : 'ATT') + (h.nextAttack?.att ?? 0);
  // Sang bouillant (Frym) : +2D au corps à corps à 7 PV ou moins.
  const boil = kind !== 'ranged' && dice == null && hasPassive(h, 'sangBouillant') && h.pv <= 7 ? 2 : 0;
  // Rage des dieux (Stig) : +2D une fois 5 PV perdus. Un-deux (Ulf) : +2D au corps à corps après une compétence.
  const rage = dice == null && enraged(h) ? 2 : 0;
  const combo = kind !== 'ranged' && dice == null && h.unDeux ? 2 : 0;
  // Force du double (Wyrn) : ATT doublée au corps à corps tant que son double est en jeu.
  const twin = kind !== 'ranged' && dice == null && hasPassive(h, 'forceDuDouble') && h.double ? effStat(h, 'ATT') : 0;
  // Charognard (Maboa) : +1D contre un ennemi à la moitié de ses PV ou moins. Signal (Hotaru) : +1D contre l'ennemi
  // marqué par son équipe. Traqueur (Nahuk) : +1D en attaquant invisible.
  const carrion = t && t.team !== h.team && hasPassive(h, 'charognard') && t.pv * 2 <= t.stats.PV ? 1 : 0;
  // Souffle retenu (Amanda) : `plantedDice` dés de plus si elle ne s'est pas déplacée pendant l'activation.
  const still = plantedDice && !h.moved && !h.leapt ? plantedDice : 0;
  const marked = t && t.markedBy === h.team && t.team !== h.team ? 1 : 0;
  const stalk = h.invisible && hasPassive(h, 'traqueur') ? 1 : 0;
  // Aragoto (Kumado) : +1D à distance s'il n'a pas bougé (ni marche ni Trappe de scène) pendant son activation.
  // Sabre et pistolet (Korso) : +1D à sa première attaque d'un genre (tir, corps à corps) après une attaque de l'autre.
  const other = kind === 'ranged' ? 'melee' : 'ranged';
  const twoArms = dice == null && hasPassive(h, 'sabreEtPistolet') && h.struck?.[other] && !h.struck?.[kind] ? 1 : 0;
  const planted = kind === 'ranged' && dice == null && hasPassive(h, 'aragoto') && !h.moved && !h.leapt ? 1 : 0;
  // Duel (Takouba) : +1D l'un contre l'autre, -1D contre tout autre ennemi, jusqu'à la fin du tour de jeu.
  // Duel (Takouba) : +1D pour elle contre son adversaire ; ni bonus pour lui, ni malus contre les autres.
  const duel = h.duelWith && t && t.team !== h.team && t.id === h.duelWith ? 1 : 0;
  // Proie (Dzata) : +1D contre le premier ennemi qu'elle a blessé.
  const prey = t && h.preyId === t.id ? 1 : 0;
  return Math.max(0, duel + prey + base + boil + twin + rage + combo + carrion + marked + stalk + planted + twoArms + still + extraDice + (t ? modSum(t, 'ATTACKER_ATT') : 0));
}

// Les mages lancent des sorts et ne tirent pas : plus de « tir magique qui ignore l'armure ».
export const ignoresArmor = (h, kind) => (kind === 'melee' && hasPassive(h, 'couvertureEmaillee'))
  || !!h.nextAttack?.ignoreArmor;

/** Siphon (Zefyn) : le Zefyn qui siphonne `h`, s'il est encore en jeu ; sinon null. */
const siphonOf = (s, h) => {
  const z = h?.siphonBy ? getHero(s, h.siphonBy) : null;
  return z?.alive && z.placed ? z : null;
};

/**
 * Frappe `t` avec `h`.
 * opts : kind ('melee' | 'ranged'), dice (remplace l'ATT ou le TIR), extraDice, noDefense,
 *        consumeNext (consomme la « prochaine attaque » préparée), label,
 *        blind (jet d'Aveuglement réussi juste avant, montré avec les dés).
 * Renvoie le détail du jet (aussi stocké dans s.lastEvent pour l'affichage des dés).
 */
export function strike(s, h, t, opts, rng) {
  const {
    kind = 'melee', noDefense = false, consumeNext = true, label, skill = null, passive = false,
    critBonus = 0, healOnKill = 0, healOnCrit = 0, healAllyOnHit = 0,
  } = opts;
  // Faux-semblant (Sayeh) : l'attaque part sur le héros le plus proche de l'attaquant, allié compris.
  if (h.feint && (opts.basic || opts.skill != null)) t = feintTarget(s, h, t);
  // Le double de Wyrn : il pare avec 3 dés de DEF ; s'il est touché (un critique, ou plus de touches que de parades),
  // il disparaît. Sinon il reste, et l'attaque ne fait rien.
  if (t.decoy) {
    const atk = rollMany(Math.max(0, opts.dice ?? effStat(h, kind === 'melee' ? 'ATT' : rangedStat(h))), 6, rng);
    const parry = noDefense ? 0 : rollMany(3, 6, rng).filter((v) => v >= 4).length;
    const crits = atk.filter((v) => v === 6).length, hits = atk.filter((v) => v >= 4).length - crits;
    if (!crits && hits <= parry) {
      log(s, `${h.nom} frappe le double de ${t.nom}, qui pare (${atk.join(', ')}).`, 'attack', { heroId: h.id });
      emit(s, { type: 'text', heroId: t.id, text: 'Paré !' });
      if (consumeNext) h.nextAttack = null;
      return null;
    }
    log(s, `${h.nom} frappe un leurre : ce n'était que le double de ${t.nom}.`, 'attack', { heroId: h.id });
    emit(s, { type: 'text', heroId: h.id, text: 'Un leurre !' });
    dispelDouble(s, t);
    if (consumeNext) h.nextAttack = null;
    return null;
  }
  // Reflet sacrifié : le double de Wyrn prend le coup à sa place.
  if (mirrorAbsorbs(s, h, t)) {
    if (consumeNext) h.nextAttack = null;
    return null;
  }
  // Rempart (Akito) : jusqu'à la fin du tour de jeu, chaque attaque ennemie contre son protégé, où qu'il soit, lance
  // 1D6 : sur 3+, elle frappe Akito à sa place. Le dé est montré avec l'attaque.
  let rempart = null;
  if (t.rempartBy && t.team !== h.team) {
    const wall = onField(s).find((g) => g.id === t.rempartBy && g.team !== h.team);
    if (wall && wall.id !== h.id && wall.id !== t.id) {
      s.lastEvent = null;
      const { die, success } = chanceRoll(s, wall, {
        passive: 'Rempart', need: RAMPART_NEED, targetId: h.id,
        ok: { text: 'Rempart !', detail: `${wall.nom} prend le coup à la place de ${t.nom}` }, ko: { text: 'Raté', detail: `il fallait ${RAMPART_NEED}+` },
      }, rng);
      rempart = s.lastEvent.chances.at(-1);
      if (success) {
        log(s, `${wall.nom} : Rempart (${die}), l'attaque de ${h.nom} contre ${t.nom} est pour lui.`, 'skill', { heroId: wall.id, targetId: h.id, die });
        // Il y gagne 1 XP, et reprend 1 point d'armure s'il n'est pas déjà au maximum (avant d'encaisser le coup).
        grantXp(s, wall, 1);
        if (wall.arm < wall.stats.ARM) { wall.arm += 1; emit(s, { type: 'text', heroId: wall.id, text: '+1 🛡' }); }
        t = wall;
      } else log(s, `${wall.nom} : Rempart (${die}), raté : ${t.nom} reste la cible.`, 'info', { heroId: wall.id, targetId: h.id, die });
    }
  }
  // Grande envergure (Kuntur) : un tir ou une attaque magique contre un allié couvert par ses ailes lance 1D6 ; sur
  // 3+, c'est lui qui la subit, avec la moitié des dés (arrondie au supérieur).
  let wing = null, halved = false;
  if (kind === 'ranged' && t.team !== h.team) {
    const wall = wingCover(s, h, t);
    if (wall) {
      if (!rempart) s.lastEvent = null;
      const { die, success } = chanceRoll(s, wall, {
        passive: 'Grande envergure', need: WING_NEED, targetId: h.id,
        ok: { text: 'Envergure !', detail: `${wall.nom} prend le tir à la place de ${t.nom}, à moitié` }, ko: { text: 'Raté', detail: `il fallait ${WING_NEED}+` },
      }, rng);
      wing = s.lastEvent.chances.at(-1);
      if (success) {
        log(s, `${wall.nom} : Grande envergure (${die}), l'attaque de ${h.nom} contre ${t.nom} est pour lui, avec la moitié des dés.`, 'skill', { heroId: wall.id, targetId: h.id, die });
        grantXp(s, wall, 1);
        t = wall; halved = true;
      } else log(s, `${wall.nom} : Grande envergure (${die}), raté : ${t.nom} reste la cible.`, 'info', { heroId: wall.id, targetId: h.id, die });
    }
  }
  // Œil du chasseur (Elowen) : critique sur 5+ (bonus CRIT).
  // Hache embrasée (Frym) : la prochaine attaque critique sur 5+ (`nextAttack.critMin`).
  // Sang-froid (Amanda) : aucun ennemi à 3 cases ou moins d'elle, son tir critique sur 5+.
  const cold = kind === 'ranged' && hasPassive(h, 'sangFroid') && !enemiesOf(s, h).some((e) => diagDistance(h, e) <= 3) ? 5 : 6;
  // Essaimage (Insecti-cycle des Hexapoda) : l'Essaim critique sur 5+ et fait +1 dégât.
  const swarmHit = kind === 'melee' && swarms(s, h, t);
  const swarmBurst = swarmHit && h.cycle === 'essaimage' ? 1 : 0;
  const critMin = Math.min(opts.critMin ?? 6, critFace(h), cold, (consumeNext && h.nextAttack?.critMin) || 6, swarmBurst ? 5 : 6);
  // Passives qui ont modifié ce jet (affichées avec les dés) : { heroId, skill }.
  const modifiers = [];
  const noteMod = (hero, id) => { const i = passiveIndex(hero, id); if (i >= 0) modifiers.push({ heroId: hero.id, skill: i }); };

  // Insaisissable : 1D6, sur 5+ l'attaque est annulée. Le jet est montré à l'écran (dé animé et compétence),
  // réussi (évènement « dodge ») comme raté (`dodge` joint au jet d'attaque qui suit).
  let dodge = null;
  // Carapace de récif (Vanatü) : même jet, mais contre les tirs seulement, et à chaque tir.
  const dodgeId = hasPassive(t, 'insaisissable') && triggerPassive(t, 'insaisissable') ? 'insaisissable'
    : kind === 'ranged' && hasPassive(t, 'carapaceRecif') ? 'carapaceRecif' : null;
  const dodgeName = dodgeId === 'carapaceRecif' ? 'protégé par sa carapace' : 'insaisissable';
  if (dodgeId) {
    const d = roll(6, rng);
    dodge = { heroId: t.id, die: d, skill: passiveIndex(t, dodgeId), success: d >= 5 };
    if (dodge.success) {
      log(s, `${t.nom} est ${dodgeName} (${d}) : l'attaque de ${h.nom} est annulée.`, 'attack', { heroId: t.id, targetId: h.id, action: 'dodge', die: d });
      emit(s, { type: 'dodge', heroId: t.id, byId: h.id, kind });
      emit(s, { type: 'text', heroId: t.id, text: 'Esquive !' });
      s.lastEvent = { type: 'dodge', kind, heroId: h.id, targetId: t.id, die: d, skill: dodge.skill };
      if (consumeNext) h.nextAttack = null;
      return null;
    }
    log(s, `${t.nom} tente d'être ${dodgeName} (${d}) : raté.`);
  }

  // Bouclier vivant (Krimah) : un allié adjacent à lui (diagonales comprises) est visé. 1D6 : sur 5+, il absorbe.
  if (guardAbsorbs(s, h, t, rng, kind)) {
    if (consumeNext) h.nextAttack = null;
    return null;
  }

  // Voile nécrotique : l'attaque magique d'un mage peut être ignorée (5+). Le jet raté reste affiché avec l'attaque.
  let veil = null;
  if (kind === 'ranged' && castsMagic(h)) {
    const before = s.lastEvent;
    if (veilIgnores(s, h, t, rng)) {
      if (consumeNext) h.nextAttack = null;
      return null;
    }
    if (s.lastEvent !== before && s.lastEvent?.chances?.length) veil = s.lastEvent.chances.at(-1);
    s.lastEvent = before;
  }
  // Jets de chance montrés avec l'attaque, dans l'ordre : Rempart, puis Voile.
  // `before` : jets joués avant l'attaque ; le panneau des dés les montre d'abord, l'attaque ne roule qu'ensuite.
  const pre = [rempart, wing, veil].filter(Boolean).map((c) => ({ ...c, before: true }));

  // Essaim (passif d'armée des Hexapoda) : +1D ATT au corps à corps si un autre Hexapoda est aussi au contact de la cible.
  const swarm = swarmHit ? 1 : 0;
  if (swarm) noteMod(h, 'essaim');
  // Tambour de guerre (passif d'armée des Zamba) : +1D à l'attaque de base contre un ennemi déjà visé ce tour de jeu
  // par une attaque de base de son camp (`drummed`). Les compétences ne comptent pas, sauf Mauvais œil (Drill).
  const drum = opts.basic && t.team !== h.team && hasPassive(h, 'tambourDeGuerre') && t.drummed?.[h.team] === s.tdj ? 1 : 0;
  if (drum) emit(s, { type: 'text', heroId: h.id, text: 'Tambour !' });
  if (opts.basic && t.team !== h.team) markDrum(s, h, t);
  // Caisse d'assaut, caisse de visée (Zefyn) : +1D pour l'allié posté contre la caisse.
  const crateDie = opts.dice == null ? crateBonus(s, h, kind === 'ranged' ? 'tir' : 'melee') : 0;
  // Kosmo : pleine lune (+1D aux tirs et à la magie près d'une étoile) et Constellation (+1D près d'une étoile).
  const starDie = opts.dice == null ? starAttack(s, h, kind) : 0;
  // Naissance (cycle de l'oiseau des Scribs) : +1D à sa première attaque du tour de jeu contre un ennemi.
  const hatch = h.hatch && t.team !== h.team && opts.dice == null ? 1 : 0;
  if (hatch) { delete h.hatch; emit(s, { type: 'text', heroId: h.id, text: 'Naissance', tone: 'gain' }); }
  // Horizon (Wezen) : -1D au tir ou à la magie dont la ligne passe par le carré de 3 × 3 d'un trou noir ennemi.
  const horizon = kind === 'ranged' && opts.dice == null ? horizonMalus(s, h, t) : 0;
  if (horizon) emit(s, { type: 'text', heroId: h.id, text: 'Horizon' });
  // Feuilles mortes (Cycle des saisons des Elfes, automne) : -1D à l'ennemi qui attaque un Elfe à plus de 3 cases.
  const leaves = t.elfSeason === 'automne' && t.team !== h.team && diagDistance(h, t) > LEAVES_RANGE ? 1 : 0;
  if (leaves) emit(s, { type: 'text', heroId: t.id, text: 'Feuilles mortes' });
  // Shado : coup de la nuit, Griffes de nuit ; un ennemi dans une nappe d'ombre lance 1D de moins.
  const night = shadowDice(s, h, t, opts.basic);
  if (night > 0) emit(s, { type: 'text', heroId: h.id, text: 'Coup de la nuit' });
  let n = attackDice(h, t, { ...opts, extraDice: (opts.extraDice ?? 0) + swarm + drum + crateDie + starDie + hatch + night - horizon - leaves });
  // Muraille de stalagmites (Ymir) : les tirs et la magie qui le visent perdent la moitié de leurs dés.
  if (kind === 'ranged' && behindIce(s, h, t)) { n = iceDice(n); emit(s, { type: 'text', heroId: t.id, text: 'Muraille' }); }
  if (halved) { n = iceDice(n); emit(s, { type: 'text', heroId: t.id, text: 'Envergure' }); }
  h.struck = { ...h.struck, [kind]: true }; // Sabre et pistolet (Korso) : genres d'attaque déjà portés ce tour
  let atkDice = rollMany(n, 6, rng);
  const rerolled = [];

  // Relances de dés ratés : bonus REROLL, Double lame et Visée ajustée (1 dé, à distance). `rerolls` garde, pour
  // l'affichage, chaque dé relancé (`i`) et sa première valeur (`from`) ; `rerollBy` : la compétence qui relance.
  // Double lame (Duna) : deux dés ratés relancés à chaque attaque.
  const twin = hasPassive(h, 'doubleLame') ? 2 : 0;
  const skillRerolls = modSum(h, 'REROLL');
  // Gauche-droite (Kifaru) : un dé raté relancé à chaque attaque au corps à corps.
  const oneTwo = kind === 'melee' && hasPassive(h, 'gaucheDroite') ? 1 : 0;
  // Œil de Skuld (Grim) : toute attaque contre l'ennemi dont il a lu l'avenir relance un dé raté.
  const foreseen = t.foreseen === s.tdj && t.team !== h.team ? 1 : 0;
  let rerolls = skillRerolls + twin + foreseen + (kind === 'ranged' && hasPassive(h, 'viseeAjustee') ? 1 : 0) + oneTwo;
  const rerollMax = rerolls;
  const rerollLog = [];
  atkDice = atkDice.map((v, i) => {
    if (v < 4 && rerolls > 0) { rerolls--; const nv = roll(6, rng); rerolled.push(nv); rerollLog.push({ i, from: v }); return nv; }
    return v;
  });
  const rerollBy = skillRerolls > 0
    ? (h.competences ?? []).find((c) => SKILL_DEFS[skillKey(h.nom, c.nom)]?.self?.some((e) => e.mod?.stat === 'REROLL'))?.nom ?? 'Relance'
    : twin ? 'Double lame' : oneTwo ? 'Gauche-droite' : kind === 'ranged' && hasPassive(h, 'viseeAjustee') ? 'Visée ajustée' : 'Œil de Skuld';
  if (rerolled.length && kind === 'ranged' && hasPassive(h, 'viseeAjustee')) noteMod(h, 'viseeAjustee');
  if (rerolled.length && oneTwo) noteMod(h, 'gaucheDroite');
  if (rerolled.length && twin) noteMod(h, 'doubleLame');
  // Défense renforcée : l'attaquant relance un de ses dés réussis.
  if (hasPassive(t, 'defenseRenforcee')) {
    const i = atkDice.findIndex((v) => v === 4 || v === 5);
    const j = i >= 0 ? i : atkDice.findIndex((v) => v === 6);
    if (j >= 0) { atkDice[j] = roll(6, rng); noteMod(t, 'defenseRenforcee'); }
  }

  // Rature (Blac) : l'ennemi qui le vise relance tout son jet d'attaque s'il est bon (la moitié des dés réussis). 1 fois par tour.
  const good = (dice) => dice.length > 0 && dice.filter((v) => v >= 4).length * 2 >= dice.length;
  if (hasPassive(t, 'rature') && t.team !== h.team && good(atkDice) && triggerPassive(t, 'rature')) {
    log(s, `${t.nom} : Rature, ${h.nom} relance son jet d'attaque (${atkDice.join(', ')}).`, 'skill');
    atkDice = rollMany(atkDice.length, 6, rng);
    noteMod(t, 'rature');
    emit(s, { type: 'text', heroId: t.id, text: 'Rature !' });
  }

  // Batterie (Ohma) : un 6 et un 1 obtenus à ses jets d'attaque sont copiés dans sa besace (3 dés au plus).
  if (hasPassive(h, 'batterie') && atkDice.length) {
    h.battery = [...(h.battery ?? [])];
    for (const face of [6, 1]) {
      if (!atkDice.includes(face) || h.battery.length >= BATTERY_MAX) continue;
      h.battery.push(face);
      emit(s, { type: 'text', heroId: h.id, text: `Besace +${face}` });
      log(s, `${h.nom} range un ${face} dans sa besace (${h.battery.join(', ')}).`, 'skill');
    }
  }
  // Décharge (Ohma) : le dé le plus faible de l'attaquant chargé devient un 6. Attend un jet où un dé n'est pas déjà 6.
  if (h.charge6 && atkDice.some((v) => v < 6)) {
    const i = atkDice.indexOf(Math.min(...atkDice));
    log(s, `${h.nom} : Décharge, son ${atkDice[i]} devient un 6.`, 'skill');
    atkDice[i] = 6; delete h.charge6;
    emit(s, { type: 'text', heroId: h.id, text: 'Décharge !' });
  }
  // Court-circuit (Ohma) : le premier critique de l'attaquant court-circuité devient un 1.
  if (h.short1 && atkDice.some((v) => v >= critMin)) {
    const i = atkDice.findIndex((v) => v >= critMin);
    log(s, `${h.nom} : Court-circuit, son ${atkDice[i]} devient un 1.`, 'skill');
    atkDice[i] = 1; delete h.short1;
    emit(s, { type: 'text', heroId: h.id, text: 'Court-circuit !' });
  }
  let { hits, crits } = readAttackDice(atkDice, critMin);
  // Folie furieuse (Marama) : cette attaque ne fait jamais de critique.
  if (opts.noCrit && crits > 0) { hits += crits; crits = 0; }
  // Plumage de l'oracle (Oka) : pas de critique à distance contre lui, et aucun état infligé par cette attaque.
  const plumage = kind === 'ranged' && hasPassive(t, 'plumageOracle');
  if (plumage) {
    if (crits > 0) { hits += crits; crits = 0; }
    noteMod(t, 'plumageOracle');
    t.shotGuard = true;
  }
  // Aura protectrice : aucun critique contre ce héros (ils deviennent des touches normales).
  if (crits > 0 && hasPassive(t, 'auraProtectrice')) { hits += crits; crits = 0; noteMod(t, 'auraProtectrice'); }

  // Siphon (Zefyn) : les critiques d'attaque de l'ennemi siphonné deviennent des touches normales ; leur XP ira à
  // Zefyn (plus bas). Ils ne comptent donc pour rien d'autre : Chant de la terre, Rage au ventre, Cadence de Komoh…
  const siphon = siphonOf(s, h), defSiphon = siphonOf(s, t);
  const siphoned = siphon ? crits : 0;
  if (siphoned) { hits += crits; crits = 0; }
  // Chant de la terre (passif d'armée des Zamba) : les critiques faits et subis du tour de jeu sont comptés (finishTdj).
  // Rancune (passif d'armée des Nains) : l'ennemi qui fait un critique sur un Nain est marqué jusqu'à ce qu'il tombe.
  if (crits > 0 && t.team !== h.team && isDwarf(t) && hasPassive(t, 'rancune') && !h.grudge?.[t.team] && !h.minion) {
    h.grudge = { ...h.grudge, [t.team]: true };
    emit(s, { type: 'text', heroId: h.id, text: 'Rancune' });
    log(s, `${h.nom} a blessé l'honneur de ${t.nom} : les Nains lui gardent Rancune.`, 'condition', { heroId: h.id });
  }
  if (crits > 0 && t.team !== h.team) {
    const count = (team, field) => { s.songCrits = { A: { made: 0, taken: 0 }, B: { made: 0, taken: 0 }, ...(s.songCrits ?? {}) }; s.songCrits[team] = { ...s.songCrits[team], [field]: s.songCrits[team][field] + crits }; };
    if (hasPassive(h, 'chantDeLaTerre')) count(h.team, 'made');
    if (hasPassive(t, 'chantDeLaTerre')) count(t.team, 'taken');
  }
  // Peau de bête (Bogo) : un allié au contact de Bogo défend avec +1D.
  const hide = onField(s).find((a) => a.team === t.team && a.id !== t.id && a.team !== h.team && hasPassive(a, 'peauDeBete') && diagDistance(a, t) <= 1);
  if (hide && !noDefense) noteMod(hide, 'peauDeBete');
  // Couvée (Insecti-cycle des Hexapoda) : +1D DEF au contact d'un autre Hexapoda.
  let defDice = noDefense ? [] : rollMany(Math.max(0, effStat(t, 'DEF') + (hide ? 1 : 0) + starDefense(s, t) + couveeDie(s, t) + (hasPassive(t, 'paupieresCloses') && !t.moved ? 1 : 0)), 6, rng);
  // Rature (Blac) : l'ennemi qu'il attaque relance tout son jet de défense s'il est bon.
  if (hasPassive(h, 'rature') && t.team !== h.team && good(defDice) && triggerPassive(h, 'rature')) {
    log(s, `${h.nom} : Rature, ${t.nom} relance son jet de défense (${defDice.join(', ')}).`, 'skill');
    defDice = rollMany(defDice.length, 6, rng);
    noteMod(h, 'rature');
    emit(s, { type: 'text', heroId: h.id, text: 'Rature !' });
  }
  // Métal chaud (la Forge des Nains, 2 de chaleur et plus) : un Nain relance 1 dé de défense raté, une fois par tour.
  if (t.team !== h.team && isDwarf(t) && hasPassive(t, 'forge') && forgeHeat(s, t.team) >= 2 && t.hotMetal !== s.tdj && defDice.some((v) => v < 4)) {
    t.hotMetal = s.tdj;
    const i = defDice.indexOf(Math.min(...defDice)), from = defDice[i];
    defDice = defDice.map((v, j) => (j === i ? roll(6, rng) : v));
    emit(s, { type: 'text', heroId: t.id, text: 'Métal chaud' });
    log(s, `${t.nom} : Métal chaud, il relance un dé de défense (${from} → ${defDice[i]}).`, 'skill', { heroId: t.id });
  }
  // La nuit, tous les chats sont gris (passif d'armée des Shado) : à chaque attaque subie, il relance 1 dé de défense raté.
  if (t.team !== h.team && isShado(t) && hasPassive(t, 'chatsGris') && defDice.some((v) => v < 4)) {
    const i = defDice.indexOf(Math.min(...defDice)), from = defDice[i];
    defDice = defDice.map((v, j) => (j === i ? roll(6, rng) : v));
    emit(s, { type: 'text', heroId: t.id, text: 'Chat gris' });
    log(s, `${t.nom} : la nuit, tous les chats sont gris, il relance un dé de défense (${from} → ${defDice[i]}).`, 'skill', { heroId: t.id });
  }
  let { blocks, crits: defCrits } = readDefenseDice(defDice);
  // Perse muraille : après un déplacement (charge), un dé de défense est ignoré.
  if (kind === 'melee' && h.moved && hasPassive(h, 'perseMuraille') && blocks > 0) { blocks = Math.max(0, blocks - 2); noteMod(h, 'perseMuraille'); }

  const through = Math.max(0, hits - blocks) + crits;
  const bonus = damageBonus(s, h, kind, t);
  // +DMG par critique : Rage au ventre, la compétence lancée (`critBonus`) et le bonus préparé (Hachoir).
  // Totem de foudre (Kaliana) : +1 DEG par critique (CRIT_DMG).
  // Rancune : +1 DMG par critique d'un Nain contre l'ennemi marqué.
  const rageAuVentre = (hasPassive(h, 'rageAuVentre') ? crits : 0) + grudgeBonus(h, t) * crits + crits * (critBonus + modSum(h, 'CRIT_DMG', kind === 'ranged' ? 'ranged' : 'melee') + (consumeNext ? h.nextAttack?.critBonus ?? 0 : 0));
  if (hasPassive(h, 'rageAuVentre') && crits && through > 0) noteMod(h, 'rageAuVentre');
  // Rage des dieux (Stig) : +2 DEG sur un critique, une fois par tour de jeu.
  const godRage = crits > 0 && through > 0 && enraged(h) && triggerPassive(h, 'rageDesDieux') ? 2 : 0;
  if (godRage) noteMod(h, 'rageDesDieux');
  // Un-deux (Ulf) : le bonus part avec cette attaque au corps à corps.
  if (kind === 'melee' && consumeNext && h.unDeux) { h.unDeux = false; noteMod(h, 'unDeux'); }
  // Bonus de dégâts de la compétence (Lance des tempêtes, Lame à ressort), et Traqueur (+1 DMG en attaquant invisible).
  // Chant de la terre : au tour qui suit 4 critiques faits, sa première touche qui passe fait +1 dégât ; après 4
  // critiques subis, elle ne fait aucun dégât. L'effet part avec cette touche.
  const song = through > 0 && t.team !== h.team ? h.warSong ?? null : null;
  if (song) {
    h.warSong = null;
    emit(s, { type: 'text', heroId: h.id, text: song === 'bonus' ? 'Chant de la terre !' : 'Chant brisé' });
    log(s, song === 'bonus' ? `${h.nom} : Chant de la terre (+1 dégât).` : `${h.nom} : Chant brisé, sa touche ne fait aucun dégât.`, 'skill', { heroId: h.id });
  }
  // Caisse de munitions (Zefyn) : +1 dégât quand l'attaque passe, pour l'allié posté contre la caisse.
  const ammo = t.team !== h.team ? crateBonus(s, h, 'degats') : 0;
  // Marée (Mira) : lune décroissante ou nouvelle, son attaque de magie fait +1 dégât quand elle blesse.
  const tide = opts.basic && kind === 'ranged' && t.team !== h.team && hasPassive(h, 'maree') && ['decroissante', 'nouvelle'].includes(moonOf(s)?.id) ? 1 : 0;
  if (tide && through > 0) noteMod(h, 'maree');
  // La Forge des Nains : l'attaque réussie au corps à corps chauffe la forge (+1, au plus +2 par activation) ; à 3 de
  // chaleur et plus (Métal rougi), elle fait +1 dégât, une fois par tour de jeu et par Nain.
  const forging = kind === 'melee' && through > 0 && t.team !== h.team && isDwarf(h) && hasPassive(h, 'forge');
  const redMetal = forging && forgeHeat(s, h.team) >= 3 && h.redMetal !== s.tdj ? 1 : 0;
  if (redMetal) { h.redMetal = s.tdj; emit(s, { type: 'text', heroId: h.id, text: 'Métal rougi' }); }
  if (forging) {
    s.forgeStruck = { ...s.forgeStruck, [h.team]: true };
    if ((h.forgeGain ?? 0) < FORGE_PER_ACTIVATION && forgeHeat(s, h.team) < FORGE_MAX) {
      h.forgeGain = (h.forgeGain ?? 0) + 1;
      s.forge = { A: 0, B: 0, ...s.forge, [h.team]: forgeHeat(s, h.team) + 1 };
      log(s, `La forge chauffe (chaleur ${s.forge[h.team]}).`, 'info');
    }
  }
  const skillDmg = (opts.dmgOnce ?? 0) + (h.invisible && hasPassive(h, 'traqueur') ? 1 : 0) + (song === 'bonus' ? 1 : 0) + ammo + tide + swarmBurst + redMetal;
  if (h.invisible && hasPassive(h, 'traqueur')) noteMod(h, 'traqueur');
  if (t.team !== h.team && hasPassive(h, 'charognard') && t.pv * 2 <= t.stats.PV) noteMod(h, 'charognard');
  let dmg = through > 0 && song !== 'malus' ? through + bonus.once + bonus.each * through + rageAuVentre + godRage + skillDmg : 0;
  const ignoreArmor = ignoresArmor(h, kind) || !!opts.ignoreArmor;
  // Passifs de rôle (1D6, 4+), montrés avec les dés de l'attaque : Encaisseur (tank) ignore le premier point de dégât,
  // Brise-garde (guerrier, au corps à corps) ignore 1 point d'armure de sa cible.
  const roleChances = [];
  const roleRoll = (hero, passive, ok, targetId) => {
    const die = roll(6, rng), success = die >= ROLE_NEED;
    roleChances.push({ heroId: hero.id, targetId, passive, die, need: ROLE_NEED, success, ok, ko: { text: 'Raté', detail: `il fallait ${ROLE_NEED}+` } });
    return success;
  };
  const foe = t.team !== h.team;
  // Coque (Algol) : la première blessure de chaque tour de jeu est réduite de 1.
  if (dmg > 0 && foe && hasPassive(t, 'coque') && t.coqueTdj !== s.tdj) {
    t.coqueTdj = s.tdj; dmg -= 1;
    emit(s, { type: 'text', heroId: t.id, text: 'Coque !' });
  }
  if (dmg > 0 && foe && hasPassive(t, 'roleTank')
    && roleRoll(t, 'roleTank', { text: 'Encaissé !', detail: `${t.nom} ignore 1 dégât` }, h.id)) dmg -= 1;
  const breach = dmg > 0 && foe && kind === 'melee' && !ignoreArmor && t.arm > 0 && hasPassive(h, 'roleGuerrier')
    && roleRoll(h, 'roleGuerrier', { text: 'Brèche !', detail: `1 point d'armure de ${t.nom} ignoré` }, t.id) ? 1 : 0;
  const absorbed = ignoreArmor ? 0 : Math.min(t.arm - breach, dmg);
  let pvLoss = dmg - absorbed;
  // Dormance (Cycle des saisons des Elfes, hiver) : une attaque ne le fait pas passer sous 1 PV, une fois par tour.
  if (foe && t.elfSeason === 'hiver' && pvLoss >= t.pv && !t.minion && t.dormant !== s.tdj) {
    t.dormant = s.tdj;
    pvLoss = Math.max(0, t.pv - 1);
    emit(s, { type: 'text', heroId: t.id, text: 'Dormance' });
    log(s, `${t.nom} : Dormance, il reste à 1 PV.`, 'skill', { heroId: t.id });
  }

  // Capacocha (Killari) : jusqu'à la fin du tour de jeu, une attaque ne fait pas passer l'allié protégé sous 1 PV.
  if (foe && t.capacocha === s.tdj && pvLoss >= t.pv) {
    pvLoss = Math.max(0, t.pv - 1);
    emit(s, { type: 'text', heroId: t.id, text: 'Capacocha' });
    log(s, `${t.nom} : Capacocha, il reste à 1 PV.`, 'skill', { heroId: t.id });
  }

  const result = {
    atkDice, defDice, hits, crits, blocks, defCrits, damage: dmg, absorbed, pvLoss,
    bonus: through > 0 ? bonus.once + bonus.each * through + rageAuVentre + godRage + skillDmg : 0, rerolled, ignoreArmor,
    ...(rerollLog.length ? { rerolls: rerollLog, rerollBy, rerollMax } : {}),
  };
  // Déjà-vu (Grim) : la dernière attaque qui l'a blessé pendant ce tour de jeu.
  if (dmg > 0) t.lastBlow = { tdj: s.tdj, dmg };
  const magic = kind === 'ranged' && castsMagic(h);
  s.lastEvent = {
    type: 'attack', kind, magic, heroId: h.id, targetId: t.id, label, skill, passive, modifiers, dodge, critMin, ...result,
    ...(opts.blind ? { blind: opts.blind } : {}),
    ...(pre.length || roleChances.length ? { chances: [...pre, ...roleChances] } : {}),
  };
  // Repères des jets de rôle : la suite (dégâts) attend leur verdict.
  roleChances.forEach((c, i) => emit(s, { type: 'chance', heroId: c.heroId, index: pre.length + i }));
  // Pour l'animation du plateau : qui frappe qui, et si le coup porte.
  emit(s, { type: 'attack', kind, magic, passive, heroId: h.id, targetId: t.id, hit: dmg > 0 });
  if (crits > 0) emit(s, { type: 'crit', heroId: t.id });
  // Engelure (passif d'armée des Dévians) : l'ennemi qui lui inflige un critique perd 1 MOUV par critique, jusqu'à
  // la fin du tour de jeu ; les pertes se cumulent.
  if (crits > 0 && t.team !== h.team && h.alive && hasPassive(t, 'engelure')) {
    addMod(s, h, { stat: 'MOUV', v: -crits, until: 'tdj', src: 'Engelure' });
    emit(s, { type: 'text', heroId: h.id, text: `Engelure −${crits} MOUV` });
  }
  // Cadence (Komoh) : une attaque ennemie qui lui inflige un critique casse son rythme d'un cran.
  if (crits > 0 && t.team !== h.team && hasPassive(t, 'cadence') && (t.cadence ?? 0) > 0) {
    t.cadence -= 1;
    emit(s, { type: 'text', heroId: t.id, text: 'Cadence −1' });
    log(s, `${t.nom} : critique subi, sa cadence retombe à ${t.cadence}.`, 'skill', { heroId: t.id });
  }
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

  // Lancer de tronc (Vivécorce) : son premier critique à distance du tour de jeu rapporte 1 XP de plus.
  const trunk = kind === 'ranged' && crits > 0 && hasPassive(h, 'lancerDeTronc') && triggerPassive(h, 'lancerDeTronc') ? 1 : 0;
  if (trunk) noteMod(h, 'lancerDeTronc');
  grantXp(s, h, critXp(s, h, crits) + trunk);
  // Siphon (Zefyn) : l'XP des critiques siphonnés, d'attaque comme de défense, va à Zefyn.
  if (siphoned) {
    emit(s, { type: 'text', heroId: siphon.id, text: 'Siphon !' });
    log(s, `${siphon.nom} : Siphon, ${siphoned} critique(s) de ${h.nom} détourné(s).`, 'skill', { heroId: siphon.id, targetId: h.id });
    grantXp(s, siphon, critXp(s, siphon, siphoned));
  }
  if (defSiphon && defCrits > 0) {
    emit(s, { type: 'text', heroId: defSiphon.id, text: 'Siphon !' });
    log(s, `${defSiphon.nom} : Siphon, ${defCrits} critique(s) de défense de ${t.nom} détourné(s).`, 'skill', { heroId: defSiphon.id, targetId: t.id });
  }
  grantXp(s, defSiphon ?? t, critXp(s, defSiphon ?? t, defCrits));
  damage(s, t, pvLoss, absorbed, h);
  // Proie (Dzata) : le premier ennemi qu'elle blesse devient sa proie pour toute la partie.
  if (pvLoss > 0 && t.team !== h.team && hasPassive(h, 'proie') && !h.preyId) {
    h.preyId = t.id;
    emit(s, { type: 'text', heroId: t.id, text: 'Proie !' });
    log(s, `${h.nom} : ${t.nom} devient sa proie (+1D contre lui).`, 'skill', { heroId: h.id, targetId: t.id });
  }
  // Dédoublement (Wyrn) : un ennemi frappe le vrai Wyrn, l'illusion se brise et le double disparaît.
  if (pvLoss + absorbed > 0 && t.team !== h.team && t.double) {
    const d = doubleOf(s, t);
    if (d) dispelDouble(s, d, 'se brise : le vrai Wyrn est touché');
  }
  if (through > 0 && next?.conds?.length) {
    next.conds.forEach((c) => addCondition(s, t, c, undefined, rng));
    if (t.alive) bonusXp(s, h, 'cond');
  }

  // Lames de belladone (Elyth) : au moins un critique au corps à corps, la cible est empoisonnée.
  if (kind === 'melee' && crits > 0 && t.alive && t.team !== h.team && hasPassive(h, 'lamesDeBelladone')) {
    log(s, `${h.nom} : Lames de belladone, ${t.nom} est empoisonné.`, 'condition', { heroId: h.id, targetId: t.id });
    addCondition(s, t, 'Poison', undefined, rng);
    if (t.alive) bonusXp(s, h, 'cond');
  }
  // Malédiction (Malkhor) : chaque critique qu'un Drakko inflige à la cible maudite lui ajoute une charge de chaque
  // état maudit (addCondition empile, jusqu'au plafond).
  if (crits > 0 && t.alive && t.team !== h.team && t.curse?.tdj === s.tdj && h.faction === 'drakko') {
    for (let i = 0; i < crits; i++) for (const c of t.curse.conds) if (t.alive) addCondition(s, t, c, undefined, rng);
  }
  // Jet corrosif (Kumado) : au moins un critique, la cible subit les états de `critConds`.
  if (opts.critConds && crits > 0 && t.alive && t.team !== h.team) {
    for (const c of opts.critConds) if (t.alive) addCondition(s, t, c, undefined, rng);
    log(s, `${h.nom} : coup critique, ${t.nom} subit ${opts.critConds.join(' et ').toLowerCase()}.`, 'condition', { heroId: h.id, targetId: t.id });
    if (t.alive) bonusXp(s, h, 'cond');
  }
  // Morsure putride (Ernest) : un dé à 5+ et l'attaque blesse, la cible est empoisonnée.
  if (pvLoss > 0 && t.alive && t.team !== h.team && hasPassive(h, 'morsurePutride') && atkDice.some((v) => v >= 5)) {
    log(s, `${h.nom} : Morsure putride, ${t.nom} est empoisonné.`, 'condition', { heroId: h.id, targetId: t.id });
    addCondition(s, t, 'Poison', undefined, rng);
    if (t.alive) bonusXp(s, h, 'cond');
  }
  // Vol à la tire (Fenka) : en blessant au corps à corps, elle vole 1 PE à l'équipe adverse, 1 fois par tour de jeu.
  if (kind === 'melee' && pvLoss > 0 && t.team !== h.team && (s.pe[t.team] ?? 0) > 0 && hasPassive(h, 'volALaTire') && triggerPassive(h, 'volALaTire')) {
    s.pe[t.team] -= 1; s.pe[h.team] += 1;
    emit(s, { type: 'pe', heroId: t.id, amount: -1 });
    emit(s, { type: 'pe', heroId: h.id, amount: 1 });
    log(s, `${h.nom} : Vol à la tire, elle prend 1 PE à l'équipe de ${t.nom}.`, 'skill');
  }

  // Tapis dans l'ombre (Fenka) : un critique sur un ennemi prépare +1D DEF pour le tour de jeu suivant (startTdj).
  if (crits > 0 && t.team !== h.team && hasPassive(h, 'tapisDansLOmbre') && h.tapisTdj !== s.tdj) {
    h.tapisTdj = s.tdj;
    log(s, `${h.nom} : Tapis dans l'ombre, elle se tiendra à couvert au prochain tour (+1D DEF).`, 'skill');
  }

  afterStrike(s, h, t, kind, result, rng);
  // Estocade (Takouba) : au moins un critique, elle rejoue un déplacement.
  if (opts.moveOnCrit && result.crits > 0 && h.alive) {
    h.bonusMove = Math.max(h.bonusMove ?? 0, effStat(h, 'MOUV'));
    h.moved = true;
    log(s, `${h.nom} : coup critique, elle peut se déplacer de nouveau.`, 'skill', { heroId: h.id });
  }
  // Patte de velours (Snaer) : au moins un critique au corps à corps pendant son activation ; sur 4+ il disparaît,
  // puis il se retire d'un déplacement gratuit, même engagé. Une fois par tour de jeu.
  if (kind === 'melee' && result.crits > 0 && h.alive && s.activeHeroId === h.id && hasPassive(h, 'patteDeVelours') && !h.passiveUsed.includes('patteDeVelours')) {
    h.passiveUsed.push('patteDeVelours');
    if (!h.banner && !h.exposed && chanceRoll(s, h, { passive: 'Patte de velours', need: 4, ok: 'Invisible', ko: 'Toujours visible' }, rng).success) {
      h.invisible = true;
      emit(s, { type: 'text', heroId: h.id, text: 'Invisible' });
      log(s, `${h.nom} : Patte de velours, il disparaît dans la neige.`, 'skill', { heroId: h.id });
    }
    h.bonusMove = Math.max(h.bonusMove ?? 0, effStat(h, 'MOUV'));
    h.moved = true;
    log(s, `${h.nom} : coup critique, il se retire d'un déplacement gratuit.`, 'skill', { heroId: h.id });
  }
  // Festin d'âmes : la cible tombe, le lanceur se soigne.
  if (healOnKill && !t.alive && h.alive) {
    const n = healHero(s, h, healOnKill);
    if (n) log(s, `${h.nom} dévore l'âme de ${t.nom} : +${n} PV.`, 'heal');
  }
  // Marteau consacré (Bromm) : l'attaque blesse, l'allié le plus mal en point à 2 cases ou moins se soigne (à défaut,
  // le lanceur lui-même s'il est blessé).
  if (healAllyOnHit && pvLoss > 0 && h.alive) {
    const hurt = (a) => a.pv < a.stats.PV;
    const near = alliesOf(s, h).filter((a) => hurt(a) && diagDistance(a, h) <= 2)
      .sort((a, b) => a.pv / a.stats.PV - b.pv / b.stats.PV);
    const who = near[0] ?? (hurt(h) ? h : null);
    const n = who ? healHero(s, who, healAllyOnHit, h) : 0;
    if (n) log(s, `${h.nom} : la lumière du coup soigne ${who.nom} (+${n} PV).`, 'heal', { heroId: who.id });
  }
  // Festin d'âmes (Herni) : au moins un critique sur la cible, et il se soigne d'un montant fixe.
  // Veillée funèbre (Amanda) : 1 PV par critique.
  if (opts.healPerCrit && result.crits > 0 && h.alive) {
    const n = healHero(s, h, opts.healPerCrit * result.crits);
    if (n > 0) log(s, `${h.nom} se repaît : +${n} PV.`, 'heal', { heroId: h.id });
  }
  if (healOnCrit && result.crits > 0 && h.alive) {
    const n = healHero(s, h, healOnCrit);
    if (n) log(s, `${h.nom} se repaît de l'âme de ${t.nom} : +${n} PV.`, 'heal');
  }
  // Venin (Malfuri) : après l'attaque, 1D6 ; sur 4+ la cible est empoisonnée.
  if (hasPassive(h, 'venin') && t.alive) {
    const { die: d, success } = chanceRoll(s, h, {
      passive: 'venin', targetId: t.id,
      ok: { text: 'Empoisonné !', detail: `${t.nom} subit le poison` }, ko: { text: 'Raté', detail: 'il fallait 4+' },
    }, rng);
    if (success) {
      log(s, `Venin de ${h.nom} (${d}) : ${t.nom} est empoisonné.`, 'condition', { heroId: h.id, targetId: t.id, die: d });
      addCondition(s, t, 'Poison', undefined, rng);
    } else log(s, `Venin de ${h.nom} (${d}) : ${t.nom} y échappe.`, 'info', { heroId: h.id, targetId: t.id, die: d });
  }
  // Main-crochet (Merlo) : après l'attaque, 1D6 ; sur 4+ la cible saigne. Vendange : ce sang rapporte 1 PE, 1 fois par tour de jeu.
  if (hasPassive(h, 'mainCrochet') && t.alive) {
    const { die: d, success } = chanceRoll(s, h, {
      passive: 'mainCrochet', targetId: t.id,
      ok: { text: 'Saignement !', detail: `${t.nom} saigne` }, ko: { text: 'Raté', detail: 'il fallait 4+' },
    }, rng);
    if (success) {
      log(s, `Crochet de ${h.nom} (${d}) : ${t.nom} saigne.`, 'condition', { heroId: h.id, targetId: t.id, die: d });
      addCondition(s, t, 'Saignement', undefined, rng);
      if (triggerPassive(h, 'vendange')) {
        s.pe[h.team] += 1;
        emit(s, { type: 'text', heroId: h.id, text: '+1 PE' });
        log(s, `${h.nom} : Vendange (+1 PE pour son équipe).`, 'skill');
      }
    } else log(s, `Crochet de ${h.nom} (${d}) : ${t.nom} y échappe.`, 'info', { heroId: h.id, targetId: t.id, die: d });
  }
  // Rage dévorante (Frym) : chaque attaque au corps à corps lui coûte 1 PV, qu'elle touche ou non.
  if (kind === 'melee' && h.alive && hasPassive(h, 'rageDevorante')) {
    log(s, `${h.nom} : Rage dévorante (-1 PV).`, 'attack');
    damage(s, h, 1, 0, h);
  }
  // Aiguillons entravants (Philipp) : après l'attaque, 1D6 ; sur 5+ la cible est immobilisée.
  if (hasPassive(h, 'aiguillonsEntravants') && t.alive) {
    const { die: d, success } = chanceRoll(s, h, {
      passive: 'aiguillonsEntravants', targetId: t.id, need: 5,
      ok: { text: 'Immobilisé !', detail: `${t.nom} est cloué sur place` }, ko: { text: 'Raté', detail: 'il fallait 5+' },
    }, rng);
    if (success) {
      log(s, `Aiguillons de ${h.nom} (${d}) : ${t.nom} est immobilisé.`, 'condition', { heroId: h.id, targetId: t.id, die: d });
      addCondition(s, t, 'Immobilisation', undefined, rng);
    } else log(s, `Aiguillons de ${h.nom} (${d}) : ${t.nom} y échappe.`, 'info', { heroId: h.id, targetId: t.id, die: d });
  }
  // Pas feutré (Jindo) : après son attaque, 2 cases de déplacement gratuit, sans riposte (elle quitte le corps à corps).
  if (h.alive && !passive && s.activeHeroId === h.id && hasPassive(h, 'pasFeutre')) {
    h.bonusMove = Math.max(h.bonusMove ?? 0, 2);
    log(s, `${h.nom} : Pas feutré, elle peut se déplacer de 2 cases gratuitement.`);
  }
  if (plumage) delete t.shotGuard;
  return result;
}

/** Essaim : `h` et un autre Hexapoda (allié vivant qui a la passive) sont tous deux au contact de `t`. */
export function swarms(s, h, t) {
  // Voracité (Insecti-cycle) : le second Hexapoda peut être à 2 cases de la cible.
  return hasPassive(h, 'essaim') && diagDistance(h, t) <= 1
    && alliesOf(s, h).some((a) => hasPassive(a, 'essaim') && diagDistance(a, t) <= swarmRange(h));
}

/** Passives déclenchées par un coup porté. */
function afterStrike(s, h, t, kind, r, rng) {
  // Sombre vengeance (Marama) : l'ennemi qui la blesse subit aussitôt 2D ATT sans défense (1 fois par tour).
  if (t.alive && h.alive && t.team !== h.team && (r?.pvLoss ?? 0) > 0 && hasPassive(t, 'sombreVengeance') && triggerPassive(t, 'sombreVengeance')) {
    log(s, `${t.nom} : Sombre vengeance contre ${h.nom}.`, 'skill', { heroId: t.id });
    strike(s, t, h, { kind: 'melee', dice: 2, noDefense: true, consumeNext: false, label: 'se venge', skill: passiveIndex(t, 'sombreVengeance'), passive: true }, rng);
  }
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
    hit.forEach((e) => addCondition(s, e, 'Immobilisation', undefined, rng));
    if (hit.length) bonusXp(s, h, 'cond');
  }
  // Fardeau maudit : un critique subi au CàC fait perdre une orbe à son équipe (une fois par tour de jeu).
  // Sablier fêlé (Séí) : même défaut, pour tout critique subi, au corps à corps comme à distance.
  const curse = kind === 'melee' && hasPassive(t, 'fardeauMaudit') ? 'fardeauMaudit' : hasPassive(t, 'sablierFele') ? 'sablierFele' : null;
  // Sablier fêlé : seulement au deuxième critique subi dans le tour de jeu.
  if (curse === 'sablierFele' && r.crits > 0 && t.team !== h.team) {
    t.sablierCrits = t.sablierTdj === s.tdj ? (t.sablierCrits ?? 0) + r.crits : r.crits;
    t.sablierTdj = s.tdj;
  }
  const curseDue = curse !== 'sablierFele' || (t.sablierCrits ?? 0) >= 2;
  if (curse && curseDue && r.crits > 0 && t.team !== h.team && (s.orbs?.[t.team] ?? 0) > 0 && triggerPassive(t, curse)) {
    s.orbs[t.team] -= 1;
    emit(s, { type: 'orbLoss', heroId: t.id, team: t.team, amount: 1 });
    log(s, `${t.nom} : ${curse === 'sablierFele' ? 'Sablier fêlé' : 'Fardeau maudit'}, son équipe perd 1 orbe.`, 'condition');
  }
  // Mandibules (Akito) : un critique de son attaque fait saigner la cible.
  if (r.crits > 0 && t.alive && t.team !== h.team && hasPassive(h, 'mandibules')) {
    log(s, `${h.nom} : Mandibules, ${t.nom} saigne.`, 'condition', { heroId: h.id, targetId: t.id });
    addCondition(s, t, 'Saignement', undefined, rng);
    bonusXp(s, h, 'cond');
  }
  // Poudre d'écailles (Sono) : blessé au corps à corps, 1D6 ; sur 4+ l'attaquant est aveuglé.
  if (kind === 'melee' && r.pvLoss > 0 && h.alive && t.team !== h.team && hasPassive(t, 'poudreEcailles')) {
    const { die: d, success } = chanceRoll(s, t, {
      passive: 'poudreEcailles', targetId: h.id,
      ok: { text: 'Aveuglé !', detail: `${h.nom} reçoit la poudre` }, ko: { text: 'Raté', detail: 'il fallait 4+' },
    }, rng);
    if (success) {
      log(s, `Poudre d'écailles de ${t.nom} (${d}) : ${h.nom} est aveuglé.`, 'condition', { heroId: t.id, targetId: h.id, die: d });
      addCondition(s, h, 'Aveuglement', undefined, rng);
    } else log(s, `Poudre d'écailles de ${t.nom} (${d}) : ${h.nom} y échappe.`, 'info', { heroId: t.id, targetId: h.id, die: d });
  }
  // Toxines (Hotaru) : l'ennemi qui la blesse au corps à corps est empoisonné.
  if (kind === 'melee' && r.pvLoss > 0 && h.alive && t.team !== h.team && hasPassive(t, 'toxines')) {
    log(s, `Toxines de ${t.nom} : ${h.nom} est empoisonné.`, 'condition', { heroId: t.id, targetId: h.id });
    addCondition(s, h, 'Poison', undefined, rng);
  }
  // Pacte de sang (Skara) : chaque critique d'un allié scarifié lui rend 1 PV de sa scarification.
  if (r.crits > 0 && h.alive && h.scar?.left > 0 && hasPassive(getHero(s, h.scar.by) ?? {}, 'pacteDeSang')) {
    const n = healHero(s, h, Math.min(r.crits, h.scar.left), getHero(s, h.scar.by));
    h.scar.left -= Math.min(r.crits, h.scar.left);
    if (n) log(s, `Pacte de sang : ${h.nom} récupère ${n} PV.`, 'heal', { heroId: h.id });
  }
  // Ricanement (Takouba) : 2 critiques ou plus sur un même ennemi pendant son activation, son équipe gagne 1 orbe.
  if (r.crits > 0 && t.team !== h.team && hasPassive(h, 'ricanement')) {
    h.critsOn = { ...(h.critsOn ?? {}), [t.id]: (h.critsOn?.[t.id] ?? 0) + r.crits };
    if (h.critsOn[t.id] >= 2 && triggerPassive(h, 'ricanement')) {
      s.orbs[h.team] += 1;
      emit(s, { type: 'text', heroId: h.id, text: '+1 orbe' });
      log(s, `${h.nom} : Ricanement (+1 orbe pour son équipe).`, 'skill', { heroId: h.id });
    }
  }
  // Cornes (Bok) : l'ennemi dont l'attaque au corps à corps ne lui fait aucun dégât perd 1 PV.
  if (kind === 'melee' && r.damage === 0 && h.alive && t.alive && t.team !== h.team && hasPassive(t, 'cornes')) {
    log(s, `${t.nom} : Cornes, ${h.nom} s'y blesse (-1 PV).`, 'attack', { heroId: t.id, targetId: h.id });
    damage(s, h, 1, 0, t);
  }
  // Rosée (Brenna) : le porteur récupère 1 PV par critique, jusqu'à la fin du tour de jeu où elle a été posée.
  if (r.crits > 0 && h.alive && h.rosee?.tdj === s.tdj && healHero(s, h, r.crits) > 0) {
    log(s, `${h.nom} : Rosée (+${r.crits} PV).`, 'heal');
  }
  // Regain victorieux : +1 PV sur un critique.
  if (r.crits > 0 && triggerPassive(h, 'regainVictorieux')) {
    healHero(s, h, 1);
    log(s, `${h.nom} : Regain victorieux (+1 PV).`, 'heal');
  }
  // Braise au bec (Azrok) : un ennemi blessé par son tir à 2 cases ou moins brûle.
  if (kind === 'ranged' && r.damage > 0 && t.alive && t.team !== h.team && hasPassive(h, 'braiseAuBec') && diagDistance(h, t) <= 2) {
    log(s, `${h.nom} : Braise au bec, ${t.nom} brûle.`, 'condition', { heroId: h.id, targetId: t.id });
    addCondition(s, t, 'Brûlure', undefined, rng);
  }
  // Sillage (Deneb) : après une Filante, son prochain tir de l'activation brûle s'il blesse.
  if (kind === 'ranged' && h.wake && hasPassive(h, 'sillage')) {
    h.wake = false;
    if (r.damage > 0 && t.alive && t.team !== h.team) {
      log(s, `${h.nom} : Sillage, ${t.nom} brûle.`, 'condition', { heroId: h.id, targetId: t.id });
      addCondition(s, t, 'Brûlure', undefined, rng);
    }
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
        addCondition(s, h, cond, undefined, rng);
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
