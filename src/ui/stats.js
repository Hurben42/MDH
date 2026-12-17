/**
 * Statistiques du joueur (onglet « Statistiques » de la page Mon compte), gardées avec le profil (`stats`) :
 *  - `modes` : parties terminées par mode (`ia`, `amis`, `ligne` — ce dernier à 0 tant que le duel en ligne n'existe pas) ;
 *  - `played`, `won`, `faced` : par faction, les duels où elle était dans son équipe, ceux gagnés avec elle, ceux où
 *    elle était en face (chaque faction compte une fois par duel, même avec plusieurs héros) ;
 *  - `heroes` : par héros (son nom), les duels où il était dans l'équipe du joueur.
 *
 * Factions, héros et victoires ne viennent que des duels contre l'IA : on y sait quel camp est celui du joueur. Un
 * duel entre amis sur le même écran est seulement compté (`modes.amis`) : les deux camps y sont joués depuis le
 * même compte, sans savoir lequel est le sien, et compter les deux mêlerait « jouées » et « affrontées ».
 *
 * Les duels contre l'IA d'avant ces statistiques n'ont pas de détail : ils comptent dans le bilan (`games`,
 * `wins`) mais pas ici ; `legacyGames` dit combien.
 */

const bump = (counts, key) => ({ ...counts, [key]: (counts?.[key] ?? 0) + 1 });
const bumpAll = (counts, keys) => keys.reduce(bump, counts ?? {});

/** Statistiques vides, ou complétées si elles viennent d'une ancienne version. */
export function normalizeStats(s) {
  const o = s && typeof s === 'object' ? s : {};
  return {
    modes: { ia: 0, amis: 0, ligne: 0, ...o.modes },
    played: { ...o.played }, won: { ...o.won }, faced: { ...o.faced }, heroes: { ...o.heroes },
    // Date d'obtention de chaque haut fait (« AAAA-MM-JJ »), rangée ici pour suivre le profil, invité comme compte.
    featDates: { ...o.featDates },
  };
}

/**
 * Les statistiques après une partie terminée. `mode` : 'ia' ou 'ligne' (avec `me`, le camp du joueur), ou 'amis'.
 * Les leurres (`decoy`) ne comptent pas.
 */
export function addGame(stats, game, { mode, me = null }) {
  const s = normalizeStats(stats);
  s.modes = bump(s.modes, mode);
  if (!['ia', 'ligne'].includes(mode) || !me) return s;
  const real = game.heroes.filter((h) => !h.decoy && !h.minion);
  const mine = real.filter((h) => h.team === me);
  const theirs = real.filter((h) => h.team !== me);
  const myFactions = [...new Set(mine.map((h) => h.faction))];
  s.played = bumpAll(s.played, myFactions);
  if (game.winner === me) s.won = bumpAll(s.won, myFactions);
  s.faced = bumpAll(s.faced, [...new Set(theirs.map((h) => h.faction))]);
  s.heroes = bumpAll(s.heroes, [...new Set(mine.map((h) => h.nom))]);
  return s;
}

/** Les `n` premiers d'un décompte, du plus grand au plus petit (à égalité, par ordre alphabétique) : [{ key, count }]. */
export function topOf(counts, n) {
  return Object.entries(counts ?? {})
    .filter(([, c]) => c > 0)
    .sort(([a, x], [b, y]) => y - x || a.localeCompare(b, 'fr'))
    .slice(0, n)
    .map(([key, count]) => ({ key, count }));
}

/**
 * Tout ce que montre l'onglet, d'après le profil (`games`, `wins` : bilan des duels contre l'IA ; `stats`).
 * Pourcentages arrondis, qui font 100 à eux deux.
 */
export function statsSummary({ games = 0, wins = 0, stats } = {}) {
  const s = normalizeStats(stats);
  const winRate = games ? Math.round((wins / games) * 100) : 0;
  return {
    games, wins, losses: Math.max(0, games - wins),
    winRate, lossRate: games ? 100 - winRate : 0,
    modes: { ia: games, amis: s.modes.amis, ligne: s.modes.ligne },
    legacyGames: Math.max(0, games - s.modes.ia),
    played: topOf(s.played, 3), won: topOf(s.won, 3), faced: topOf(s.faced, 3), heroes: topOf(s.heroes, 5),
  };
}
