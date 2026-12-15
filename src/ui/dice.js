/**
 * Chronologie de l'animation d'un jet d'attaque (en ms depuis l'apparition du panneau) :
 * les dés d'attaque roulent et s'arrêtent un par un, puis ceux de défense, puis les parades
 * annulent les touches, puis le résultat s'affiche. Partagée entre le panneau de dés et les
 * textes flottants du plateau (les dégâts n'apparaissent qu'une fois le résultat connu).
 */
export const DICE_TIMING = { land: 560, step: 120, defGap: 140, roll: 460, resolve: 280, result: 360, hold: 3800 };
/** Jet d'esquive (Insaisissable) : le dé 3D se pose (~1,5 s), puis le verdict ; un jet d'attaque qui suit attend. */
export const DODGE_TIMING = { land: 1550, verdict: 1750, hold: 5000 };
/**
 * Relance de dés ratés (Double lame, Visée ajustée) : une fois les dés d'attaque posés, les dés relancés s'allument
 * et une flèche les désigne (`show`), puis ils roulent à nouveau (`roll`) avant la défense.
 */
export const REROLL_TIMING = { gap: 220, show: 900, roll: 560 };

/** Durée du jet d'Aveuglement réussi qui précède une attaque (0 sans ce jet). */
export const preRollMs = (ev) => (ev?.blind ? DODGE_TIMING.verdict : 0);

/** Jets de chance joués avant l'attaque (Rempart, Voile nécrotique ratés : `before`) : leur nombre, et leur durée. */
export const beforeChances = (ev) => (ev?.chances ?? []).filter((c) => c.before).length;
export const beforeMs = (ev) => beforeChances(ev) * (DODGE_TIMING.verdict + 250);

export function diceTimeline(ev) {
  const T = DICE_TIMING;
  const nA = ev.atkDice?.length ?? 0, nD = ev.defDice?.length ?? 0;
  // Jets passés avant l'attaque (Aveuglement réussi, puis esquive ratée) : ses dés attendent leur verdict.
  const offset = beforeMs(ev) + preRollMs(ev) + (ev.dodge ? DODGE_TIMING.verdict : 0);
  const atkLand = (i) => offset + T.land + i * T.step;
  const firstEnd = nA ? atkLand(nA - 1) : offset;
  // Relance : les dés désignés (rerollAt), puis posés une seconde fois (rerollLand).
  const R = REROLL_TIMING;
  const rerollAt = ev.rerolls?.length ? firstEnd + R.gap : null;
  const rerollLand = rerollAt != null ? rerollAt + R.show + R.roll : null;
  const atkEnd = rerollLand ?? firstEnd;
  const defStart = atkEnd + T.defGap;
  const defLand = (j) => defStart + T.roll + j * T.step;
  const defEnd = nD ? defLand(nD - 1) : atkEnd;
  const resolve = defEnd + T.resolve;
  const result = resolve + T.result;
  const end = Math.max(result + T.hold, chanceTimeline(ev, result).end);
  return { atkLand, rerollAt, rerollLand, defStart, defLand, resolve, result, end };
}

/**
 * Jets de chance joints à un évènement (Venin, Regard sournois…, voir chanceRoll du moteur) : ils apparaissent après
 * le résultat de l'attaque (`after`, 0 sans attaque) ; le dé 3D se pose, puis le verdict. `start(i)` / `verdict(i)`
 * en ms depuis l'apparition du panneau.
 * Les jets qui concernent des héros différents (une zone qui entrave trois héros : un jet de résistance chacun)
 * roulent tous en même temps. Seuls ceux d'un même héros se suivent : le second dépend du premier (le venin prend,
 * puis il y résiste ou non).
 */
export function chanceTimeline(ev, after = 0) {
  const list = ev?.chances ?? [], n = list.length, nb = beforeChances(ev), step = DODGE_TIMING.verdict + CHANCE_GAP;
  // Les jets d'avant l'attaque (`before`, en tête de liste) passent d'abord, dès l'apparition du panneau, un par un.
  const base = Math.max(after, nb * step), gap = base > 0 && after > 0 ? CHANCE_GAP : 0;
  // Rang du jet parmi ceux du même héros concerné (la cible du jet, sinon celui qui le lance).
  const who = (c) => c?.targetId ?? c?.heroId;
  const seen = new Map(), slots = list.map((c, i) => {
    if (i < nb) return i;
    const k = who(c), slot = seen.get(k) ?? 0;
    seen.set(k, slot + 1);
    return slot;
  });
  const start = (i) => (i < nb ? i * step : base + gap + (slots[i] ?? 0) * step);
  const verdict = (i) => start(i) + DODGE_TIMING.verdict;
  const last = Math.max(0, ...list.map((_, i) => verdict(i)));
  return { start, verdict, end: n > nb ? last + DODGE_TIMING.hold : n ? Math.max(after, last + DODGE_TIMING.hold) : after };
}
const CHANCE_GAP = 250;

/** Moment (ms depuis l'apparition du panneau) où le verdict du jet de chance n°`i` de l'évènement s'affiche. */
export const chanceVerdictMs = (ev, i) => (ev?.type === 'blind' ? DODGE_TIMING.verdict
  : chanceTimeline(ev, ev?.type === 'attack' ? diceTimeline(ev).result : 0).verdict(i));

/** Délai avant d'afficher les dégâts d'un évènement sur le plateau (0 si ce n'est pas un jet d'attaque). */
export const diceRevealMs = (ev) => (ev?.type === 'attack' ? diceTimeline(ev).result : ev?.type === 'dodge' ? DODGE_TIMING.verdict : 0);

/**
 * Lecture des dés d'un jet d'attaque pour l'affichage : nature de chaque face et parades appariées.
 * Un critique est un 6 (un 5 ou un 6 avec Exécution : `ev.critMin`). Ceux en trop par rapport à `ev.crits`
 * (Aura protectrice) comptent comme de simples touches ;
 * chaque parade utilisée annule une touche (les critiques passent toujours).
 */
export function readAttackRoll(ev) {
  let critsLeft = ev.crits;
  const atk = ev.atkDice.map((v) => {
    if (v >= (ev.critMin ?? 6) && critsLeft > 0) { critsLeft--; return { v, face: 'crit' }; }
    return { v, face: v >= 4 ? 'hit' : 'miss' };
  });
  const def = ev.defDice.map((v) => ({ v, face: v === 6 ? 'def-crit' : v >= 4 ? 'def' : 'miss' }));
  let cancels = Math.min(ev.hits, ev.blocks);
  const used = cancels;
  atk.forEach((d) => { if (d.face === 'hit' && cancels > 0) { d.cancelled = true; cancels--; } });
  let parries = used;
  def.forEach((d) => {
    if (d.face === 'miss') return;
    if (parries > 0) { d.used = true; parries--; } else d.wasted = true;
  });
  return { atk, def, cancelled: used };
}
