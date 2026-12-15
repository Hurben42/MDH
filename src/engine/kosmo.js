/**
 * Kosmo, la faction du ciel étoilé : les étoiles posées sur le plateau (`s.stars`), les traits qui les relient et la
 * lune, passif d'armée. Voir docs/faction-kosmo.md.
 *
 *  s.stars          [{ id, x, y, owner (id du héros), team, nom (du héros), tdj }] : ne gênent ni le passage ni la vue
 *  s.lightWalls     [{ team, cells, until }] : traits changés en murs (Trait de lumière), infranchissables aux ennemis
 *  s.constellation  { [team]: dernier tour de jeu où les étoiles de l'équipe rayonnent } (Constellation)
 *  s.moonForced     tour de jeu passé de force en pleine lune (Pleine lune de Mira)
 */
import { key, inBounds, isObstacle } from './grid.js';
import { hasPassive, damage, log, emit } from './core.js';

export const isKosmo = (h) => h?.faction === 'kosmo';
const cheb = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

/** Les quatre phases de la lune, une par tour de jeu, dans l'ordre. */
// `fort` : la partie de l'effet affichée en gras (l'amélioration elle-même).
export const MOON = [
  { id: 'nouvelle', nom: 'Nouvelle lune', effet: 'un Kosmo ne peut pas être visé à plus de 4 cases', fort: 'à plus de 4 cases' },
  { id: 'croissante', nom: 'Lune croissante', effet: 'poser son étoile coûte 0 PE', fort: '0 PE' },
  { id: 'pleine', nom: 'Pleine lune', effet: '+1D aux tirs et à la magie d\'un Kosmo dans la zone de 3 × 3 d\'une étoile', fort: '+1D' },
  { id: 'decroissante', nom: 'Lune décroissante', effet: 'l\'armée des Kosmo a +1 PE pour ce tour de jeu', fort: '+1 PE' },
];
/** L'effet d'une phase, majuscule en tête, coupé autour de sa partie en gras : [avant, gras, après]. */
export function moonParts(m) {
  const t = m.effet[0].toUpperCase() + m.effet.slice(1), i = m.fort ? t.toLowerCase().indexOf(m.fort.toLowerCase()) : -1;
  return i < 0 ? [t, '', ''] : [t.slice(0, i), t.slice(i, i + m.fort.length), t.slice(i + m.fort.length)];
}
/** PE en plus pour l'armée des Kosmo pendant la lune décroissante. */
export const WANING_PE = 1;
/** Portée de la nouvelle lune : au-delà, un Kosmo ne peut pas être visé. */
export const NEW_MOON_RANGE = 4;

/** Une équipe (ou n'importe laquelle) aligne-t-elle un Kosmo ? */
export const hasKosmo = (s, team) => s.heroes.some((h) => isKosmo(h) && (!team || h.team === team));
/** Phase de la lune au tour de jeu `tdj` (celui en cours par défaut) ; null s'il n'y a aucun Kosmo dans la partie. */
export function moonOf(s, tdj = s.tdj) {
  if (!(tdj > 0) || !hasKosmo(s)) return null;
  return s.moonForced === tdj ? MOON[2] : MOON[(tdj - 1) % MOON.length];
}
export const moonIs = (s, id) => moonOf(s)?.id === id;
/** Nouvelle lune : `t`, un Kosmo ennemi de `h`, est-il trop loin pour être visé ? */
export const hiddenByNewMoon = (s, h, t) => isKosmo(t) && t.team !== h.team && moonIs(s, 'nouvelle') && cheb(h, t) > NEW_MOON_RANGE;

export const starsOf = (s, team) => (s.stars ?? []).filter((o) => o.team === team);
export const starAt = (s, x, y, team) => (s.stars ?? []).find((o) => o.x === x && o.y === y && (!team || o.team === team));
/** Le héros est-il sur une étoile de son équipe, ou à `r` cases d'elle (diagonales comprises) ? */
export const nearStar = (s, h, r = 1, team = h.team) => starsOf(s, team).some((o) => cheb(o, h) <= r);
/** Nombre d'étoiles que `h` peut avoir en jeu : deux pour Vega (Carte du ciel), une pour les autres. */
export const starLimit = (h) => (hasPassive(h, 'carteDuCiel') ? 2 : 1);

/** Cases d'un trait droit de `a` à `b`, les deux comprises (une case par pas, comme une ligne tracée sur une grille). */
function lineCells(a, b) {
  const n = cheb(a, b);
  if (!n) return [{ x: a.x, y: a.y }];
  return Array.from({ length: n + 1 }, (_, k) => ({ x: Math.round(a.x + ((b.x - a.x) * k) / n), y: Math.round(a.y + ((b.y - a.y) * k) / n) }));
}
/**
 * Les traits d'une équipe : [{ a, b, cells }], `cells` allant d'une étoile à l'autre, les deux comprises. Toutes les
 * étoiles d'une équipe sont reliées entre elles, sans condition d'alignement ni de distance : trois étoiles ferment
 * un triangle.
 */
export function starLinks(s, team) {
  const stars = starsOf(s, team), links = [];
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      if (cheb(stars[i], stars[j]) > 0) links.push({ a: stars[i], b: stars[j], cells: lineCells(stars[i], stars[j]) });
    }
  }
  return links;
}
/** Étoiles reliées à `star` par un trait. */
export const linkedStars = (s, star) => starLinks(s, star.team).filter((l) => l.a === star || l.b === star).map((l) => (l.a === star ? l.b : l.a));
/** Le trait de l'équipe qui passe par cette case, ou undefined. */
export const linkAt = (s, team, c) => starLinks(s, team).find((l) => l.cells.some((p) => p.x === c.x && p.y === c.y));
/** Abri : un Kosmo sur une étoile ou sur un trait de son équipe. */
export const sheltered = (s, h) => isKosmo(h) && (!!starAt(s, h.x, h.y, h.team) || !!linkAt(s, h.team, h));
/** Constellation : les étoiles de cette équipe rayonnent-elles ce tour de jeu ? */
export const shining = (s, team) => (s.constellation?.[team] ?? 0) >= s.tdj;

/** Dés de défense en plus (ou en moins) pour `t` : abri, Passeur, Constellation alliée ou ennemie. */
export function starDefense(s, t) {
  let n = 0;
  if (sheltered(s, t)) n += 1;
  if (t.ferried === s.tdj) n += 1;
  if (shining(s, t.team) && nearStar(s, t)) n += 1;
  const foe = t.team === 'A' ? 'B' : 'A';
  if (shining(s, foe) && nearStar(s, t, 1, foe)) n -= 1;
  return n;
}
/** Dés d'attaque en plus pour `h` : pleine lune (tir et magie d'un Kosmo près d'une étoile), Constellation. */
export function starAttack(s, h, kind) {
  let n = 0;
  if (kind === 'ranged' && isKosmo(h) && moonIs(s, 'pleine') && nearStar(s, h)) n += 1;
  if (shining(s, h.team) && nearStar(s, h)) n += 1;
  return n;
}

/** Cases des murs de lumière qui arrêtent ce héros (ceux de l'autre équipe). */
export const wallKeys = (s, team) => (s.lightWalls ?? []).filter((w) => w.team !== team && w.until >= s.tdj).flatMap((w) => w.cells.map((c) => key(c.x, c.y)));

/** Cases du carré de côté 2r+1 autour de `c`, dans la carte et hors décor. */
export const around = (s, c, r, { self = true } = {}) => {
  const cells = [];
  for (let x = c.x - r; x <= c.x + r; x++) {
    for (let y = c.y - r; y <= c.y + r; y++) {
      if ((self || x !== c.x || y !== c.y) && inBounds(s.map, x, y) && !isObstacle(s.map, x, y)) cells.push({ x, y });
    }
  }
  return cells;
};

/** Retire une étoile (éteinte, déplacée, effondrée). */
export function removeStar(s, star) {
  s.stars = (s.stars ?? []).filter((o) => o !== star && o.id !== star.id);
}
/** Les étoiles des héros hors de combat s'éteignent ; les murs et rayonnements passés sont oubliés. */
export function syncStars(s) {
  if (s.stars?.length) {
    const alive = new Set(s.heroes.filter((h) => h.alive).map((h) => h.id));
    if (s.stars.some((o) => !alive.has(o.owner))) s.stars = s.stars.filter((o) => alive.has(o.owner));
  }
  if (s.lightWalls?.length) s.lightWalls = s.lightWalls.filter((w) => w.until >= s.tdj);
}

/**
 * Le ciel d'une équipe : ses étoiles, communes à toute la faction (aucune n'a d'effet propre à son héros). Selon le
 * nombre d'étoiles en jeu, les alliés dans la zone gagnent un bonus et les ennemis y subissent le malus inverse :
 * une étoile, le mouvement ; deux, les dés de sort ; trois, les dés d'attaque (corps à corps et tir). Les paliers
 * s'ajoutent. La zone : le carré de 3 × 3 autour de chaque étoile, et une case de chaque côté de chaque trait.
 */
export const STAR_AURA = [
  { stars: 1, stats: ['MOUV'], nom: 'mouvement', bonus: '+1 MOUV', malus: '−1 MOUV' },
  { stars: 2, stats: ['SORT'], nom: 'sort', bonus: '+1D SORT', malus: '−1D SORT' },
  { stars: 3, stats: ['ATT'], nom: 'attaque', bonus: '+1D ATT', malus: '−1D ATT' },
];
export const STAR_AURA_NAME = 'Ciel étoilé';
/** Paliers atteints par une équipe, selon son nombre d'étoiles en jeu. */
export const starTiers = (s, team) => { const n = starsOf(s, team).length; return STAR_AURA.filter((t) => n >= t.stars); };
/** La case est-elle dans la zone des étoiles de cette équipe (3 × 3 autour d'une étoile, une case autour d'un trait) ? */
export function inStarZone(s, team, c) {
  if (starsOf(s, team).some((o) => cheb(o, c) <= 1)) return true;
  return starLinks(s, team).some((l) => l.cells.some((p) => cheb(p, c) <= 1));
}
/** Cases de la zone des étoiles d'une équipe, ou de celle que donneraient ces étoiles-là (`stars`, pour un aperçu). */
export function starZoneCells(s, team, stars = starsOf(s, team)) {
  const out = new Map(), add = (c) => { if (inBounds(s.map, c.x, c.y) && !isObstacle(s.map, c.x, c.y)) out.set(key(c.x, c.y), { x: c.x, y: c.y }); };
  const ring = (c) => { for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) add({ x: c.x + dx, y: c.y + dy }); };
  stars.forEach(ring);
  for (let i = 0; i < stars.length; i++) for (let j = i + 1; j < stars.length; j++) if (cheb(stars[i], stars[j]) > 0) lineCells(stars[i], stars[j]).forEach(ring);
  return [...out.values()];
}

/**
 * Pose sur chaque héros les bonus et malus du ciel étoilé qui valent là où il se tient (`m.starAura`), et retire
 * ceux qui ne valent plus. À rappeler après chaque action : la zone bouge avec les étoiles et les héros avec elle.
 */
export function syncStarAura(s) {
  for (const h of s.heroes) {
    const had = h.mods.some((m) => m.starAura);
    const want = [];
    if (h.alive && h.placed && !h.decoy && s.phase === 'BATTLE') {
      for (const team of ['A', 'B']) {
        const tiers = starTiers(s, team);
        if (!tiers.length || !inStarZone(s, team, h)) continue;
        const v = team === h.team ? 1 : -1;
        for (const t of tiers) for (const stat of t.stats) want.push({ stat, v, until: 'partie', src: STAR_AURA_NAME, starAura: true });
      }
    }
    if (!had && !want.length) continue;
    h.mods = [...h.mods.filter((m) => !m.starAura), ...want];
    const up = want.filter((m) => m.v > 0).length, down = want.filter((m) => m.v < 0).length;
    // Le nom du passif au-dessus du héros : en vert quand il entre dans le ciel de son camp, en rouge quand il en
    // sort ou qu'il entre dans celui de l'adversaire.
    if (h.alive && !!up !== !!h.starUp) emit(s, { type: 'text', heroId: h.id, text: STAR_AURA_NAME, tone: up ? 'gain' : 'loss' });
    if (h.alive && down && !h.starDown) emit(s, { type: 'text', heroId: h.id, text: `${STAR_AURA_NAME} adverse`, tone: 'loss' });
    if (up) h.starUp = starTiers(s, h.team).length; else delete h.starUp;
    if (down) h.starDown = starTiers(s, h.team === 'A' ? 'B' : 'A').length; else delete h.starDown;
  }
}

// --- Wezen, l'étoile effondrée : son étoile est un trou noir (`hole`), une étoile comme les autres pour l'armée ---

/** Trous noirs d'une équipe (l'étoile de Wezen). */
export const holesOf = (s, team) => starsOf(s, team).filter((o) => o.hole);
/** PV perdus par l'ennemi qui éteint un trou noir en s'arrêtant dessus. */
export const HOLE_SNUFF_DMG = 2;
/**
 * Horizon (Wezen) : dés perdus par le tir ou l'attaque de magie de `h` sur `t` quand la ligne qui les relie passe
 * par le carré de 3 × 3 d'un trou noir ennemi (tireur et cible compris : la lumière n'en sort pas mieux qu'elle n'y entre).
 */
export function horizonMalus(s, h, t) {
  const holes = holesOf(s, h.team === 'A' ? 'B' : 'A');
  if (!holes.length) return 0;
  return lineCells(h, t).some((c) => holes.some((o) => cheb(o, c) <= 1)) ? 1 : 0;
}
/** Lentille (Wezen) : le trou noir d'où les Kosmo de `team` peuvent mesurer leurs tirs ce tour de jeu, ou null. */
export const lensOf = (s, team) => ((s.lens?.[team] ?? 0) >= s.tdj ? holesOf(s, team)[0] ?? null : null);
/** Point de non-retour (Wezen) : le trou noir ennemi qui retient `h` (il est dans son carré de 3 × 3), ou null. */
export function heldByHole(s, h) {
  const foe = h.team === 'A' ? 'B' : 'A';
  if ((s.noReturn?.[foe] ?? 0) < s.tdj) return null;
  return holesOf(s, foe).find((o) => cheb(o, h) <= 1) ?? null;
}
/** PV perdus au début de son activation par l'ennemi retenu par un Point de non-retour. */
export const NO_RETURN_DMG = 1;

/** PV perdus par un ennemi qui franchit un trait, ou s'y arrête : une fois par tour de jeu. */
export const TRAIT_DMG = 1;
/**
 * `mover` vient de se déplacer par `path` (marche, course ou compétence) : si son chemin croise un trait ennemi, ou
 * s'y termine, il perd 1 PV, une seule fois par tour de jeu quel que soit le nombre de traits. Les Kosmo franchissent
 * les leurs sans rien subir ni rien gagner.
 */
export function crossTraits(s, mover, path) {
  if (!mover.alive || mover.decoy || !path?.length || mover.traitHit === s.tdj) return;
  const foe = mover.team === 'A' ? 'B' : 'A', keys = new Set([...path, mover].map((c) => key(c.x, c.y)));
  const l = starLinks(s, foe).find((o) => o.cells.some((c) => keys.has(key(c.x, c.y))));
  if (!l) return;
  mover.traitHit = s.tdj;
  emit(s, { type: 'text', heroId: mover.id, text: 'Trait franchi' });
  log(s, `${mover.nom} franchit le trait ${l.a.nom}–${l.b.nom} : −${TRAIT_DMG} PV.`, 'attack', { heroId: mover.id });
  damage(s, mover, TRAIT_DMG, 0, s.heroes.find((h) => h.id === l.a.owner && h.alive) ?? null);
}
