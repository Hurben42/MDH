/**
 * Sélection de l'IA : la faction (contre celle du joueur) puis ses trois héros, selon son niveau.
 *
 * Deux sources :
 *  - knowledge.json : connaissances de départ (guide stratégique) — note sur 10 et étiquettes de chaque héros,
 *    trois meilleurs trios par faction, étiquettes utiles par arène et contre chaque faction ;
 *  - params.json (`stats`) : ce que l'entraînement a mesuré — victoires par héros, par trio, par arène et par
 *    affrontement de factions. Plus il y a de parties, plus la mesure l'emporte sur la note de départ.
 *
 * Niveaux (params.json, `draft` et `draftTemp`) :
 *  hasard   : comme avant, au hasard, en gardant un héros de contact et un héros à distance ;
 *  souple   : un bon trio, tiré au sort parmi les meilleurs (température `draftTemp`) ;
 *  optimal  : le meilleur trio pour l'arène et l'adversaire.
 */
import KNOW from './knowledge.json' with { type: 'json' };
import PARAMS from './params.json' with { type: 'json' };

const isRanged = (h) => (h.stats?.DIST ?? 0) >= 3;

/** Taux de victoire lissé : avec peu de parties, on reste près de 50 %. */
const rate = (st, prior = 10) => (st ? (st.w + prior * 0.5) / (st.g + prior) : 0.5);

const trioKey = (names) => [...names].sort((a, b) => a.localeCompare(b, 'fr')).join('|');

function tagBonus(tags, rule) {
  if (!rule) return 0;
  let v = 0;
  for (const t of tags) { if (rule.plus?.includes(t)) v += 0.04; if (rule.moins?.includes(t)) v -= 0.05; }
  return v;
}

/** Note d'un héros (0 à 1 environ) dans un contexte : arène, faction adverse, héros adverses déjà connus. */
export function heroScore(nom, ctx = {}, stats = PARAMS.stats) {
  const k = KNOW.heroes[nom];
  if (!k) return 0.5;
  let v = k.note / 10;
  const st = stats?.heroes?.[nom];
  // L'entraînement corrige la note : jusqu'à ±0,15 quand le héros a beaucoup joué.
  if (st) v += (rate(st, 20) - 0.5) * 0.6;
  if (ctx.mapId) {
    v += tagBonus(k.tags, KNOW.mapTags[ctx.mapId]);
    const ms = stats?.maps?.[`${nom}@${ctx.mapId}`];
    if (ms) v += (rate(ms, 15) - 0.5) * 0.3;
  }
  if (ctx.oppFaction) v += tagBonus(k.tags, KNOW.counters[ctx.oppFaction]);
  // Invisibles en face : les héros qui les révèlent valent plus.
  if (ctx.oppHeroes?.some((o) => KNOW.heroes[o]?.tags.includes('invis')) && k.tags.includes('revele')) v += 0.05;
  return v;
}

/** Note d'un trio : moyenne de ses héros, combo connu, mesure de l'entraînement, et équilibre des rôles. */
export function trioScore(names, ctx = {}, stats = PARAMS.stats) {
  const fac = KNOW.heroes[names[0]]?.faction;
  let v = names.reduce((n, x) => n + heroScore(x, ctx, stats), 0) / names.length;
  const known = (KNOW.trios[fac] ?? []).findIndex((t) => trioKey(t) === trioKey(names));
  if (known === 0) v += 0.08; else if (known > 0) v += 0.05;
  const st = stats?.trios?.[trioKey(names)];
  if (st) v += (rate(st, 12) - 0.5) * 0.5;
  const tags = names.map((x) => KNOW.heroes[x]?.tags ?? []);
  if (!tags.some((t) => t.includes('front') || t.includes('protection'))) v -= 0.04;
  if (!tags.some((t) => t.some((x) => ['burst', 'zone', 'tir', 'magie', 'direct', 'exec'].includes(x)))) v -= 0.06;
  return v;
}

function combos(pool, k) {
  const out = [];
  const rec = (start, acc) => {
    if (acc.length === k) { out.push([...acc]); return; }
    for (let i = start; i < pool.length; i++) { acc.push(pool[i]); rec(i + 1, acc); acc.pop(); }
  };
  rec(0, []);
  return out;
}

function softPick(scored, temp, rng) {
  const max = Math.max(...scored.map((x) => x.v));
  const ws = scored.map((x) => Math.exp((x.v - max) / Math.max(1e-3, temp)));
  let r = rng() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < scored.length; i++) { r -= ws[i]; if (r <= 0) return scored[i]; }
  return scored[scored.length - 1];
}

/**
 * Prochain héros à prendre : `free` les héros encore libres (données brutes), `chosen` ceux déjà pris.
 * `ctx` : { level, mapId, oppFaction, oppHeroes, size (3), rng }.
 */
export function draftPick(free, chosen, ctx = {}) {
  const rng = ctx.rng ?? Math.random;
  const lv = PARAMS.levels[ctx.level ?? 'normal'] ?? PARAMS.levels.normal;
  if (!free.length) return null;
  if (lv.draft === 'hasard' || !KNOW.heroes[free[0].nom]) {
    const want = chosen.some((h) => isRanged(h)) ? (chosen.some((h) => !isRanged(h)) ? null : false) : true;
    const fit = want === null ? free : free.filter((h) => isRanged(h) === want);
    const pool = fit.length ? fit : free;
    return pool[Math.floor(rng() * pool.length)];
  }
  const size = ctx.size ?? 3;
  const need = size - chosen.length;
  const scored = combos(free, Math.min(need, free.length)).map((add) => ({ add, v: trioScore([...chosen, ...add].map((h) => h.nom), ctx, ctx.stats) }));
  const best = lv.draft === 'optimal' ? softPick(scored, lv.draftTemp ?? 0.02, rng) : softPick(scored, lv.draftTemp ?? 0.12, rng);
  // Le héros du trio retenu qui pèse le plus, pour ne pas le laisser à l'adversaire.
  return [...best.add].sort((a, b) => heroScore(b.nom, ctx, ctx.stats) - heroScore(a.nom, ctx, ctx.stats))[0];
}

/** Trio complet d'une faction (simulateur, entraînement). */
export function draftTeam(pool, ctx = {}) {
  const chosen = [];
  while (chosen.length < (ctx.size ?? 3) && chosen.length < pool.length) chosen.push(draftPick(pool.filter((h) => !chosen.includes(h)), chosen, ctx));
  return chosen;
}

/**
 * Faction de l'IA contre celle du joueur : au hasard en facile ; en normal et difficile, d'après les affrontements
 * mesurés par l'entraînement (et, sans mesure, d'après les parades du guide).
 */
export function factionPick(options, humanFaction, ctx = {}) {
  const rng = ctx.rng ?? Math.random;
  const lv = PARAMS.levels[ctx.level ?? 'normal'] ?? PARAMS.levels.normal;
  if (lv.draft === 'hasard' || !options.length) return options[Math.floor(rng() * options.length)];
  const stats = ctx.stats ?? PARAMS.stats;
  const scored = options.map((f) => {
    const st = stats?.matchups?.[`${f}>${humanFaction}`];
    // Sans mesure : la force de son meilleur trio et ce que le guide dit de l'affrontement.
    const best = Math.max(...(KNOW.trios[f] ?? [[]]).map((t) => (t.length ? trioScore(t, { oppFaction: humanFaction }, stats) : 0)));
    return { f, v: (st ? rate(st, 20) : 0.5) * 0.6 + best * 0.4 };
  });
  return softPick(scored, lv.draft === 'optimal' ? 0.02 : 0.08, rng).f;
}

export { trioKey };
