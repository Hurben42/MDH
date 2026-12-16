/** Outils partagés par compare.mjs et train.mjs : tirage des équipes, statistiques, mise en forme des rapports. */
import { readFileSync } from 'node:fs';
import { rngFrom } from '../../src/ai/brain.js';
import { draftTeam, trioKey } from '../../src/ai/draft.js';
import { ARENAS } from '../../src/engine/maps.js';

export const HEROES = JSON.parse(readFileSync(new URL('../../src/data/HerosData.json', import.meta.url))).HerosData.filter((h) => !h.bientot);
export const FACTIONS = [...new Set(HEROES.map((h) => h.faction))];
export const MAP_IDS = ARENAS.map((a) => a.id);
export { rngFrom, trioKey };

export function args(defaults) {
  const out = { ...defaults };
  const a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (!a[i].startsWith('--')) continue;
    const k = a[i].slice(2), v = a[i + 1] && !a[i + 1].startsWith('--') ? a[++i] : 'true';
    out[k] = typeof defaults[k] === 'number' ? Number(v) : v === 'true' ? true : v === 'false' ? false : v;
  }
  return out;
}

const shuffle = (arr, rng) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/**
 * Un affrontement tiré au sort : deux factions, une arène, et pour chaque camp un trio, soit au hasard, soit choisi
 * par la sélection de l'IA (`drafted`, avec les statistiques en cours).
 */
export function drawMatchup(rng, { drafted = 0.5, stats = null, focus = null } = {}) {
  // `focus` : ce héros joue toujours dans le camp A, avec deux alliés de sa faction tirés au hasard.
  const hero = focus && HEROES.find((h) => h.nom === focus);
  const fa = hero ? hero.faction : FACTIONS[Math.floor(rng() * FACTIONS.length)];
  let fb = fa;
  while (fb === fa) fb = FACTIONS[Math.floor(rng() * FACTIONS.length)];
  const mapId = MAP_IDS[Math.floor(rng() * MAP_IDS.length)];
  const team = (f, opp) => {
    const pool = HEROES.filter((h) => h.faction === f);
    if (rng() < drafted) return draftTeam(pool, { level: 'difficile', mapId, oppFaction: opp, stats: stats ?? undefined, rng }).map((h) => h.nom);
    return shuffle(pool, rng).slice(0, 3).map((h) => h.nom);
  };
  const teamA = hero ? [hero.nom, ...shuffle(HEROES.filter((h) => h.faction === fa && h !== hero), rng).slice(0, 2).map((h) => h.nom)] : team(fa, fb);
  return { fa, fb, mapId, teamA, teamB: team(fb, fa) };
}

/** Ajoute une partie aux statistiques (héros, trios, arènes, affrontements de factions). */
export function addStats(stats, r) {
  if (r.error || !r.winner) return;
  const add = (bag, key, win) => { const st = (bag[key] ??= { g: 0, w: 0 }); st.g++; if (win) st.w++; };
  for (const [side, team, fac, opp] of [['A', r.teamA, r.fa, r.fb], ['B', r.teamB, r.fb, r.fa]]) {
    const win = r.winner === side;
    for (const n of team) { add(stats.heroes, n, win); add(stats.maps, `${n}@${r.mapId ?? r.map}`, win); }
    add(stats.trios, trioKey(team), win);
    add(stats.matchups, `${fac}>${opp}`, win);
  }
}

/** Part de victoires de `who` ('cand' ou 'champ') sur des parties où chacun a joué un camp ; nul = demi-point. */
export function share(results, isMine) {
  let pts = 0, n = 0;
  for (const r of results) {
    if (r.error) continue;
    n++;
    if (!r.winner) pts += 0.5;
    else if (isMine(r, r.winner)) pts += 1;
  }
  return { pts, n, rate: n ? pts / n : 0.5, z: n ? (pts / n - 0.5) / Math.sqrt(0.25 / n) : 0 };
}

export const pct = (x) => `${(x * 100).toFixed(1).replace('.', ',')} %`;
export const smooth = (st, prior = 10) => (st.w + prior / 2) / (st.g + prior);
