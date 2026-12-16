/**
 * Hexapoda : l'Insecti-cycle, passif d'armée. Une roue de cinq crans (la métamorphose de l'insecte) qui avance d'un
 * cran à chaque tour de jeu, pour tous les Hexapoda en vie de l'équipe. Inspirée de la roue de Nurgle.
 *
 *  s.insecti  { [team]: { order, pos, at, next, shifted } } : l'ordre des cinq crans pour la partie (index dans
 *             INSECTI), la place du tour en cours dans cet ordre (`at` : son cran), la place choisie pour le tour
 *             suivant (null : l'avance normale), et le tour où le changement de cycle (une fois par partie) a servi.
 *  h.cycle    l'id du cran que le héros vit ce tour de jeu (repère des effets et de ses états à l'écran).
 *
 * Le tirage (avant la pose des héros) donne le cran du tour 1 parmi les quatre premiers ; les quatre tournent dans
 * l'ordre à partir de lui, et l'Essaimage vient toujours en cinquième (tours 5 et 10). Une fois par partie, à la fin d'un tour
 * (fenêtre de fin de tour, avant que le tour suivant commence), le joueur peut avancer ou reculer d'un cran le cran
 * annoncé pour le tour suivant. Reculer garde le cran du tour qui se termine : impossible depuis l'Essaimage.
 */
import { diagDistance } from './grid.js';
import { log, emit } from './core.js';

export const isHexapoda = (h) => h?.faction === 'hexapoda';

// `fort` : la partie de l'effet affichée en gras.
export const INSECTI = [
  { id: 'couvee', nom: 'Couvée', effet: '+1D DEF pour chaque Hexapoda au contact d\'un autre Hexapoda', fort: '+1D DEF' },
  { id: 'voracite', nom: 'Voracité', effet: 'l\'Essaim compte dès qu\'un autre Hexapoda est à 2 cases de la cible', fort: 'à 2 cases' },
  { id: 'mue', nom: 'Mue', effet: 'chaque Hexapoda perd ses états au début du tour et n\'en reçoit aucun jusqu\'à la fin du tour', fort: 'perd ses états' },
  { id: 'envol', nom: 'Envol', effet: '+2 MOUV et désengagement gratuit pour chaque Hexapoda', fort: '+2 MOUV' },
  { id: 'essaimage', nom: 'Essaimage', effet: 'l\'Essaim donne aussi +1 DMG et le critique sur 5+', fort: '+1 DMG' },
];
export const INSECTI_START = ['couvee', 'voracite', 'mue', 'envol'];
export const ENVOL_MOUV = 2;
export const COUVEE_DEF = 1;
export const VORACITE_RANGE = 2;

/** L'effet d'un cran, majuscule en tête, coupé autour de sa partie en gras : [avant, gras, après]. */
export function insectiParts(c) {
  const t = c.effet[0].toUpperCase() + c.effet.slice(1), i = t.toLowerCase().indexOf(c.fort.toLowerCase());
  return i < 0 ? [t, '', ''] : [t.slice(0, i), t.slice(i, i + c.fort.length), t.slice(i + c.fort.length)];
}

export const hasHexapoda = (s, team) => s.heroes.some((h) => isHexapoda(h) && !h.minion && !h.decoy && (!team || h.team === team));
const step = (i, d) => (i + d + INSECTI.length) % INSECTI.length;
const ESSAIMAGE = INSECTI.findIndex((c) => c.id === 'essaimage');
/** L'ordre de la partie : les quatre premiers crans à partir de `start`, puis l'Essaimage. */
export const insectiOrder = (start) => [0, 1, 2, 3].map((k) => (start + k) % 4).concat(ESSAIMAGE);

/** Cran du tour en cours pour l'équipe (objet de INSECTI), ou null sans Hexapoda. */
export function insectiOf(s, team) {
  const w = s.insecti?.[team];
  return w ? INSECTI[w.at] : null;
}
/** Cran annoncé pour le tour suivant (avance normale, ou celui choisi), ou null. */
export function insectiNext(s, team) {
  const w = s.insecti?.[team];
  return w ? INSECTI[w.order[w.next ?? step(w.pos, 1)]] : null;
}

/**
 * Le changement de cycle possible pour l'équipe à cet instant : { back, forward } (crans visés, null si interdit),
 * ou null s'il n'est pas possible (déjà utilisé, pas en fin de tour, dernier tour, plus d'Hexapoda debout).
 */
export function insectiShiftOptions(s, team, lastTdj) {
  const w = s.insecti?.[team];
  if (!w || w.shifted || s.phase !== 'CLEANUP' || s.tdj >= lastTdj || s.cleanupReady?.[team]) return null;
  if (!s.heroes.some((h) => h.team === team && h.alive && isHexapoda(h) && !h.minion && !h.decoy)) return null;
  const base = step(w.pos, 1);
  const back = w.order[step(base, -1)], forward = w.order[step(base, 1)];
  return {
    // Reculer, c'est revivre le cran du tour qui se termine : jamais l'Essaimage une seconde fois.
    back: back === ESSAIMAGE ? null : INSECTI[back],
    forward: INSECTI[forward],
    normal: INSECTI[w.order[base]],
  };
}

/** Le changement de cycle (une fois par partie) : `dir` -1 recule, +1 avance le cran annoncé pour le tour suivant. */
export function shiftInsecti(s, team, dir, lastTdj, fail) {
  const opts = insectiShiftOptions(s, team, lastTdj);
  if (!opts) fail('Le changement de cycle n\'est pas possible maintenant.');
  const target = dir < 0 ? opts.back : opts.forward;
  if (!target) fail('Impossible de revenir sur l\'Essaimage.');
  const w = s.insecti[team];
  w.next = w.order.indexOf(INSECTI.findIndex((c) => c.id === target.id));
  w.shifted = s.tdj;
  w.dir = dir;
  emit(s, { type: 'insectiShift', team, cycle: target.id, dir });
  log(s, `Insecti-cycle : le joueur ${team} ${dir < 0 ? 'recule' : 'avance'} la roue, le tour suivant sera ${target.nom}.`, 'skill');
}

/**
 * Tirage de la roue, avant la pose des héros (les deux joueurs connaissent le cran du tour 1 en plaçant) : un cran au
 * hasard parmi les quatre premiers. Ses effets partent au début du tour 1 (startTdj), ou tout de suite si la partie
 * est déjà en combat.
 */
export function initInsecti(s, rng) {
  s.insecti = {};
  for (const team of ['A', 'B']) {
    if (!hasHexapoda(s, team)) continue;
    const id = INSECTI_START[Math.floor(rng() * INSECTI_START.length)];
    const order = insectiOrder(INSECTI.findIndex((c) => c.id === id));
    s.insecti[team] = { order, pos: 0, at: order[0], next: null, shifted: false };
    log(s, `Insecti-cycle (joueur ${team}) : la roue tourne et s'arrête sur ${INSECTI.find((c) => c.id === id).nom}.`, 'info');
    emit(s, { type: 'insectiDraw', team, cycle: id });
  }
  if (s.phase === 'BATTLE') applyInsecti(s);
}

/** Début d'un tour de jeu (à partir du deuxième) : la roue avance d'un cran, ou va au cran choisi. */
export function advanceInsecti(s) {
  for (const w of Object.values(s.insecti ?? {})) {
    w.pos = w.next ?? step(w.pos, 1);
    w.at = w.order[w.pos];
    w.next = null;
  }
  applyInsecti(s);
}

/** Effets du cran au début du tour de jeu, pour chaque Hexapoda en vie. */
export function applyInsecti(s) {
  for (const h of s.heroes) delete h.cycle;
  for (const team of Object.keys(s.insecti ?? {})) {
    const c = insectiOf(s, team);
    log(s, `Insecti-cycle (joueur ${team}) : ${c.nom}, ${c.effet}.`, 'info');
    emit(s, { type: 'insecti', team, cycle: c.id });
    for (const h of s.heroes) {
      if (h.team !== team || !h.alive || !isHexapoda(h) || h.minion || h.decoy) continue;
      h.cycle = c.id;
      if (c.id === 'envol') h.mods.push({ stat: 'MOUV', v: ENVOL_MOUV, until: 'tdj', src: c.nom });
      if (c.id === 'mue' && h.conditions.length) {
        const gone = h.conditions.map((x) => x.nom).join(', ');
        h.conditions = [];
        emit(s, { type: 'text', heroId: h.id, text: 'Mue' });
        log(s, `${h.nom} : Mue, il est libéré de : ${gone}.`, 'heal', { heroId: h.id });
      }
    }
  }
}

/** Couvée : +1D DEF pour `t`, Hexapoda au contact d'un autre Hexapoda de son équipe. */
export const couveeDie = (s, t) => (t.cycle === 'couvee' && s.heroes.some((a) => a.id !== t.id && a.team === t.team && a.alive
  && a.placed && isHexapoda(a) && !a.decoy && diagDistance(a, t) <= 1) ? COUVEE_DEF : 0);
/** Voracité : portée de l'Essaim (le second Hexapoda autour de la cible). */
export const swarmRange = (h) => (h.cycle === 'voracite' ? VORACITE_RANGE : 1);
