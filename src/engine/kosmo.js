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
import { hasPassive, addCondition, addMod, damage, healHero, log, emit } from './core.js';

export const isKosmo = (h) => h?.faction === 'kosmo';
const cheb = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

/** Les quatre phases de la lune, une par tour de jeu, dans l'ordre. */
export const MOON = [
  { id: 'nouvelle', nom: 'Nouvelle lune', effet: 'un Kosmo ne peut pas être visé à plus de 4 cases' },
  { id: 'croissante', nom: 'Lune croissante', effet: 'poser son étoile ne coûte pas de PE' },
  { id: 'pleine', nom: 'Pleine lune', effet: '+1D aux tirs et à la magie d\'un Kosmo sur une étoile ou à côté' },
  { id: 'decroissante', nom: 'Lune décroissante', effet: 'un Kosmo qui commence son activation à côté d\'une étoile récupère 1 PV' },
];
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
 * Malus des étoiles : chaque étoile a le sien, selon son héros. Un ennemi qui croise un trait subit les malus des
 * deux étoiles qui le portent. Les malus de caractéristique tiennent jusqu'à la fin du tour de jeu suivant.
 */
const curseMod = (stats, src) => (s, t) => stats.forEach((stat) => addMod(s, t, { stat, v: -1, until: 'tdj+1', src }));
export const STAR_CURSE = {
  Vega: { nom: 'Ébloui', effet: '−1D de défense', apply: curseMod(['DEF'], 'Ébloui') },
  Altaïr: { nom: 'Décharge', effet: '−1 PV', apply: (s, t, rng, owner) => damage(s, t, 1, 0, owner) },
  Rigel: { nom: 'Pesanteur', effet: '−1 de mouvement', apply: curseMod(['MOUV'], 'Pesanteur') },
  Sirius: { nom: 'Brûlure', effet: 'Brûlure', apply: (s, t, rng) => addCondition(s, t, 'Brûlure', undefined, rng) },
  Mira: { nom: 'Engourdi', effet: '−1D d\'attaque (corps à corps, tir et magie)', apply: (s, t) => curseMod(['ATT', 'TIR', 'SORT'].filter((k) => (t.stats[k] ?? 0) > 0), 'Engourdi')(s, t) },
  Deneb: { nom: 'Saignement', effet: 'Saignement', apply: (s, t, rng) => addCondition(s, t, 'Saignement', undefined, rng) },
  Algol: { nom: 'Aveuglement', effet: 'Aveuglement', apply: (s, t, rng) => addCondition(s, t, 'Aveuglement', undefined, rng) },
};

/**
 * `mover` vient de se déplacer par `path` : pour chaque trait ennemi croisé, les malus de ses deux étoiles, et 1 PV
 * rendu à chacun des deux héros qui les ont posées. Par tour de jeu, un même trait ne joue qu'une fois sur un héros,
 * et le malus d'une même étoile aussi (deux traits partis de la même étoile ne le doublent pas).
 */
export function crossTraits(s, mover, path, rng) {
  if (!mover.alive || mover.decoy || !path?.length) return;
  const foe = mover.team === 'A' ? 'B' : 'A', keys = new Set(path.map((c) => key(c.x, c.y)));
  if (mover.crossed?.tdj !== s.tdj) mover.crossed = { tdj: s.tdj, links: [], stars: [] };
  for (const l of starLinks(s, foe)) {
    const id = `${l.a.id}|${l.b.id}`;
    if (!mover.alive) return;
    if (mover.crossed.links.includes(id) || !l.cells.some((c) => keys.has(key(c.x, c.y)))) continue;
    mover.crossed.links.push(id);
    const hits = [];
    for (const star of [l.a, l.b]) {
      const owner = s.heroes.find((h) => h.id === star.owner), curse = STAR_CURSE[star.nom];
      if (owner?.alive) healHero(s, owner, 1);
      if (!curse || mover.crossed.stars.includes(star.id) || !mover.alive) continue;
      mover.crossed.stars.push(star.id);
      curse.apply(s, mover, rng, owner);
      hits.push(curse.nom);
    }
    emit(s, { type: 'text', heroId: mover.id, text: hits.length ? hits.join(' · ') : 'Trait croisé' });
    log(s, `${mover.nom} croise le trait ${l.a.nom}–${l.b.nom}${hits.length ? ` : ${hits.join(', ')}` : ''}. ${l.a.nom} et ${l.b.nom} regagnent 1 PV.`, 'attack', { heroId: mover.id });
  }
}
