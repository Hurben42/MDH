/**
 * Bot de simulation : joue une partie complète des deux côtés, avec le vrai moteur (src/engine).
 *
 * Il n'anticipe pas la réponse adverse : à chaque pas d'une activation, il essaie les actions possibles (sur une
 * copie de l'état, en tirant les dés plusieurs fois) et garde celle qui améliore le plus sa note de l'état
 * (vie et armure des deux camps, héros hors de combat, placement). Les déplacements sont jugés avec l'action qu'ils
 * permettent ensuite. Il sert à comparer les héros et les compositions, pas à jouer parfaitement.
 */
import {
  createGame, applyAction, getHero, moveOptions, meleeTargets, rangedTargets, healTargets, heroOptions,
  activatable, placementCells, orbOffers, pickupOptions, stanceSkill,
} from '../../src/engine/game.js';
import { skillDef, skillBlocker, skillTargets } from '../../src/engine/skills.js';
import { ARENAS } from '../../src/engine/maps.js';
import { CONDITIONS, effStat, isEngaged, attackDist, castsMagic, rangedStat } from '../../src/engine/core.js';
import { diagDistance } from '../../src/engine/grid.js';

/** Générateur pseudo-aléatoire reproductible (mulberry32). */
export function rngFrom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SAMPLES = 3; // tirages de dés pour juger une action
const MOVE_CANDIDATES = 7; // cases de destination examinées en détail

/** Valeur d'un héros encore debout : moitié pour être en vie, moitié selon sa vie (l'armure compte pour moitié). */
function heroWorth(h) {
  if (!h.alive) return 0;
  const max = h.stats.PV + h.stats.ARM * 0.5;
  return 0.5 + 0.5 * Math.min(1, (h.pv + h.arm * 0.5) / max);
}

const isRanged = (h) => attackDist({ map: { id: '' }, heroes: [] }, h) > 0 && (effStat(h, rangedStat(h)) > 0 || !!h.heal);

/** Placement : les combattants au contact approchent, les tireurs gardent leur portée et évitent le contact. */
function placeScore(s, h) {
  const foes = s.heroes.filter((e) => e.alive && e.placed && e.team !== h.team && !e.decoy);
  if (!foes.length || !h.placed) return 0;
  const d = Math.min(...foes.map((e) => diagDistance(h, e)));
  if (isRanged(h)) {
    const want = Math.max(2, Math.min(5, h.stats.DIST || 4));
    return -0.025 * Math.abs(d - want) - (d <= 1 ? 0.06 : 0);
  }
  return -0.03 * Math.max(0, d - 1);
}

/** Note de l'état pour l'équipe `team` (plus haut = mieux). */
export function evaluate(s, team) {
  if (s.phase === 'END') return s.winner === team ? 1000 : s.winner ? -1000 : 0;
  let v = 0;
  for (const h of s.heroes) {
    if (h.decoy) continue;
    const sign = h.team === team ? 1 : -1;
    v += sign * heroWorth(h);
    if (!h.alive) continue;
    // Placement : seulement le sien (approcher l'adversaire ne doit pas « aider » sa note à lui).
    if (sign > 0) v += placeScore(s, h);
    // Malus subis : un peu de valeur pour l'adversaire.
    v -= sign * 0.03 * h.conditions.filter((c) => CONDITIONS[c.nom]).length;
    v -= sign * 0.02 * h.mods.filter((m) => m.v < 0).length;
    v += sign * 0.015 * h.mods.filter((m) => m.v > 0).length;
  }
  v += 0.02 * ((s.orbs?.[team] ?? 0) - (s.orbs?.[team === 'A' ? 'B' : 'A'] ?? 0));
  return v;
}

/** Applique une action ; null si les règles la refusent. */
function tryAct(s, action, rng) {
  try { return applyAction(s, action, rng); } catch (e) { if (e?.name === 'RuleError' || e?.constructor?.name === 'RuleError') return null; throw e; }
}

/** Note moyenne d'une action sur plusieurs tirages de dés (et l'état d'un des tirages, pour poursuivre). */
function judge(s, action, team, seedBase, n = SAMPLES) {
  let sum = 0, first = null;
  for (let i = 0; i < n; i++) {
    const r = tryAct(s, action, rngFrom(seedBase + i * 7919));
    if (!r) return null;
    if (!first) first = r;
    sum += evaluate(r, team);
  }
  return { v: sum / n, s: first };
}

/** Cases intéressantes pour une compétence visant le sol : sous ou près des ennemis et des alliés. */
function usefulCells(s, cells, h) {
  const heroes = s.heroes.filter((e) => e.alive && e.placed);
  const scored = cells.map((c) => {
    let sc = 0;
    for (const e of heroes) {
      const d = diagDistance(c, e);
      if (d <= 2) sc += (e.team === h.team ? 0.5 : 1) * (3 - d);
    }
    return { c, sc };
  }).sort((a, b) => b.sc - a.sc);
  const out = scored.slice(0, 6).map((x) => x.c);
  if (cells.length) out.push(cells[Math.floor(cells.length / 2)]);
  return out;
}

/** Actions « d'effet » (attaques, soins, compétences, ramassage) possibles pour le héros actif. */
function effectActions(s) {
  const h = getHero(s, s.activeHeroId);
  if (!h) return [];
  const acts = [];
  for (const t of meleeTargets(s)) acts.push({ type: 'MELEE', targetId: t.id });
  for (const t of rangedTargets(s)) acts.push({ type: 'RANGED', targetId: t.id });
  for (const t of healTargets(s)) if (t.pv < t.stats.PV) acts.push({ type: 'HEAL', targetId: t.id });
  h.competences.forEach((_, index) => {
    if (skillBlocker(s, h, index)) return;
    const def = skillDef(h, index);
    if (!def || def.stance) return;
    const variants = def.variants ? def.variants.map((_, i) => i) : [undefined];
    for (const variant of variants) {
      const vdef = skillDef(h, index, variant) ?? def;
      if (vdef.target === 'self' || !vdef.target) { acts.push({ type: 'USE_SKILL', index, variant }); continue; }
      let targets;
      try { targets = skillTargets(s, h, index, variant); } catch { continue; }
      if (!targets?.length) continue;
      if (typeof targets[0] === 'string' || targets[0]?.id) {
        for (const t of targets) acts.push({ type: 'USE_SKILL', index, variant, targetId: typeof t === 'string' ? t : t.id });
      } else {
        for (const c of usefulCells(s, targets, h)) {
          if (vdef.sprits) {
            const free = usefulCells(s, targets, h).filter((x) => x !== c);
            const sprits = [c, ...free].slice(0, vdef.sprits).map((x, i) => ({ x: x.x, y: x.y, kind: i % 2 ? 'air' : 'feu' }));
            if (sprits.length === vdef.sprits) acts.push({ type: 'USE_SKILL', index, variant, sprits });
          } else if (vdef.pits) acts.push({ type: 'USE_SKILL', index, variant, cells: [c] });
          else acts.push({ type: 'USE_SKILL', index, variant, cell: c });
        }
      }
    }
  });
  try { for (const p of pickupOptions(s)) acts.push({ type: 'PICKUP', x: p.x, y: p.y }); } catch { /* rien */ }
  return acts;
}

/** Meilleure action d'effet depuis l'état `s` : { a, v, s } ou null. */
function bestEffect(s, team, seed, n = SAMPLES) {
  let best = null;
  for (const a of effectActions(s)) {
    const j = judge(s, a, team, seed, n);
    if (j && (!best || j.v > best.v)) best = { a, v: j.v, s: j.s };
  }
  return best;
}

/** Cases de déplacement présélectionnées par une note rapide (placement + cibles à portée ensuite). */
function moveCandidates(s, h) {
  const cells = [...moveOptions(s).keys()].map((k) => { const [x, y] = k.split(',').map(Number); return { x, y }; });
  if (!cells.length) return [];
  const foes = s.heroes.filter((e) => e.alive && e.placed && e.team !== h.team && !e.decoy && !e.invisible);
  const reach = isRanged(h) ? Math.max(1, attackDist(s, h)) : effStat(h, 'CAC');
  const scored = cells.map((c) => {
    const ph = { ...h, x: c.x, y: c.y };
    let sc = placeScore(s, ph) * 10;
    const inReach = foes.filter((e) => diagDistance(c, e) <= reach);
    if (inReach.length) sc += 1 + Math.max(...inReach.map((e) => 1 - heroWorth(e)));
    if (isRanged(h) && foes.some((e) => diagDistance(c, e) <= 1)) sc -= 1;
    return { c, sc: sc + Math.random() * 0.05 };
  }).sort((a, b) => b.sc - a.sc);
  return scored.slice(0, MOVE_CANDIDATES).map((x) => x.c);
}

/**
 * Une activation complète du héros actif, pas à pas : à chaque pas, la meilleure action (déplacement jugé avec la
 * meilleure action qui le suit), tant qu'elle vaut mieux que de s'arrêter.
 */
function playActivation(s, team, rng) {
  for (let step = 0; step < 14; step++) {
    if (s.phase !== 'BATTLE' || !s.activeHeroId) return s;
    if (s.sticky) { s = tryAct(s, { type: 'STICKY_FOLLOW', follow: true }, rng) ?? s; continue; }
    const h = getHero(s, s.activeHeroId);
    if (h.doubleChoice) { s = tryAct(s, { type: 'CHOOSE_REAL', swap: rng() < 0.5 }, rng) ?? s; continue; }
    if (h.escape) {
      const seed = Math.floor(rng() * 1e9);
      const cells = [...(moveOptions(s).keys?.() ?? [])];
      let best = null;
      const opts = (h.escape && cells.length ? cells : []).map((k) => { const [x, y] = k.split(',').map(Number); return { type: 'ESCAPE_TO', x, y }; });
      for (const a of opts.slice(0, 20)) { const j = judge(s, a, team, seed, 1); if (j && (!best || j.v > best.v)) best = { a, v: j.v }; }
      const next = best ? tryAct(s, best.a, rng) : null;
      if (!next) return tryAct(s, { type: 'END_ACTIVATION' }, rng) ?? s;
      s = next; continue;
    }
    const opts = heroOptions(s);
    if (opts?.stancePending) {
      const variants = skillDef(h, stanceSkill(h)).variants;
      s = tryAct(s, { type: 'CHOOSE_STANCE', variant: Math.floor(rng() * variants.length) }, rng) ?? s;
      continue;
    }
    const seed = Math.floor(rng() * 1e9);
    const base = evaluate(s, team);
    let best = { a: { type: 'END_ACTIVATION' }, v: base };
    const eff = bestEffect(s, team, seed);
    if (eff && eff.v > best.v) best = eff;
    // Déplacements (marche, course, désengagement) : jugés avec la meilleure action d'effet qui suit.
    const movers = [];
    if (opts?.walk) movers.push([]);
    if (opts?.disengage) movers.push([{ type: 'DISENGAGE' }]);
    if (opts?.run && !eff) movers.push([{ type: 'START_RUN' }]);
    for (const pre of movers) {
      let st = s;
      for (const a of pre) { st = tryAct(st, a, rngFrom(seed)); if (!st) break; }
      if (!st) continue;
      for (const c of moveCandidates(st, getHero(st, st.activeHeroId))) {
        const moved = tryAct(st, { type: 'MOVE', x: c.x, y: c.y }, rngFrom(seed + 1));
        if (!moved) continue;
        const follow = moved.activeHeroId ? bestEffect(moved, team, seed + 3, 2) : null;
        const v = Math.max(evaluate(moved, team), follow?.v ?? -Infinity) - 0.001 * pre.length;
        if (v > best.v + 0.001) best = { a: { type: 'MOVE', x: c.x, y: c.y }, pre, v };
      }
    }
    if (process.env.SIM_DEBUG) console.log(`  ${h.nom} tdj${s.tdj}`, JSON.stringify(best.pre ?? []), JSON.stringify(best.a), best.v.toFixed(3), 'base', base.toFixed(3));
    if (best.a.type === 'END_ACTIVATION') return tryAct(s, best.a, rng) ?? s;
    let next = s;
    for (const a of best.pre ?? []) next = tryAct(next, a, rng) ?? next;
    next = tryAct(next, best.a, rng);
    if (!next) return tryAct(s, { type: 'END_ACTIVATION' }, rng) ?? s;
    s = next;
    s.log = [];
  }
  return s.activeHeroId ? (tryAct(s, { type: 'END_ACTIVATION' }, rng) ?? s) : s;
}

/** Points d'éveil : éveille la compétence verrouillée du rang le plus haut possible. */
function awaken(s, rng) {
  for (const h of s.heroes) {
    if (!h.alive || h.decoy || !h.awaken?.length) continue;
    const locked = h.competences.map((_, i) => i).filter((i) => !h.unlocked.includes(i)).reverse();
    for (const index of locked) { const n = tryAct(s, { type: 'AWAKEN', heroId: h.id, index }, rng); if (n) { s = n; break; } }
  }
  return s;
}

/** Échange d'orbes : élite, sinon +ATT pour l'équipe, sinon +1 PE. */
function spendOrbs(s, team, rng) {
  for (let k = 0; k < 4; k++) {
    const o = orbOffers(s, team);
    let a = null;
    if (o.elite) a = { type: 'SPEND_ORBS', offer: 'elite' };
    else if (o.bonus) a = { type: 'SPEND_ORBS', offer: 'bonus', stat: 'ATT' };
    else if (o.pe) a = { type: 'SPEND_ORBS', offer: 'pe' };
    const n = a && tryAct(s, a, rng);
    if (!n) return s;
    s = n;
  }
  return s;
}

/** Choix du héros à activer : on joue l'activation de chacun sur une copie et on garde le meilleur. */
function pickHero(s, team, rng) {
  const cands = activatable(s);
  if (cands.length <= 1) return cands[0]?.id;
  let best = null;
  for (const h of cands) {
    const st = tryAct(s, { type: 'ACTIVATE', heroId: h.id }, rng);
    if (!st) continue;
    const end = playActivation(st, team, rngFrom(Math.floor(rng() * 1e9)));
    const v = evaluate(end, team);
    if (!best || v > best.v) best = { id: h.id, v };
  }
  return best?.id ?? cands[0].id;
}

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
