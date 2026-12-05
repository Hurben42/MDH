/**
 * Jauges retenues. Le moteur applique dégâts, K.O. et XP tout de suite ; à l'écran, ils n'apparaissent qu'une fois
 * les dés posés et le coup porté. Une retenue = { heroId, pv?, arm?, xp?, alive?, until } : ce qui n'est pas encore
 * montré, jusqu'à l'instant `until`.
 */

/** L'état affiché : la partie, moins ce que les jauges retenues n'ont pas encore montré (dégâts, K.O., XP). */
export function heldView(game, holds) {
  if (!holds.length) return game;
  return {
    ...game,
    heroes: game.heroes.map((h) => {
      const mine = holds.filter((x) => x.heroId === h.id);
      if (!mine.length) return h;
      const sum = (k) => mine.reduce((n, x) => n + (x[k] ?? 0), 0);
      return {
        ...h, pv: Math.min(h.stats.PV, h.pv + sum('pv')), arm: Math.min(h.stats.ARM, h.arm + sum('arm')),
        xp: Math.max(0, h.xp - sum('xp')), alive: h.alive || mine.some((x) => x.alive),
      };
    }),
  };
}
