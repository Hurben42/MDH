/**
 * Jauges retenues. Le moteur applique dégâts, K.O. et XP tout de suite ; à l'écran, ils n'apparaissent qu'une fois
 * les dés posés et le coup porté. Une retenue = { heroId, pv?, arm?, xp?, alive?, until } : ce qui n'est pas encore
 * montré, jusqu'à l'instant `until`. Une retenue { song, until } retient de même des critiques du Chant de la terre.
 */

/** L'état affiché : la partie, moins ce que les jauges retenues n'ont pas encore montré (dégâts, K.O., XP). */
export function heldView(game, holds) {
  if (!holds.length) return game;
  // Chant de la terre : les critiques d'un jet ne comptent à l'écran qu'une fois le coup porté ({ song: { team, field, n } }).
  let songCrits = game.songCrits;
  for (const { song } of holds) {
    if (!song || !songCrits?.[song.team]) continue;
    songCrits = { ...songCrits, [song.team]: { ...songCrits[song.team], [song.field]: Math.max(0, songCrits[song.team][song.field] - song.n) } };
  }
  return {
    ...game,
    songCrits,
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
