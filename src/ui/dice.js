/**
 * Chronologie de l'animation d'un jet d'attaque (en ms depuis l'apparition du panneau) :
 * les dés d'attaque roulent et s'arrêtent un par un, puis ceux de défense, puis les parades
 * annulent les touches, puis le résultat s'affiche. Partagée entre le panneau de dés et les
 * textes flottants du plateau (les dégâts n'apparaissent qu'une fois le résultat connu).
 */
export const DICE_TIMING = { land: 560, step: 120, defGap: 140, roll: 460, resolve: 280, result: 360, hold: 3800 };

export function diceTimeline(ev) {
  const T = DICE_TIMING;
  const nA = ev.atkDice?.length ?? 0, nD = ev.defDice?.length ?? 0;
  const atkLand = (i) => T.land + i * T.step;
  const atkEnd = nA ? atkLand(nA - 1) : 0;
  const defStart = atkEnd + T.defGap;
  const defLand = (j) => defStart + T.roll + j * T.step;
  const defEnd = nD ? defLand(nD - 1) : atkEnd;
  const resolve = defEnd + T.resolve;
  const result = resolve + T.result;
  return { atkLand, defStart, defLand, resolve, result, end: result + T.hold };
}

/** Délai avant d'afficher les dégâts d'un évènement sur le plateau (0 si ce n'est pas un jet d'attaque). */
export const diceRevealMs = (ev) => (ev?.type === 'attack' ? diceTimeline(ev).result : 0);

/**
 * Lecture des dés d'un jet d'attaque pour l'affichage : nature de chaque face et parades appariées.
 * Les 6 en trop par rapport à `ev.crits` (Aura protectrice) comptent comme de simples touches ;
 * chaque parade utilisée annule une touche (les critiques passent toujours).
 */
export function readAttackRoll(ev) {
  let critsLeft = ev.crits;
  const atk = ev.atkDice.map((v) => {
    if (v === 6 && critsLeft > 0) { critsLeft--; return { v, face: 'crit' }; }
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
