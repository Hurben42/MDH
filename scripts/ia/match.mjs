/**
 * Une partie complète entre deux IA, chacune avec son cerveau et ses réglages (entraînement, comparaison).
 *
 *   playMatch({ teamA, teamB, mapId, seed, brainA, brainB })
 *   brainX : { mod, weights?, level? } — `mod` : le module du cerveau (src/ai/brain.js ou scripts/ia/legacy/brain.mjs),
 *            `weights` : poids à régler avant chacun de ses gestes (setWeights), sinon `level` (setLevel).
 *
 * Rend { winner, byPoints, tdj, map, score: { A, B }, alive, ms }.
 */
import { createGame, applyAction, placementCells, scoreBoard } from '../../src/engine/game.js';
import { ARENAS, DRAFT_ARENAS } from '../../src/engine/maps.js';
import { CONDITIONS } from '../../src/engine/core.js';
import { rngFrom } from '../../src/ai/brain.js';

const PENDING = [['bisonPending', 'BISON_CHARGE'], ['herdPending', 'HERD_RUN'], ['hivePending', 'HIVE_WAKE'], ['handsPending', 'HANDS_RISE'],
  ['tidePending', 'TIDE'], ['stormPending', 'ICE_STORM'], ['augurePending', 'AUGURE_OMEN']];

function use(b) {
  if (b.weights && b.mod.setWeights) b.mod.setWeights(b.weights);
  else b.mod.setLevel(b.level ?? 'difficile');
}

/** Placement : les héros à distance au fond de la zone de départ, ceux de contact devant (au hasard sinon). */
function placeCell(s, h, cells, rng, smart) {
  if (!smart) return cells[Math.floor(rng() * cells.length)];
  const foes = s.map.startZones ? Object.entries(s.map.startZones).filter(([t]) => t !== h.team).flatMap(([, c]) => c) : [];
  if (!foes.length) return cells[Math.floor(rng() * cells.length)];
  const cx = foes.reduce((n, c) => n + c.x, 0) / foes.length, cy = foes.reduce((n, c) => n + c.y, 0) / foes.length;
  const ranged = (h.stats.DIST ?? 0) >= 3;
  const sorted = [...cells].sort((a, b) => (Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy)) * (ranged ? -1 : 1));
  const pick = sorted.slice(0, Math.max(1, Math.ceil(sorted.length / 3)));
  return pick[Math.floor(rng() * pick.length)];
}

export function playMatch({ teamA, teamB, mapId = null, seed = 1, brainA, brainB, maxTdj = 14 }) {
  const t0 = Date.now();
  const rng = rngFrom(seed);
  const map = mapId ? (ARENAS.find((a) => a.id === mapId) ?? DRAFT_ARENAS[mapId]) : ARENAS[Math.floor(rng() * ARENAS.length)];
  const brains = { A: brainA, B: brainB };
  let s = createGame({ teamA, teamB, map, seed });
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, rng);
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true }, rng);
  while (s.phase === 'PLACEMENT') {
    const team = s.currentPlayer;
    const h = s.heroes.find((x) => x.team === team && !x.placed && !x.decoy);
    const c = placeCell(s, h, placementCells(s, team), rng, !!brains[team].smartPlacement);
    s = applyAction(s, { type: 'PLACE', heroId: h.id, x: c.x, y: c.y }, rng);
  }
  let guard = 0;
  while (s.phase !== 'END' && s.tdj <= maxTdj && guard++ < 500) {
    const team = s.currentPlayer;
    if (s.phase === 'CLEANUP') {
      for (const h of s.heroes) {
        for (const c of [...(h.conditions ?? [])]) {
          if (h.alive && CONDITIONS[c.nom]?.removable && s.pe[h.team] > 0) {
            try { s = applyAction(s, { type: 'CLEANSE', heroId: h.id, condition: c.nom }, rng); } catch { /* refusé */ }
          }
        }
      }
      s = applyAction(s, { type: 'END_TDJ' }, rng);
      continue;
    }
    // Événements d'arène (bison, tempête, mains…) : résolus avant de choisir un héros.
    const ev = PENDING.find(([flag]) => s[flag]);
    if (ev) { s = applyAction(s, { type: ev[1] }, rng); continue; }
    const b = brains[team];
    use(b);
    s = b.mod.awaken(s, rng);
    if (s.phase === 'END') break;
    s = b.mod.spendOrbs(s, team, rng);
    const id = b.mod.pickHero(s, team, rng);
    if (!id) break;
    s = applyAction(s, { type: 'ACTIVATE', heroId: id }, rng);
    use(b);
    s = b.mod.playActivation(s, team, rng);
    s.log = [];
  }
  const board = scoreBoard(s);
  let winner = s.winner ?? null;
  const byPoints = s.endReason === 'points' || s.phase !== 'END';
  if (s.phase !== 'END') winner = board.A.total > board.B.total ? 'A' : board.B.total > board.A.total ? 'B' : null;
  return {
    winner, byPoints, tdj: s.tdj, map: s.map.id, score: { A: board.A.total, B: board.B.total },
    alive: s.heroes.filter((h) => !h.decoy && !h.minion && h.alive).map((h) => `${h.team}:${h.nom}`), ms: Date.now() - t0,
  };
}
