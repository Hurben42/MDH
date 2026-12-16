/**
 * Carte des menaces de l'IA : ce que chaque héros d'un camp peut infliger à chaque héros adverse pendant sa prochaine
 * activation, avec les PE qui restent à son équipe.
 *
 * Le calcul ne joue pas l'activation (trop cher : l'IA évalue des milliers d'états par tour). Il lit les compétences
 * éveillées et les caractéristiques, et sépare deux sortes de dégâts :
 *  - sûrs : PV retirés sans jet (« -X PV », exécution à 4 PV de Point final ou de Plein cœur, Mise en terre…) ;
 *  - espérés : moyenne d'une attaque aux dés, défense et armure de la cible comprises.
 * La portée tient compte du déplacement du héros (sa MOUV) avant de frapper ; la ligne de vue et les décors sont
 * ignorés, ce qui rend l'IA prudente plutôt que téméraire.
 *
 * `killChance(s, foe, target, pe)` : probabilité que `foe` mette `target` hors de combat en une activation.
 * `teamThreat(s, attTeam, defTeam, P)` : somme pondérée de ces menaces, utilisée par l'évaluation (brain.js).
 */
import { effStat, attackDist, castsMagic, rangedStat, hasCondition, hasPassive } from '../engine/core.js';
import { skillDef } from '../engine/skills.js';
import { diagDistance } from '../engine/grid.js';

const PE_PER_TDJ = 10;
const ATTACK_COST = 1;

const resolveRange = (h, r) => (r === 'DIST' ? effStat(h, 'DIST') : r === 'DIST/2' ? Math.ceil(effStat(h, 'DIST') / 2)
  : r === 'CAC' ? effStat(h, 'CAC') : r === 'MOUV' ? effStat(h, 'MOUV') : typeof r === 'number' ? r : 0);

/** Dégâts moyens d'une attaque de `dice` dés (critique dès `critMin`) contre `t`. */
export function expectedHit(t, dice, { critMin = 6, ignoreArmor = false, dmgEach = 0, dmgOnce = 0 } = {}) {
  if (dice <= 0) return 0;
  // Aura protectrice (Drakko) : les critiques deviennent des touches simples, que la défense pare.
  const noCrit = hasPassive(t, 'auraProtectrice');
  const pc = noCrit ? 0 : Math.max(0, (7 - critMin) / 6);
  const pn = Math.max(0, 0.5 - pc);
  const crits = dice * pc;
  const normals = dice * (noCrit ? 0.5 : pn);
  const blocked = Math.min(normals, effStat(t, 'DEF') * 0.5);
  const hits = crits + normals - blocked;
  if (hits <= 0) return 0;
  const raw = hits * (1 + dmgEach) + (hits > 0.5 ? dmgOnce : 0);
  return ignoreArmor ? raw : Math.max(0, raw - (t.arm ?? 0) * Math.min(1, hits));
}

/**
 * Ce que `h` sait faire en une activation : une liste d'options { cost, reach, dmg (sûrs), dice, opts, ko, once }.
 * Mis en cache par état et par héros (les caractéristiques ne changent pas pendant une évaluation).
 */
const CACHE = new WeakMap();
function optionsOf(s, h) {
  let cache = CACHE.get(s);
  if (!cache) { cache = new Map(); CACHE.set(s, cache); }
  if (cache.has(h.id)) return cache.get(h.id);
  const mov = effStat(h, 'MOUV');
  const out = [];
  const att = effStat(h, 'ATT');
  if (att > 0 && !h.noMelee && !hasPassive(h, 'sansArme')) out.push({ cost: ATTACK_COST, reach: mov + Math.max(1, effStat(h, 'CAC')), dice: att, dmg: 0, opts: {}, basic: true });
  const rstat = rangedStat(h), rdice = effStat(h, rstat), dist = attackDist(s, h);
  if (rdice > 0 && dist > 0) out.push({ cost: h.rangedCost ?? ATTACK_COST, reach: mov + dist, dice: rdice, dmg: 0, opts: { ignoreArmor: castsMagic(h) }, basic: true });
  (h.competences ?? []).forEach((_, i) => {
    if (h.unlocked && !h.unlocked.includes(i)) return;
    let def;
    try { def = skillDef(h, i); } catch { return; }
    if (!def || def.manual || def.passive || def.stance || def.variants) return;
    if (def.face && (h.face ?? 'jour') !== def.face) return;
    const effects = def.effects ?? [];
    let dmg = 0, ko = null, strike = null;
    for (const e of effects) {
      if (typeof e.dmg === 'number') dmg += e.dmg;
      if (e.ko) ko = def.maxPv ?? 4;
      if (e.strike) strike = e.strike;
    }
    if (!dmg && ko == null && !strike) return;
    let range = resolveRange(h, def.range);
    if (def.area?.at === 'self') range = typeof def.area.r === 'number' ? def.area.r : effStat(h, 'CAC');
    else if (def.area?.size) range += Math.floor(def.area.size / 2);
    else if (def.area?.length) range = Math.max(range, def.area.length);
    if (def.leap) range += 1;
    const o = { cost: def.cost || 0, reach: mov + Math.max(1, range), dmg, ko, maxPv: def.maxPv };
    if (strike) {
      o.dice = strike.dice ?? (effStat(h, strike.kind === 'ranged' ? rstat : 'ATT') + (strike.extraDice ?? 0));
      o.opts = { critMin: strike.critMin ?? 6, ignoreArmor: !!strike.ignoreArmor };
    }
    if (def.bury) o.needsPit = true;
    out.push(o);
  });
  cache.set(h.id, out);
  return out;
}

const pitNear = (s, t) => s.map.obstacles.some((o) => o.pit && diagDistance(o, t) <= 1);

/**
 * Probabilité que `foe` mette `target` hors de combat pendant une activation, avec `pe` PE : on prend les options à
 * portée, la moins chère d'abord pour les exécutions, puis par dégâts par PE, tant que les PE suffisent.
 */
export function killChance(s, foe, target, pe) {
  if (!foe.alive || !target.alive || !target.placed || !foe.placed) return 0;
  if (target.invisible) return 0;
  const d = diagDistance(foe, target);
  const opts = optionsOf(s, foe).filter((o) => o.reach >= d && o.cost <= pe && (!o.needsPit || pitNear(s, target)));
  if (!opts.length) return 0;
  const pv = target.pv;
  // Exécution (Point final, Plein cœur) : sûre dès que la cible est à son seuil.
  if (opts.some((o) => o.ko != null && pv <= o.ko)) return 1;
  const scored = opts.filter((o) => o.ko == null).map((o) => ({ o, v: (o.dmg + (o.dice ? expectedHit(target, o.dice, o.opts) : 0)) / Math.max(0.5, o.cost) }))
    .sort((a, b) => b.v - a.v);
  let left = pe, sure = 0, exp = 0, basicUsed = 0, dice = 0;
  for (const { o } of scored) {
    if (o.cost > left) continue;
    if (o.basic && basicUsed) continue; // une attaque de base par activation
    left -= o.cost;
    if (o.basic) basicUsed++;
    sure += o.dmg;
    if (o.dice) { exp += expectedHit(target, o.dice, o.opts); dice += o.dice; }
  }
  // Après les dégâts sûrs, une exécution devient possible si elle reste abordable.
  if (pv - sure <= 4 && opts.some((o) => o.ko != null && o.cost <= left && pv - sure <= o.ko)) return 1;
  if (sure >= pv) return 1;
  const need = pv - sure;
  if (exp <= 0) return 0;
  const sd = 1 + 0.45 * Math.sqrt(dice);
  return 1 / (1 + Math.exp(-((exp - need) / sd) * 1.7));
}

/** Valeur d'un héros pour le calcul de menace : sa valeur de vie (fournie) plus le prix d'un KO aux points. */
export function teamThreat(s, attTeam, defTeam, P, worth) {
  const attackers = s.heroes.filter((h) => h.team === attTeam && h.alive && h.placed && !h.decoy && !h.minion);
  const targets = s.heroes.filter((h) => h.team === defTeam && h.alive && h.placed && !h.decoy && !h.minion);
  if (!attackers.length || !targets.length) return 0;
  const peNow = s.pe?.[attTeam] ?? PE_PER_TDJ;
  const per = [];
  for (const a of attackers) {
    // Héros qui joue encore ce tour : avec les PE restants. Déjà joué : au prochain tour, moins sûr (on aura bougé).
    const now = !a.activated && !hasCondition(a, 'Immobilisation');
    const pe = now ? peNow : PE_PER_TDJ;
    const w = a.activated ? P.wNext : 1;
    let best = 0;
    for (const t of targets) {
      const p = killChance(s, a, t, pe);
      if (p > 0) best = Math.max(best, p * (worth(t) + 3 * P.wScore));
    }
    per.push(best * w);
  }
  per.sort((x, y) => y - x);
  return per.reduce((n, v, i) => n + v * (i === 0 ? 1 : i === 1 ? 0.6 : 0.35), 0);
}
