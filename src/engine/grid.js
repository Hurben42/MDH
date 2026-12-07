/**
 * Grille de combat : distances, déplacements et ligne de vue.
 * 1 pouce des règles = 1 case. Déplacements et portées en distance de
 * Manhattan (4 directions), comme dans les tactiques iso au tour par tour.
 * Les portées de tir, de soin et de sort comptent aussi les diagonales : `diagDistance`.
 */

export const key = (x, y) => `${x},${y}`;
export const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export const distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
/** Distance de tir et de sort : les 8 cases autour sont à 1 (diagonales comprises). */
export const diagDistance = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
export const inBounds = (map, x, y) => x >= 0 && y >= 0 && x < map.width && y < map.height;
/** Case où l'on ne peut pas se tenir : décor, ou portail (on le prend depuis une case voisine). */
// Portails et bases de bannière : on ne s'y tient jamais (on les prend ou on ramasse depuis une case voisine).
export const isObstacle = (map, x, y) => map.obstacles.some((o) => o.x === x && o.y === y)
  || !!map.portals?.some((p) => p.x === x && p.y === y)
  || !!map.bases?.some((b) => b.x === x && b.y === y);

/**
 * Cases atteignables depuis `start` en au plus `maxDist` pas.
 * `blocked` : Set de clés "x,y" infranchissables (décor + héros).
 * Renvoie une Map clé -> { x, y, dist, prev } (sans la case de départ).
 */
export function reachableCells(map, start, maxDist, blocked) {
  const result = new Map();
  if (maxDist <= 0) return result;
  const seen = new Map([[key(start.x, start.y), { ...start, dist: 0, prev: null }]]);
  const queue = [seen.get(key(start.x, start.y))];
  while (queue.length) {
    const cur = queue.shift();
    if (cur.dist >= maxDist) continue;
    for (const [dx, dy] of DIRS) {
      const x = cur.x + dx, y = cur.y + dy, k = key(x, y);
      if (!inBounds(map, x, y) || blocked.has(k) || seen.has(k)) continue;
      const node = { x, y, dist: cur.dist + 1, prev: key(cur.x, cur.y) };
      seen.set(k, node);
      result.set(k, node);
      queue.push(node);
    }
  }
  return result;
}

/** Reconstruit le chemin (départ exclu) vers (x, y) depuis le résultat de reachableCells. */
export function pathTo(reach, x, y) {
  const path = [];
  let node = reach.get(key(x, y));
  while (node) {
    path.unshift({ x: node.x, y: node.y });
    node = reach.get(node.prev);
  }
  return path;
}

/**
 * Chemin le plus sûr de `start` à `target` en au plus `maxDist` pas : celui qui traverse le moins de cases de
 * `danger` (Set de clés, ex. pièges ennemis), puis le plus court. Programmation dynamique par nombre de pas, donc
 * un détour est accepté tant qu'il tient dans le mouvement. À égalité, on préfère le tracé qui tourne le moins. Renvoie la liste des cases (départ exclu), vide si inaccessible.
 */
export function safestPath(map, start, target, maxDist, blocked, danger = new Set()) {
  const tk = key(target.x, target.y);
  if (blocked.has(tk) || !inBounds(map, target.x, target.y) || maxDist <= 0) return [];
  // best : clé -> { cost, prev, turns } pour le pas courant ; on garde chaque couche pour remonter le chemin.
  const layers = [new Map([[key(start.x, start.y), { x: start.x, y: start.y, cost: 0, turns: 0, prev: null, dir: null }]])];
  let found = null;
  const better = (a, b) => !b || a.cost < b.cost || (a.cost === b.cost && a.turns < b.turns);
  for (let step = 1; step <= maxDist; step++) {
    const next = new Map();
    for (const [k, cur] of layers[step - 1]) {
      for (const [dx, dy] of DIRS) {
        const x = cur.x + dx, y = cur.y + dy, nk = key(x, y);
        if (!inBounds(map, x, y) || blocked.has(nk) || (x === start.x && y === start.y)) continue;
        const dir = `${dx},${dy}`;
        const node = { x, y, cost: cur.cost + (danger.has(nk) ? 1 : 0), turns: cur.turns + (cur.dir && cur.dir !== dir ? 1 : 0), prev: k, dir };
        if (better(node, next.get(nk))) next.set(nk, node);
      }
    }
    layers.push(next);
    const hit = next.get(tk);
    if (hit && (!found || hit.cost < found.node.cost)) found = { node: hit, step };
    if (found && found.node.cost === 0) break;
  }
  if (!found) return [];
  const path = [];
  let node = found.node;
  for (let step = found.step; step > 0; step--) {
    path.unshift({ x: node.x, y: node.y });
    node = layers[step - 1].get(node.prev);
  }
  return path;
}

/** Un chemin donné (départ exclu) est-il valable : pas orthogonaux, cases libres, au plus `maxDist` pas ? */
export function isValidPath(map, start, path, maxDist, blocked) {
  if (!Array.isArray(path) || !path.length || path.length > maxDist) return false;
  let prev = start;
  for (const c of path) {
    if (!inBounds(map, c.x, c.y) || blocked.has(key(c.x, c.y)) || distance(prev, c) !== 1) return false;
    prev = c;
  }
  return true;
}

/**
 * Ligne de vue entre deux centres de cases : bloquée si une case intermédiaire
 * est dans `blockers` (décor ou héros). Les cases de départ et d'arrivée ne bloquent pas.
 */
export function hasLineOfSight(from, to, blockers) {
  const dx = to.x - from.x, dy = to.y - from.y;
  const steps = Math.max(Math.abs(dx), Math.abs(dy)) * 4;
  // Quand la ligne passe exactement sur une frontière entre deux cases, elle n'est
  // bloquée que si les deux cases voisines le sont (ligne de vue « permissive »).
  const around = (v) => (Math.abs(v - Math.floor(v) - 0.5) < 1e-9 ? [Math.floor(v), Math.ceil(v)] : [Math.round(v)]);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const xs = around(from.x + dx * t), ys = around(from.y + dy * t);
    // Les cases de départ et d'arrivée ne bloquent jamais.
    const blocked = ({ cx, cy }) => !(cx === from.x && cy === from.y) && !(cx === to.x && cy === to.y)
      && blockers.has(key(cx, cy));
    if (xs.flatMap((cx) => ys.map((cy) => ({ cx, cy }))).every(blocked)) return false;
  }
  return true;
}
