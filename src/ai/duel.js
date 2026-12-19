/**
 * Partie contre l'IA : ce que l'IA joue, un geste à la fois, pour que l'écran le montre (src/components/Arena.jsx,
 * prop `ai`). Le cerveau est celui du simulateur (src/ai/brain.js).
 *
 * `aiStep(state, team, level)` rend les actions à jouer maintenant, ou null quand ce n'est pas à l'IA d'agir : tour
 * de l'adversaire, événement d'arène à annoncer (bison, tempête…), fin de tour à valider par le joueur.
 */
import { activatable, getHero, offeringDue, orbOffers, placementCells, teamHeroes, LAST_TDJ, OFFERING_BLOOD } from '../engine/game.js';
import { CONDITIONS } from '../engine/core.js';
import { diagDistance } from '../engine/grid.js';
import { insectiShiftOptions, isHexapoda } from '../engine/hexapoda.js';
import { awakenOptions } from '../engine/ranks.js';
import { setLevel, pickHero, activationStep, tryAct, featherAnswer } from './brain.js';
import { draftPick, factionPick } from './draft.js';

export { LEVELS } from './brain.js';

/** Noms affichés des niveaux. */
export const LEVEL_LABEL = { facile: 'Facile', normal: 'Normal', difficile: 'Difficile' };

/** Héros (de la partie ou de HerosData) qui attaque de loin. */
const isRanged = (h) => (h.stats?.DIST ?? 0) >= 3;

/**
 * Placement : les héros de contact devant (vers le centre du plateau), ceux qui tirent ou lancent des sorts derrière.
 * Un peu de hasard parmi les meilleures cases, pour ne pas se placer toujours pareil.
 */
function placeAction(s, team, rng) {
  const h = teamHeroes(s, team).find((x) => !x.placed && !x.decoy);
  const cells = placementCells(s, team);
  if (!h || !cells.length) return null;
  const cx = (s.map.width - 1) / 2, cy = (s.map.height - 1) / 2;
  const toCenter = (c) => Math.abs(c.x - cx) + Math.abs(c.y - cy);
  const ranged = isRanged(h);
  const sorted = [...cells].sort((a, b) => (ranged ? toCenter(b) - toCenter(a) : toCenter(a) - toCenter(b)));
  const c = sorted[Math.floor(rng() * Math.min(3, sorted.length))];
  return { type: 'PLACE', heroId: h.id, x: c.x, y: c.y };
}

/** Éveil : la compétence verrouillée du rang le plus haut que le héros peut prendre. */
function awakenAction(s, team) {
  for (const h of teamHeroes(s, team)) {
    if (!h.alive || h.decoy || h.minion) continue;
    const opts = awakenOptions(h);
    if (opts.length) return { type: 'AWAKEN', heroId: h.id, index: [...opts].sort((x, y) => y.rank - x.rank)[0].index };
  }
  return null;
}

/** Orbes : l'élite d'abord, sinon +ATT pour l'équipe, sinon +1 PE. */
function orbAction(s, team) {
  const o = orbOffers(s, team);
  if (o.elite) return { type: 'SPEND_ORBS', offer: 'elite' };
  if (o.bonus) return { type: 'SPEND_ORBS', offer: 'bonus', stat: 'ATT' };
  if (o.pe) return { type: 'SPEND_ORBS', offer: 'pe' };
  return null;
}

/** Fin de tour : retire les malus de ses héros tant qu'il reste des PE (la fin du tour reste au joueur). */
function cleanseAction(s, team) {
  if (s.pe[team] < 1) return null;
  for (const h of teamHeroes(s, team)) {
    if (!h.alive || h.decoy || h.minion) continue;
    const c = h.conditions.find((x) => CONDITIONS[x.nom]?.removable);
    if (c) return { type: 'CLEANSE', heroId: h.id, condition: c.nom };
  }
  return null;
}

/**
 * Insecti-cycle : valeur d'un cran pour le tour qui vient, selon la partie. Essaimage et Voracité valent surtout au
 * contact ; la Mue vaut ses états à purger ; l'Envol vaut la distance à couvrir ; la Couvée, les insectes groupés.
 */
function cycleValue(s, team, id) {
  const mine = teamHeroes(s, team).filter((h) => h.alive && h.placed && isHexapoda(h) && !h.minion && !h.decoy);
  const foes = teamHeroes(s, team === 'A' ? 'B' : 'A').filter((h) => h.alive && h.placed && !h.decoy);
  if (!mine.length) return 0;
  const near = (h) => Math.min(99, ...foes.map((f) => diagDistance(h, f)));
  const close = mine.filter((h) => near(h) <= 3).length / mine.length;
  const conds = mine.reduce((n, h) => n + h.conditions.length, 0);
  const grouped = mine.filter((h) => mine.some((o) => o !== h && diagDistance(o, h) <= 1)).length / mine.length;
  switch (id) {
    case 'essaimage': return 1 + 2.5 * close;
    case 'voracite': return 0.8 + 1.6 * close;
    case 'mue': return 0.4 + 0.9 * conds;
    case 'envol': return 0.6 + 1.4 * (1 - close);
    case 'couvee': return 0.6 + 1.2 * grouped;
    default: return 0;
  }
}

/** Fin de tour : l'IA change le cran du tour suivant quand l'autre choix vaut nettement mieux (ou au dernier moment). */
export function insectiAction(s, team) {
  const o = insectiShiftOptions(s, team, LAST_TDJ);
  if (!o) return null;
  const base = cycleValue(s, team, o.normal.id);
  const best = [[-1, o.back], [1, o.forward]].filter(([, c]) => c)
    .map(([dir, c]) => ({ dir, gain: cycleValue(s, team, c.id) - base })).sort((a, b) => b.gain - a.gain)[0];
  const late = s.tdj >= LAST_TDJ - 2;
  if (best && (best.gain >= 1 || (late && best.gain > 0))) return { type: 'INSECTI_SHIFT', team, dir: best.dir };
  return null;
}

/**
 * Offrande au Soleil : son meilleur attaquant verse son sang (et gagne +1D) s'il en a de reste (8 PV ou plus) ; sinon
 * l'équipe donne 1 PE.
 */
function offerAction(s, team) {
  if (!offeringDue(s, team)) return null;
  const mine = teamHeroes(s, team).filter((h) => h.alive && !h.minion && !h.decoy);
  if (!mine.length) return null;
  const best = mine.reduce((a, b) => ((b.stats.ATT ?? 0) > (a.stats.ATT ?? 0) ? b : a));
  return best.pv >= 8 && best.pv > OFFERING_BLOOD ? { type: 'OFFER', team, heroId: best.id, kind: 'sang' } : { type: 'OFFER', team, kind: 'pe' };
}

/** Actions de l'IA pour l'état `s` (camp `team`), ou null si elle n'a rien à faire maintenant. */
export function aiStep(s, team, level = 'normal', rng = Math.random) {
  setLevel(level);
  if (s.phase === 'CHOOSE_FIRST' && s.currentPlayer === team) return [{ type: 'CHOOSE_FIRST', startFirst: true }];
  if (s.phase === 'PLACEMENT' && s.currentPlayer === team) { const a = placeAction(s, team, rng); return a ? [a] : null; }
  // Fin de tour : elle retire ses malus, puis valide (le tour ne se termine que quand les deux camps ont validé).
  if (s.phase === 'CLEANUP') {
    if (s.cleanupReady?.[team]) return null;
    return [offerAction(s, team) ?? cleanseAction(s, team) ?? insectiAction(s, team) ?? { type: 'READY_TDJ', team }];
  }
  // Pattes collantes : la question revient au camp de Shinzu, quel que soit le camp dont c'est le tour. L'IA répond
  // pour la sienne (même pendant le tour du joueur), et attend la réponse du joueur pour la sienne à lui.
  if (s.phase === 'BATTLE' && s.sticky) {
    return getHero(s, s.sticky.heroId)?.team === team ? [{ type: 'STICKY_FOLLOW', follow: true }] : null;
  }
  // Rempart de plumes (Kuntur) : de même, la réponse revient au camp de Kuntur.
  if (s.phase === 'BATTLE' && s.feather) return getHero(s, s.feather.heroId)?.team === team ? featherAnswer(s) : null;
  if (s.phase !== 'BATTLE' || s.currentPlayer !== team) return null;
  // Événements d'arène en attente : l'écran les annonce, et ils partent quand le joueur ferme l'annonce.
  if (s.bisonPending || s.herdPending || s.handsPending || s.hivePending || s.stormPending || s.tidePending || s.augurePending) return null;
  const awaken = awakenAction(s, team);
  if (awaken) return [awaken];
  if (!s.activeHeroId) {
    const orbs = orbAction(s, team);
    if (orbs) return [orbs];
    if (!activatable(s).length) return null;
    const id = pickHero(s, team, rng);
    return id ? [{ type: 'ACTIVATE', heroId: id }] : null;
  }
  if (getHero(s, s.activeHeroId)?.team !== team) return null;
  let steps = activationStep(s, team, rng);
  // Course ou désengagement d'abord, seuls : leurs dés changent les cases atteignables, la case se choisit après.
  if (steps.length > 1) steps = steps.slice(0, 1);
  // Garde-fou : un geste que les règles refuseraient (cas que le cerveau n'a pas prévu) termine l'activation, plutôt
  // que de bloquer la partie.
  let st = s;
  for (const a of steps) { st = tryAct(st, a, rng); if (!st) return [{ type: 'END_ACTIVATION' }]; }
  return steps;
}

/**
 * Choix des héros de l'IA (sélection avant la partie), selon son niveau (src/ai/draft.js) : au hasard en facile, un
 * bon trio en normal, le meilleur trio pour l'arène et l'adversaire en difficile.
 * `ctx` : { level, mapId, oppFaction, oppHeroes } ; sans niveau, l'ancien choix au hasard.
 */
export function aiDraftPick(free, chosen, ctx = {}, rng = Math.random) {
  if (typeof ctx === 'function') { rng = ctx; ctx = {}; }
  if (!ctx.level) {
    const want = chosen.some((h) => isRanged(h)) ? (chosen.some((h) => !isRanged(h)) ? null : false) : true;
    const fit = want === null ? free : free.filter((h) => isRanged(h) === want);
    const pool = fit.length ? fit : free;
    return pool[Math.floor(rng() * pool.length)];
  }
  return draftPick(free, chosen, { ...ctx, rng });
}

/** Faction de l'IA contre celle du joueur, selon son niveau. */
export function aiFactionPick(options, humanFaction, level, rng = Math.random) {
  return factionPick(options, humanFaction, { level, rng });
}
