/**
 * Cerveau de l'IA : le bot du simulateur d'équilibrage (scripts/sim), utilisé aussi en partie contre l'IA.
 *
 * À chaque pas d'une activation, il essaie les actions possibles (sur une copie de l'état, en tirant les dés plusieurs
 * fois) et garde celle qui améliore le plus sa note de l'état : vie et armure des deux camps, héros hors de combat,
 * placement, score de la partie, et menaces (threat.js) : ce que chaque héros adverse pourra lui infliger à sa
 * prochaine activation, dégâts sûrs (exécutions, « -X PV ») compris. Avec de l'avance en fin de partie, il devient
 * prudent ; en retard, il prend des risques. Les déplacements sont jugés avec l'action qu'ils permettent ensuite.
 *
 * Les poids viennent de src/ai/params.json, réglés par l'entraînement (scripts/ia/train.mjs), un jeu par niveau.
 *
 * En partie, l'écran lui demande son prochain geste avec `aiStep` (src/ai/duel.js), un pas à la fois, pour le
 * montrer. Le simulateur, lui, joue des activations entières (`playActivation`).
 */
import {
  applyAction, getHero, moveOptions, meleeTargets, rangedTargets, healTargets, heroOptions,
  activatable, orbOffers, pickupOptions, stanceSkill,
  minionTargets, minionMoveCells,
  OMENS, augureSide, featherCells, breakableDunes,
} from '../engine/game.js';
import { skillDef, skillBlocker, skillTargets, moveTargetCells, drainAllyTargets, pendingBomb, bombReady, duneMoveCells } from '../engine/skills.js';
import { starLinks, isKosmo } from '../engine/kosmo.js';
import { CONDITIONS, effStat, attackDist, rangedStat, minionsOf } from '../engine/core.js';
import { diagDistance } from '../engine/grid.js';
import { scoreBoard, LAST_TDJ, openableCrates, cratesOf } from '../engine/game.js';
import { teamThreat, killChance } from './threat.js';
import PARAMS from './params.json' with { type: 'json' };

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

/**
 * Niveaux de l'IA. `samples` : tirages de dés pour juger une action ; `moves` : cases de destination examinées en
 * détail ; `lookahead` : le choix du héros à activer joue d'abord l'activation de chacun ; `blunder` : part des pas où
 * elle joue au hasard (parmi les actions permises) au lieu de la meilleure.
 */
/**
 * Poids de l'évaluation (src/ai/params.json, un jeu par niveau) :
 *  wScore  valeur d'un point de score (un KO en vaut 3) ;
 *  wThreat poids des menaces adverses sur ses héros ; wOpp, de ses propres menaces sur l'adversaire ;
 *  wNext   part d'une menace qui ne joue qu'au tour suivant (héros déjà activé) ;
 *  wLead   prudence avec de l'avance (et audace en retard), qui grandit vers la fin de la partie ;
 *  wPlace  poids du placement (approcher, garder sa portée) ;
 *  wPe     valeur d'un PE gardé tant qu'un allié doit encore jouer ce tour (sans elle, l'IA dépense ses PE dans le
 *          moindre petit bonus et prive ses alliés d'attaques).
 */
export const DEFAULT_WEIGHTS = { wScore: 0, wThreat: 0, wOpp: 0, wNext: 0.5, wLead: 0, wPlace: 1, wPe: 0 };
/** Bonus qui ne servent qu'à agir : inutiles sur un héros qui a déjà joué ce tour. */
const ACTING_STATS = new Set(['ATT', 'TIR', 'SORT', 'MOUV', 'DIST', 'CAC', 'CAC_MAX']);
export const LEVELS = Object.fromEntries(Object.entries(PARAMS.levels).map(([k, v]) => [k, { ...DEFAULT_WEIGHTS, ...v }]));
let cfg = LEVELS.difficile;
/** Règle le niveau des fonctions qui suivent (le simulateur joue en « difficile »). */
export function setLevel(level) { cfg = LEVELS[level] ?? LEVELS.difficile; }
/** Règle directement les poids (entraînement : chaque camp joue avec les siens). */
export function setWeights(w) { cfg = { ...DEFAULT_WEIGHTS, ...w }; }
export const currentWeights = () => cfg;

/** Valeur d'un héros encore debout : moitié pour être en vie, moitié selon sa vie (l'armure compte pour moitié). */
export function heroWorth(h) {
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

/**
 * Sanctuaire des augures : le présage à venir, selon où plane l'augure. Un bonus de son côté, ou un malus du côté
 * adverse, vaut d'autant plus que le cran est haut.
 */
function augureValue(s, team) {
  const a = s.augure;
  if (!a?.pos) return 0;
  const side = augureSide(a.pos), good = OMENS[a.omens[0]]?.bonus;
  return (good === (side === team) ? 1 : -1) * 0.06 * Math.abs(a.pos);
}

/** Pylônes encore allumés juste à côté d'une case. */
const pylonsNear = (s, c) => (s.augure?.awake ? s.map.augure.pylons.filter((p) => diagDistance(p, c) <= 1 && !s.augure.used.includes(`${p.x},${p.y}`)) : []);

/** Note de l'état pour l'équipe `team` (plus haut = mieux). */
/**
 * Kosmo : ce que valent les étoiles d'une équipe. Une étoile posée compte un peu, davantage près des ennemis (c'est là
 * que frappent Attraction, Effondrement, Implosion…) ; un trait entre deux étoiles aussi ; et un Kosmo sur une étoile
 * ou un trait (abrité), ou à côté d'une étoile, est mieux placé. Sans cette note, poser une étoile ne rapporte rien
 * à l'IA et elle n'en pose jamais.
 */
function starValue(s, team) {
  const stars = (s.stars ?? []).filter((o) => o.team === team);
  if (!stars.length) return 0;
  const foes = s.heroes.filter((e) => e.alive && e.placed && e.team !== team && !e.decoy);
  let v = 0;
  for (const o of stars) {
    const d = foes.length ? Math.min(...foes.map((e) => diagDistance(o, e))) : 9;
    v += 0.03 + 0.02 * Math.min(2, foes.filter((e) => diagDistance(o, e) <= 2).length) - 0.004 * Math.max(0, d - 3);
  }
  v += 0.02 * starLinks(s, team).length;
  for (const h of s.heroes) {
    if (h.team !== team || !h.alive || !h.placed || !isKosmo(h)) continue;
    if (h.starShelter) v += 0.03;
    else if (stars.some((o) => diagDistance(o, h) <= 1)) v += 0.015;
  }
  return v;
}

/** Valeur d'un objet de caisse porté (Hangar à vapeur), en fraction d'un héros. */
const ITEM_WORTH = 0.06;

/** Valeur d'une invocation en vie, en fraction d'un héros (qui vaut 1). */
const MINION_WORTH = 0.12;

export function evaluate(s, team) {
  if (s.phase === 'END') return s.winner === team ? 1000 : s.winner ? -1000 : 0;
  let v = 0;
  for (const h of s.heroes) {
    if (h.decoy) continue;
    const sign = h.team === team ? 1 : -1;
    // Invocation (revenants, goule, Charnier de Félix) : une fraction d'un héros, selon sa vie ; les siennes valent
    // un peu plus près de l'ennemi, là où elles frappent et gênent.
    if (h.minion) {
      if (!h.alive || !h.placed) continue;
      v += sign * MINION_WORTH * (0.5 + 0.5 * Math.min(1, h.pv / (h.stats.PV || 1)));
      if (sign > 0) {
        const foes = s.heroes.filter((e) => e.alive && e.placed && e.team !== h.team && !e.decoy && !e.minion);
        if (foes.length) v -= 0.006 * Math.max(0, Math.min(...foes.map((e) => diagDistance(h, e))) - 1);
      }
      continue;
    }
    v += sign * heroWorth(h);
    if (!h.alive) continue;
    // Hangar à vapeur : un objet de caisse porté vaut à peu près un bon bonus (sans quoi l'IA n'ouvre jamais de caisse).
    if (h.item) v += sign * ITEM_WORTH;
    // Placement : seulement le sien (approcher l'adversaire ne doit pas « aider » sa note à lui).
    if (sign > 0) v += cfg.wPlace * placeScore(s, h);
    // Malus subis : un peu de valeur pour l'adversaire.
    v -= sign * 0.03 * h.conditions.filter((c) => CONDITIONS[c.nom]).length;
    v -= sign * 0.02 * h.mods.filter((m) => m.v < 0).length;
    // Un bonus d'attaque ou de mouvement ne vaut que pour un héros qui doit encore agir ce tour.
    const done = h.activated && h.id !== s.activeHeroId;
    v += sign * 0.015 * h.mods.filter((m) => m.v > 0 && !(done && m.until === 'tdj' && ACTING_STATS.has(m.stat))).length;
  }
  v += 0.02 * ((s.orbs?.[team] ?? 0) - (s.orbs?.[team === 'A' ? 'B' : 'A'] ?? 0));
  v += augureValue(s, team);
  v += planValue(s, team);
  v += peValue(s, team);
  if (s.stars?.length) v += starValue(s, team) - starValue(s, team === 'A' ? 'B' : 'A');
  return v;
}

const OTHER_TEAM = { A: 'B', B: 'A' };

/**
 * Avance au score, et ce qu'elle change : prudence avec de l'avance, audace en retard, d'autant plus fort que la fin
 * approche. Rend { lead, risk } : `risk` multiplie le poids des menaces subies (et divise celui des siennes).
 */
export function riskOf(s, team) {
  if (!cfg.wLead) return { lead: 0, risk: 1 };
  const b = scoreBoard(s);
  const lead = b[team].total - b[OTHER_TEAM[team]].total;
  const urgency = Math.min(1, Math.max(0, (s.tdj ?? 1) / LAST_TDJ));
  const risk = Math.exp(cfg.wLead * Math.max(-9, Math.min(9, lead)) / 3 * urgency);
  return { lead, risk: Math.max(0.25, Math.min(4, risk)) };
}

/** Score, menaces subies et menaces exercées : ce que l'évaluation voit un tour à l'avance. */
function planValue(s, team) {
  let v = 0;
  if (cfg.wScore) {
    const b = scoreBoard(s);
    v += cfg.wScore * (b[team].total - b[OTHER_TEAM[team]].total);
  }
  if (cfg.wThreat || cfg.wOpp) {
    const { risk } = riskOf(s, team);
    if (cfg.wThreat) v -= cfg.wThreat * risk * teamThreat(s, OTHER_TEAM[team], team, cfg, heroWorth);
    if (cfg.wOpp) v += (cfg.wOpp / risk) * teamThreat(s, team, OTHER_TEAM[team], cfg, heroWorth);
  }
  return v;
}

/**
 * PE gardés : ils valent tant qu'un allié doit encore jouer ce tour (en fin de tour, ils sont perdus). L'IA ne lance
 * donc plus une compétence qui rapporte moins que les PE qu'elle coûte à ses alliés.
 */
function peValue(s, team) {
  if (!cfg.wPe || s.phase !== 'BATTLE') return 0;
  const left = s.heroes.filter((h) => h.team === team && h.alive && !h.activated && !h.decoy && !h.minion && h.id !== s.activeHeroId).length;
  if (!left) return 0;
  return cfg.wPe * Math.min(s.pe?.[team] ?? 0, 4 * left) * Math.min(1, left / 2 + 0.25);
}

/** Danger qui pèse sur `h` (0 à 1) : la plus forte chance qu'un ennemi le mette hors de combat à son activation. */
export function dangerOf(s, h) {
  let p = 0;
  for (const e of s.heroes) {
    if (e.team === h.team || !e.alive || !e.placed || e.decoy || e.minion) continue;
    p = Math.max(p, killChance(s, e, h, e.activated ? 10 : (s.pe?.[e.team] ?? 10)) * (e.activated ? cfg.wNext : 1));
  }
  return p;
}

/** Applique une action ; null si les règles la refusent. */
export function tryAct(s, action, rng) {
  try { return applyAction(s, action, rng); } catch (e) { if (e?.name === 'RuleError' || e?.constructor?.name === 'RuleError') return null; throw e; }
}

/** Note moyenne d'une action sur plusieurs tirages de dés (et l'état d'un des tirages, pour poursuivre). */
function judge(s, action, team, seedBase, n = cfg.samples) {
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
export function effectActions(s) {
  const h = getHero(s, s.activeHeroId);
  if (!h) return [];
  const acts = [];
  for (const t of meleeTargets(s)) acts.push({ type: 'MELEE', targetId: t.id });
  for (const t of rangedTargets(s)) acts.push({ type: 'RANGED', targetId: t.id });
  for (const t of healTargets(s)) if (t.pv < t.stats.PV) acts.push({ type: 'HEAL', targetId: t.id });
  h.competences.forEach((_, index) => {
    if (skillBlocker(s, h, index)) return;
    const def = skillDef(h, index);
    // Bombardement : tant qu'une bombe attend, pas de nouvelle zone (elle se largue par DROP_BOMB, plus bas).
    if (def?.bomb && pendingBomb(s, h)) return;
    if (!def || def.stance || def.pillage) return; // Pillage (Korso) : l'IA ne vole pas encore de compétence
    const variants = def.variants ? def.variants.map((_, i) => i) : [undefined];
    for (const variant of variants) {
      const vdef = skillDef(h, index, variant) ?? def;
      if (vdef.target === 'self' || !vdef.target) { acts.push({ type: 'USE_SKILL', index, variant }); continue; }
      let targets;
      try { targets = skillTargets(s, h, index, variant); } catch { continue; }
      if (!targets?.length) continue;
      if (typeof targets[0] === 'string' || targets[0]?.id) {
        for (const t of targets) {
          const targetId = typeof t === 'string' ? t : t.id;
          // Compétence en deux temps (Portail de Sirius…) : le héros, puis sa case d'arrivée.
          if (vdef.kosmo && vdef.moveTarget) {
            let cells = [];
            try { cells = moveTargetCells(s, h, index, targetId); } catch { /* rien */ }
            for (const c of usefulCells(s, cells, h).slice(0, 3)) acts.push({ type: 'USE_SKILL', index, variant, targetId, cell2: c });
          } else if (vdef.allyStrike) {
            // À la curée (Malkhor) : l'allié qui frappe est celui qui lance le plus de dés sur cette cible.
            const allyId = drainAllyTargets(s, h, index, targetId).map((id) => getHero(s, id))
              .sort((x, y) => Math.max(y.stats.ATT ?? 0, y.stats.TIR ?? 0, y.stats.SORT ?? 0) - Math.max(x.stats.ATT ?? 0, x.stats.TIR ?? 0, x.stats.SORT ?? 0))[0]?.id;
            if (allyId) acts.push({ type: 'USE_SKILL', index, variant, targetId, allyId });
          } else if (vdef.drainTo) {
            // Drain (Groum, Lirièn) : les PV vont à l'allié le plus entamé à portée.
            const allyId = drainAllyTargets(s, h, index).map((id) => getHero(s, id))
              .sort((x, y) => (x.pv - x.stats.PV) - (y.pv - y.stats.PV))[0]?.id;
            if (allyId) acts.push({ type: 'USE_SKILL', index, variant, targetId, allyId });
          } else acts.push({ type: 'USE_SKILL', index, variant, targetId });
        }
      } else {
        // Bac à sable (Séí) : chaque dune vers les cases utiles autour de lui.
        if (vdef.duneMove) {
          const to = usefulCells(s, duneMoveCells(s, h), h).slice(0, 4);
          for (const d of targets) for (const c of to) acts.push({ type: 'USE_SKILL', index, variant, cell: d, cell2: c });
          continue;
        }
        for (const c of usefulCells(s, targets, h)) {
          if (vdef.sprits) {
            const free = usefulCells(s, targets, h).filter((x) => x !== c);
            const sprits = [c, ...free].slice(0, vdef.sprits).map((x, i) => ({ x: x.x, y: x.y, kind: i % 2 ? 'air' : 'feu' }));
            if (sprits.length === vdef.sprits) acts.push({ type: 'USE_SKILL', index, variant, sprits });
          } else if (vdef.pits) {
            acts.push({ type: 'USE_SKILL', index, variant, cells: [c] });
            // Plusieurs cases d'un coup (Dune de Séí : deux dunes) : la case et sa voisine la plus utile.
            const other = vdef.pits > 1 && usefulCells(s, targets, h).find((x) => x !== c && (x.x !== c.x || x.y !== c.y));
            if (other) acts.push({ type: 'USE_SKILL', index, variant, cells: [c, other] });
          }
          else acts.push({ type: 'USE_SKILL', index, variant, cell: c });
        }
      }
    }
  });
  // Invocations du héros actif (Félix) : chacune frappe une fois par tour de jeu, et se replace une fois.
  for (const m of minionsOf(s, h)) {
    try {
      for (const t of minionTargets(s, m.id)) acts.push({ type: 'MINION_ATTACK', minionId: m.id, targetId: t.id });
      if (!minionTargets(s, m.id).length) for (const c of usefulCells(s, minionMoveCells(s, m.id), m).slice(0, 3)) acts.push({ type: 'MINION_MOVE', minionId: m.id, x: c.x, y: c.y });
    } catch { /* rien */ }
  }
  try { for (const p of pickupOptions(s)) acts.push({ type: 'PICKUP', x: p.x, y: p.y }); } catch { /* rien */ }
  // Hangar à vapeur : ouvrir une caisse de matériel au contact.
  try { for (const c of openableCrates(s, h)) acts.push({ type: 'OPEN_CRATE', x: c.x, y: c.y }); } catch { /* rien */ }
  // Héros imposant : casser une dune ennemie voisine.
  try { for (const d of breakableDunes(s)) acts.push({ type: 'BREAK_DUNE', x: d.x, y: d.y }); } catch { /* rien */ }
  for (const p of pylonsNear(s, h)) for (const dir of [-1, 1]) acts.push({ type: 'PYLON', x: p.x, y: p.y, dir });
  return acts;
}

/**
 * Meilleure action d'effet depuis l'état `s` : { a, v, s } ou null. Une compétence qui ne rapporte presque rien sur le
 * moment (Dédoublement, une préparation) est jugée avec la meilleure action qu'elle permet ensuite dans la même
 * activation : sans cela, l'IA ne la lancerait jamais.
 */
function bestEffect(s, team, seed, n = cfg.samples, depth = 0) {
  let best = null;
  const base = depth === 0 && cfg.wPe ? evaluate(s, team) : null;
  for (const a of effectActions(s)) {
    const j = judge(s, a, team, seed, n);
    if (!j) continue;
    let v = j.v;
    if (base != null && a.type === 'USE_SKILL' && Math.abs(j.v - base) < 0.005 && j.s.activeHeroId === s.activeHeroId) {
      // Dédoublement : le vrai corps se choisit avant toute autre action.
      let after = j.s;
      if (getHero(after, after.activeHeroId)?.doubleChoice) after = tryAct(after, { type: 'CHOOSE_REAL', swap: false }, rngFrom(seed)) ?? after;
      const next = bestEffect(after, team, seed + 5, 1, 1);
      if (next && next.v > v) v = next.v - 0.002;
    }
    if (!best || v > best.v) best = { a, v, s: j.s };
  }
  return best;
}

/** Cases de déplacement présélectionnées par une note rapide (placement + cibles à portée ensuite). */
function moveCandidates(s, h) {
  const cells = [...moveOptions(s).keys()].map((k) => { const [x, y] = k.split(',').map(Number); return { x, y }; });
  if (!cells.length) return [];
  const foes = s.heroes.filter((e) => e.alive && e.placed && e.team !== h.team && !e.decoy && !e.invisible);
  const reach = isRanged(h) ? Math.max(1, attackDist(s, h)) : effStat(h, 'CAC');
  const crates = h.item || h.crateTdj === s.tdj ? [] : cratesOf(s);
  const scored = cells.map((c) => {
    const ph = { ...h, x: c.x, y: c.y };
    let sc = placeScore(s, ph) * 10;
    const inReach = foes.filter((e) => diagDistance(c, e) <= reach);
    if (inReach.length) sc += 1 + Math.max(...inReach.map((e) => 1 - heroWorth(e)));
    if (isRanged(h) && foes.some((e) => diagDistance(c, e) <= 1)) sc -= 1;
    // Sanctuaire des augures : une case au pied d'un pylône allumé, pour tirer l'augure.
    if (pylonsNear(s, c).length) sc += 0.8;
    // Hangar à vapeur : une case au contact d'une caisse de matériel, pour l'ouvrir (s'il a les mains libres).
    if (!h.item && crates.some((o) => diagDistance(o, c) <= 1)) sc += 0.7;
    // Danger de la case : la chance d'y être mis hors de combat par un ennemi à sa prochaine activation.
    const danger = cfg.wThreat ? dangerOf(s, ph) : 0;
    sc -= 3 * cfg.wThreat * danger;
    return { c, sc: sc + Math.random() * 0.05, danger };
  }).sort((a, b) => b.sc - a.sc);
  const out = scored.slice(0, cfg.moves);
  // Toujours au moins une case de repli parmi les plus sûres, pour que la fuite soit jugée.
  if (cfg.wThreat) {
    const safe = [...scored].sort((a, b) => a.danger - b.danger || b.sc - a.sc).slice(0, 2);
    for (const x of safe) if (!out.includes(x)) out.push(x);
  }
  return out.map((x) => x.c);
}

/**
 * Prochain pas du héros actif : la liste d'actions à jouer (un déplacement peut être précédé d'une course ou d'un
 * désengagement), ou `[END_ACTIVATION]` quand rien ne vaut mieux que de s'arrêter. Choix imposés d'abord (suivre un
 * ennemi collant, vrai corps de Wyrn, fuite, posture).
 */
export function activationStep(s, team, rng) {
  if (s.sticky) return [{ type: 'STICKY_FOLLOW', follow: true }];
  if (s.feather) return featherAnswer(s);
  const h = getHero(s, s.activeHeroId);
  if (h.doubleChoice) return [{ type: 'CHOOSE_REAL', swap: rng() < 0.5 }];
  if (h.escape) {
    const seed = Math.floor(rng() * 1e9);
    const cells = [...(moveOptions(s).keys?.() ?? [])];
    let best = null;
    const opts = cells.map((k) => { const [x, y] = k.split(',').map(Number); return { type: 'ESCAPE_TO', x, y }; });
    for (const a of opts.slice(0, 20)) { const j = judge(s, a, team, seed, 1); if (j && (!best || j.v > best.v)) best = { a, v: j.v }; }
    return [best ? best.a : { type: 'END_ACTIVATION' }];
  }
  const opts = heroOptions(s);
  if (opts?.stancePending) {
    const variants = skillDef(h, stanceSkill(h)).variants;
    return [{ type: 'CHOOSE_STANCE', variant: Math.floor(rng() * variants.length) }];
  }
  // Bombardement (Zefyn) : il largue sa bombe dès que la zone tient plus d'ennemis que d'alliés (lui compris).
  if (bombReady(s, h)) {
    const zone = pendingBomb(s, h).cells;
    const inZone = s.heroes.filter((o) => o.alive && o.placed && zone.some((c) => c.x === o.x && c.y === o.y));
    const foes = inZone.filter((o) => o.team !== h.team).length;
    if (foes > inZone.length - foes) return [{ type: 'DROP_BOMB' }];
  }
  // Faute (niveau facile) : une action d'effet au hasard, ou s'arrêter là.
  if (cfg.blunder && rng() < cfg.blunder) {
    const acts = effectActions(s).filter((x) => tryAct(s, x, rngFrom(1)));
    return [acts.length && rng() < 0.7 ? acts[Math.floor(rng() * acts.length)] : { type: 'END_ACTIVATION' }];
  }
  const seed = Math.floor(rng() * 1e9);
  const base = evaluate(s, team);
  // Hangar à vapeur : une caisse au contact s'ouvre d'abord (l'objet sert ensuite, et un déplacement l'éloignerait).
  const crate = openableCrates(s, h)[0];
  if (crate && s.pe[team] >= 2) return [{ type: 'OPEN_CRATE', x: crate.x, y: crate.y }];
  let best = { a: { type: 'END_ACTIVATION' }, v: base };
  const eff = bestEffect(s, team, seed);
  if (eff && eff.v > best.v) best = eff;
  // Déplacements (marche, course, désengagement) : jugés avec la meilleure action d'effet qui suit.
  const movers = [];
  if (opts?.walk) movers.push([]);
  if (opts?.disengage) movers.push([{ type: 'DISENGAGE' }]);
  // Course : quand rien d'autre ne vaut, ou pour fuir un héros en danger.
  if (opts?.run && (!eff || (cfg.wThreat && dangerOf(s, h) > 0.35))) movers.push([{ type: 'START_RUN' }]);
  for (const pre of movers) {
    let st = s;
    for (const a of pre) { st = tryAct(st, a, rngFrom(seed)); if (!st) break; }
    if (!st) continue;
    for (const c of moveCandidates(st, getHero(st, st.activeHeroId))) {
      const moved = tryAct(st, { type: 'MOVE', x: c.x, y: c.y }, rngFrom(seed + 1));
      if (!moved) continue;
      const follow = moved.activeHeroId ? bestEffect(moved, team, seed + 3, Math.min(2, cfg.samples)) : null;
      const v = Math.max(evaluate(moved, team), follow?.v ?? -Infinity) - 0.001 * pre.length;
      if (v > best.v + 0.001) best = { a: { type: 'MOVE', x: c.x, y: c.y }, pre, v };
    }
  }
  return [...(best.pre ?? []), best.a];
}

/** Une activation complète du héros actif, pas à pas (simulateur, et choix du héros à activer). */
export function playActivation(s, team, rng) {
  for (let step = 0; step < 14; step++) {
    if (s.phase !== 'BATTLE' || !s.activeHeroId) return s;
    const actions = activationStep(s, team, rng);
    let next = s;
    for (const a of actions) { next = tryAct(next, a, rng); if (!next) break; }
    if (!next) return tryAct(s, { type: 'END_ACTIVATION' }, rng) ?? s;
    s = next;
    s.log = [];
    if (actions.at(-1).type === 'END_ACTIVATION') return s;
  }
  return s.activeHeroId ? (tryAct(s, { type: 'END_ACTIVATION' }, rng) ?? s) : s;
}

/** Points d'éveil : éveille la compétence verrouillée du rang le plus haut possible. */
export function awaken(s, rng) {
  for (const h of s.heroes) {
    if (!h.alive || h.decoy || h.minion || !h.awaken?.length) continue;
    const locked = h.competences.map((_, i) => i).filter((i) => !h.unlocked.includes(i)).reverse();
    for (const index of locked) { const n = tryAct(s, { type: 'AWAKEN', heroId: h.id, index }, rng); if (n) { s = n; break; } }
  }
  return s;
}

/** Échange d'orbes : élite, sinon +ATT pour l'équipe, sinon +1 PE. */
export function spendOrbs(s, team, rng) {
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
export function pickHero(s, team, rng) {
  const cands = activatable(s);
  if (cands.length <= 1) return cands[0]?.id;
  // Sans anticipation (facile) : un héros au hasard.
  if (!cfg.lookahead) return cands[Math.floor(rng() * cands.length)].id;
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
 * Rempart de plumes : l'IA intercepte quand Kuntur a au moins autant de PV que l'allié visé, puis envoie l'allié sur
 * la case libre la plus éloignée des ennemis.
 */
export function featherAnswer(s) {
  const q = s.feather, g = getHero(s, q.heroId), t = getHero(s, q.allyId);
  if (!q.pick) return [{ type: 'FEATHER_ANSWER', intercept: !!g && !!t && g.pv >= t.pv }];
  const foes = s.heroes.filter((e) => e.alive && e.placed && e.team !== t.team);
  const far = (c) => Math.min(...foes.map((e) => Math.max(Math.abs(e.x - c.x), Math.abs(e.y - c.y))), 99);
  const best = featherCells(s, t).sort((a, b) => far(b) - far(a))[0];
  return [{ type: 'FEATHER_TO', x: best.x, y: best.y }];
}
