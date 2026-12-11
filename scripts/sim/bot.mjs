/**
 * Bot de simulation : joue une partie complète des deux côtés, avec le vrai moteur (src/engine).
 *
 * Il n'anticipe pas la réponse adverse : à chaque pas d'une activation, il essaie les actions possibles (sur une
 * copie de l'état, en tirant les dés plusieurs fois) et garde celle qui améliore le plus sa note de l'état
 * (vie et armure des deux camps, héros hors de combat, placement). Les déplacements sont jugés avec l'action qu'ils
 * permettent ensuite. Il sert à comparer les héros et les compositions, pas à jouer parfaitement.
 */
import { createGame, applyAction, placementCells } from '../../src/engine/game.js';
import { ARENAS } from '../../src/engine/maps.js';
import { CONDITIONS } from '../../src/engine/core.js';
// Le cerveau (évaluation, choix des actions) est partagé avec la partie contre l'IA : src/ai/brain.js.
import { rngFrom, setLevel, heroWorth, tryAct, playActivation, awaken, spendOrbs, pickHero } from '../../src/ai/brain.js';

export { rngFrom, evaluate } from '../../src/ai/brain.js';

// Le simulateur joue au niveau le plus fort.
setLevel('difficile');

/**
 * Partie complète entre deux équipes (listes de héros bruts de HerosData). Renvoie le vainqueur ('A' | 'B' | null),
 * le nombre de tours et les statistiques par héros.
 */
export function playGame(teamA, teamB, { seed = 1, mapId = null, maxTdj = 14 } = {}) {
  const rng = rngFrom(seed);
  const map = mapId ? ARENAS.find((a) => a.id === mapId) : ARENAS[Math.floor(rng() * ARENAS.length)];
  let s = createGame({ teamA, teamB, map, seed });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, rng);
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true }, rng);
  while (s.phase === 'PLACEMENT') {
    const team = s.currentPlayer;
    const h = s.heroes.find((x) => x.team === team && !x.placed && !x.decoy);
    const cells = placementCells(s, team);
    s = applyAction(s, { type: 'PLACE', heroId: h.id, ...cells[Math.floor(rng() * cells.length)] }, rng);
  }
  let guard = 0;
  while (s.phase !== 'END' && s.tdj <= maxTdj && guard++ < 400) {
    s = awaken(s, rng);
    // Bison (Kawap) et mains des morts (Nécro) : résolus avant de choisir un héros. Sinon ils partent au début de
    // l'activation choisie, qu'ils peuvent rendre impossible (fin de partie, héros éliminé).
    if (s.bisonPending) { s = applyAction(s, { type: 'BISON_CHARGE' }, rng); continue; }
    if (s.handsPending) { s = applyAction(s, { type: 'HANDS_RISE' }, rng); continue; }
    if (s.phase === 'CLEANUP') {
      for (const h of s.heroes) {
        for (const c of [...(h.conditions ?? [])]) {
          if (h.alive && CONDITIONS[c.nom]?.removable && s.pe[h.team] > 0) s = tryAct(s, { type: 'CLEANSE', heroId: h.id, condition: c.nom }, rng) ?? s;
        }
      }
      s = applyAction(s, { type: 'END_TDJ' }, rng);
      continue;
    }
    const team = s.currentPlayer;
    s = spendOrbs(s, team, rng);
    const id = pickHero(s, team, rng);
    if (!id) break;
    s = applyAction(s, { type: 'ACTIVATE', heroId: id }, rng);
    s = playActivation(s, team, rng);
    s.log = [];
  }
  let winner = s.winner ?? null;
  // Pas de fin au bout de maxTdj tours : victoire aux points (vie restante), notée comme telle.
  const byPoints = s.phase !== 'END';
  if (byPoints) {
    const worth = (t) => s.heroes.filter((h) => h.team === t && !h.decoy).reduce((n, h) => n + heroWorth(h), 0);
    const a = worth('A'), b = worth('B');
    winner = Math.abs(a - b) < 0.05 ? null : a > b ? 'A' : 'B';
  }
  const stats = {};
  for (const [tdj, per] of Object.entries(s.roundStats ?? {})) {
    for (const [hid, st] of Object.entries(per)) {
      const acc = (stats[hid] ??= {});
      for (const [k, v] of Object.entries(st)) acc[k] = (acc[k] ?? 0) + (typeof v === 'number' ? v : 0);
    }
    void tdj;
  }
  return { winner, first: s.firstPlayer, tdj: s.tdj, map: s.map.id, byPoints, stats, alive: s.heroes.filter((h) => !h.decoy && h.alive).map((h) => h.id) };
}
