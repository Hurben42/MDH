/**
 * Cartes de combat : une arène par faction, tirée au sort en début de partie.
 * Les zones de départ servent à la phase de placement. Le moteur ne connaît que la grille (`obstacles`) ;
 * l'habillage de chaque arène (sol, décors, tuiles animées, ambiance) est décrit dans src/ui/arenaThemes.js.
 *
 * Une arène : { id, nom, faction, width, height, obstacles, props, deploy, startZones, orbCells, bases?, portals? }
 *  - obstacles : toutes les cases infranchissables : { x, y, kind, low? }, `kind` étant le décor dessiné sur la
 *    case (statue, tipi, caisse…). Elles coupent aussi la ligne de vue, sauf le décor bas (`low`, voir LOW_KINDS) ;
 *  - props : les grands décors posés sur plusieurs cases : { x, y, size, kind } (coin arrière, côté en cases).
 *    Leurs cases figurent dans `obstacles` avec `part: true` (elles ne sont pas dessinées une à une) ;
 *  - deploy : la disposition de déploiement (voir DEPLOYMENTS), startZones : les cases de départ qui en découlent ;
 *  - orbCells : les cases à orbes, où des orbes apparaissent au début de chaque tour de jeu (voir game.js). Par
 *    défaut les quatre coins du plateau, sauf ceux qu'un décor occupe ;
 *  - bases : les bases de bannière, { x, y, team }, une par équipe (capture de bannière) ;
 *  - bridges : les cases de pont (aire des augures), du sol ordinaire pour le moteur ; le plateau les dessine en planches ;
 *  - portals : les portails, { id, x, y, to }, par paires (A et B, C et D), chacun en face de l'autre : le portail
 *    `id` mène au portail `to`, et inversement (voir game.js).
 */

const SIZE = 12;
/** Symétrique d'une case par rapport au centre du plateau : la zone du joueur 2 est le reflet de celle du joueur 1. */
const mirror = (c) => ({ ...c, x: SIZE - 1 - c.x, y: SIZE - 1 - c.y });
const both = (a) => ({ A: a, B: a.map(mirror) });
/**
 * Lit une disposition dessinée case par case : une chaîne par rangée (y = 0 en premier), un caractère par case en
 * partant du bord du joueur 1 (x = 0). `.` : hors zone ; `#` : case de départ ; `1`, `2`, `3` : case d'un poste
 * (`zone` 0, 1, 2), où un seul héros se place.
 */
const plan = (...rows) => rows.flatMap((row, y) => [...row].flatMap((ch, x) => {
  if (ch === '.') return [];
  return [ch === '#' ? { x, y } : { x, y, zone: Number(ch) - 1 }];
}));

/**
 * Dispositions de déploiement, dessinées vues de dessus : le bord du joueur 1 à gauche (x = 0, bord gauche du
 * plateau à l'écran), le camp adverse à droite. Le joueur 2 se place en face, sur le reflet de la zone. Chaque
 * disposition sert à deux arènes (le bord à trois), et aucune de ses cases ne tombe sur un décor de ces arènes.
 *  - bord   : une bande le long de son bord, élargie d'une case en haut et terminée en bas par un crochet vers
 *             le camp adverse ;
 *  - coins  : ses deux coins, 3 × 3 cases chacun, et un H couché au milieu de son bord ; il y répartit ses héros
 *             comme il veut ;
 *  - postes : trois postes, un seul héros par poste (`zone`) : un dans chaque coin de son bord (10 cases) et un au
 *             milieu (6 cases) ;
 */
export const DEPLOYMENTS = {
  bord: both(plan(
    '.....',
    '.....',
    '.....',
    '###..',
    '###..',
    '##...',
    '##...',
    '##...',
    '##...',
    '####.',
    '..##.',
    '.....',
  )),
  // ruche : le bord, sans la case du bas de la bande (une base de drapeau s'y trouve) ; propre à la Ruche d'ambre.
  ruche: both(plan(
    '.....',
    '.....',
    '.....',
    '###..',
    '###..',
    '##...',
    '##...',
    '##...',
    '##...',
    '.###.',
    '..##.',
    '.....',
  )),
  // mines : le coin bas de son bord, ajouré par les décors (statue, gisement) et les veines de mithril.
  mines: both(plan(
    '.....',
    '.....',
    '.....',
    '.....',
    '.....',
    '.....',
    '##...',
    '####.',
    '#.#.#',
    '##.##',
    '..#.#',
    '..###',
  )),
  coins: both(plan(
    '###..',
    '###..',
    '###..',
    '.....',
    '.....',
    '####.',
    '.#...',
    '####.',
    '.....',
    '###..',
    '###..',
    '###..',
  )),
  postes: both(plan(
    '111..',
    '111..',
    '11...',
    '11...',
    '.....',
    '.22..',
    '2222.',
    '.....',
    '.33..',
    '.33..',
    '333..',
    '333..',
  )),
};

/**
 * Décors bas : on ne les traverse pas, mais on voit et on tire par-dessus (ils ne coupent pas la ligne de vue des
 * tirs, des sorts, des soins ni des compétences). Les tas d'os de l'aire des augures, les souches noyées du marécage.
 */
export const LOW_KINDS = new Set(['ossements', 'souche', 'bison']);

/** Cases à orbes par défaut : les quatre coins du plateau, sauf ceux qu'un décor occupe. */
const cornerOrbCells = (obstacles) => [[0, 0], [SIZE - 1, 0], [0, SIZE - 1], [SIZE - 1, SIZE - 1]]
  .filter(([x, y]) => !obstacles.some((o) => o.x === x && o.y === y))
  .map(([x, y]) => ({ x, y }));

/**
 * Construit une arène. `half` : la moitié des obstacles, [x, y, kind] ; l'autre moitié est son symétrique par
 * rapport au centre du plateau, pour qu'aucun joueur ne soit avantagé. `big` : [x, y, kind, size], tels quels.
 * `deploy` : la disposition de déploiement (DEPLOYMENTS).
 */
function arena(id, nom, faction, deploy, half, big = []) {
  const obstacles = [];
  for (const [x, y, kind] of half) {
    const low = LOW_KINDS.has(kind) ? { low: true } : {};
    obstacles.push({ x, y, kind, ...low }, { x: SIZE - 1 - x, y: SIZE - 1 - y, kind, ...low });
  }
  const props = big.map(([x, y, kind, size]) => ({ x, y, kind, size }));
  for (const p of props) {
    for (let dx = 0; dx < p.size; dx++) for (let dy = 0; dy < p.size; dy++) obstacles.push({ x: p.x + dx, y: p.y + dy, kind: p.kind, part: true });
  }
  return { id, nom, faction, width: SIZE, height: SIZE, obstacles, props, deploy, startZones: DEPLOYMENTS[deploy], orbCells: cornerOrbCells(obstacles) };
}

// Chaque arène a son relief : de 4 bloquants épars (désert) à 8 (aire des augures), parfois regroupés en L ou en U
// pour former un abri ou un couloir. Et sa disposition de déploiement : bord (lave, désert, ossuaire), coins (clairière),
// postes (atelier, marécage) ; les mines, la ruche et l'aire des augures ont la leur.

/**
 * Aire des augures : le sommet d'une montagne sacrée au-dessus des nuages, 16 × 16. Cinq pitons de rocher reliés par
 * des ponts de cordes : un camp par joueur dans deux coins opposés, le piton central et son Grand nid (pont court de
 * 2 cases de large depuis chaque camp), et deux pitons des présages, chacun avec son orbe, reliés aux deux camps par
 * de longues passerelles de 3 cases de large. Entre eux, la mer de nuages : cases `void`, des obstacles qu'on ne
 * dessine pas (infranchissables, mais on voit et on tire par-dessus).
 * Dessinée vue de dessus, une chaîne par rangée (y = 0 en premier), le joueur 1 à gauche :
 *   `#` nuages · `.` rocher · `=` pont · `a` / `b` camp (case de départ) du joueur 1 / 2 · `A` / `B` sa bannière ·
 *   `O` orbe · `N` Grand nid (2 × 2) · `M` pierre levée · `o` tas d'os (bas : on voit par-dessus).
 * Le joueur 2 a le reflet de tout ce qu'a le joueur 1 (x, y) → (15 - x, 15 - y).
 */
export const AIRE_PLAN = [
  '...======bbbbbbB',
  '.O.======bbbbbbb',
  '...======bbbbMbb',
  '===######bbbbbbb',
  '===######==##===',
  '===##o.....##===',
  '===##......##===',
  '===##..NN..##===',
  '===##..NN..##===',
  '===##......##===',
  '===##.....o##===',
  '===##==######===',
  'aaaaaaa######===',
  'aaMaaaa======...',
  'aaaaaaa======.O.',
  'Aaaaaaa======...',
];
const AIRE_KINDS = { M: 'menhir', o: 'ossements', '#': 'vide' };
function aireDesAugures() {
  const N = AIRE_PLAN.length;
  const obstacles = [], bridges = [], orbCells = [], bases = [], startZones = { A: [], B: [] };
  AIRE_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = AIRE_KINDS[ch];
    if (ch === '#') obstacles.push({ x, y, kind, low: true, void: true });
    else if (kind) obstacles.push({ x, y, kind, ...(LOW_KINDS.has(kind) ? { low: true } : {}) });
    else if (ch === '=') bridges.push({ x, y });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (ch === 'A' || ch === 'B') bases.push({ x, y, team: ch });
  }));
  // Le Grand nid : un grand décor de 2 × 2 cases au centre.
  const props = [{ x: 7, y: 7, kind: 'nid', size: 2 }];
  for (const p of props) {
    for (let dx = 0; dx < p.size; dx++) for (let dy = 0; dy < p.size; dy++) obstacles.push({ x: p.x + dx, y: p.y + dy, kind: p.kind, part: true });
  }
  return {
    id: 'scribs', nom: 'Aire des augures', faction: 'Scribs', width: N, height: N, obstacles, props,
    deploy: 'aire', startZones, orbCells, bases, bridges,
  };
}

/**
 * Marécage des profondeurs (Nalga), tracé en 12 × 12 dans l'éditeur de carte, agrandi en 18 × 18 (ARENA_SIZES). Vu de dessus, une chaîne par rangée
 * (y = 0 en premier), le joueur 1 en bas à gauche :
 *   `.` sol · `a` / `b` case de départ du joueur 1 / 2 · `O` orbe · `A` algue géante · `C` corail ·
 *   `S` souche noyée (basse : on voit par-dessus) · `n` nénuphar · `q` coquillage (petits décors franchissables).
 * Le joueur 2 a le reflet de tout ce qu'a le joueur 1 (x, y) → (11 - x, 11 - y), petits décors mis à part.
 */
export const NALGA_PLAN = [
  '..n.....bbbq',
  '.A...S..bbbb',
  '........Cbbb',
  '........CCbb',
  '.S..q....nbb',
  '.....CO.....',
  '.....OC.....',
  'aan....q..S.',
  'aaCC........',
  'aaaC........',
  'aaaa..S...A.',
  'qaaa.....n..',
];
const NALGA_KINDS = { A: 'algue', C: 'corail', S: 'souche' };
const NALGA_DECOR = { n: 'decor-nenuphar', q: 'decor-coquillage' };
function marecage() {
  const obstacles = [], orbCells = [], decor = [], startZones = { A: [], B: [] };
  NALGA_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = NALGA_KINDS[ch];
    if (kind) obstacles.push({ x, y, kind, ...(LOW_KINDS.has(kind) ? { low: true } : {}) });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (NALGA_DECOR[ch]) decor.push({ x, y, tile: NALGA_DECOR[ch] });
  }));
  return {
    id: 'nalga', nom: 'Marécage des profondeurs', faction: 'Nalga', width: NALGA_PLAN.length, height: NALGA_PLAN.length,
    obstacles, props: [], deploy: 'marais', startZones, orbCells, decor,
  };
}

/**
 * Ossuaire des âmes (Nécro), 18 × 18, relevé sur le plateau peint (src/assets/tiles/necro/plateau.webp) : le
 * mausolée au centre, quatre fosses à crâne en losange autour, une chaîne et un tas d'os par quart.
 * Seul le mausolée coupe la vue ; les autres décors ne gênent que la marche. Symétrique gauche-droite à l'écran (reflet (x, y) → (y, x)). Le joueur 1 en haut, le joueur 2 en face, en bas
 * ((x, y) → (17 - y, 17 - x)). Vu de dessus, une chaîne par rangée (y = 0 en premier) :
 *   `.` sol · `a` / `b` case de départ du joueur 1 / 2 · `F` / `f` sa bannière · `O` orbe · `M` mausolée (2 × 2) ·
 *   `G` chaîne scellée au sol · `o` tas d'os (bas, comme les chaînes et les fosses : on voit par-dessus) · `E` fosse à crâne (orbite, basse) ·
 *   `w` dalle d'âmes (tuile animée) · `d` ossements · `c` bougies (petits décors franchissables).
 * Choix assumé : la peinture, en perspective, serre les décors du fond ; ils ne sont donc pas symétriques haut-bas.
 */
export const NECRO_PLAN = [
  'Faaaaaaa.........O',
  'aaaaaaa.d....G....',
  'aaaaaa............',
  'aaaaa.o...........',
  'aaaa..............',
  'aaa...........E...',
  'aa.o..E....w.....w',
  'a.................',
  '.d......MM........',
  '........MM........',
  '................Gb',
  '......w........obb',
  '...............bbb',
  '.G...........Ebbbb',
  '.....E.......bbbbb',
  '...........obbbbbb',
  '..........Gbbbbbbb',
  'O.....w...bbbbbbbf',
];
const NECRO_KINDS = { G: 'chaine', o: 'ossements', E: 'orbite' };
const NECRO_DECOR = { d: 'decor-ossements', c: 'decor-bougies' };
function ossuaire() {
  const obstacles = [], orbCells = [], decor = [], souls = [], bases = [], startZones = { A: [], B: [] };
  NECRO_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = NECRO_KINDS[ch];
    if (kind) obstacles.push({ x, y, kind, low: true });
    if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (ch === 'F' || ch === 'f') bases.push({ x, y, team: ch === 'F' ? 'A' : 'B' });
    else if (ch === 'w') souls.push({ x, y });
    else if (NECRO_DECOR[ch]) decor.push({ x, y, tile: NECRO_DECOR[ch] });
  }));
  // Sur la dalle violette peinte au centre du plateau (cases 8 et 9).
  const props = [{ x: 8, y: 8, kind: 'mausolee', size: 2 }];
  for (const p of props) {
    for (let dx = 0; dx < p.size; dx++) for (let dy = 0; dy < p.size; dy++) obstacles.push({ x: p.x + dx, y: p.y + dy, kind: p.kind, part: true });
  }
  return {
    id: 'necro', nom: 'Ossuaire des âmes', faction: 'Nécro', width: NECRO_PLAN.length, height: NECRO_PLAN.length,
    obstacles, props, deploy: 'ossuaire', startZones, orbCells, bases, decor, souls, mirror: 'lr',
  };
}

/**
 * Lac givré (Dévian), 18 × 18, dessiné à la main dans l'éditeur de carte : l'épave d'un drakkar prise dans la glace
 * au centre, quatre pierres runiques, deux blocs de glace, quatre congères. Symétrique par le centre ; le joueur 1
 * a le bord gauche et le bas, le joueur 2 le coin d'en face. Une chaîne par rangée (y = 0 en premier) :
 *   `.` sol · `a` / `b` case de départ du joueur 1 / 2 · `O` orbe · `E` épave (2 × 2) · `R` pierre runique ·
 *   `G` bloc de glace · `N` congère · `k` glaçons et `n` tas de neige (petits décors franchissables) ·
 *   `g` glace qui se fissure et `u` bulles sous la glace (tuiles animées, franchissables, voir plateaux.json).
 */
export const DEVIAN_PLAN = [
  '.........kbbbbbbbb',
  '.........kbbbbbbbb',
  '...R....gkO....Rbb',
  'aa..............bb',
  'aa..............bb',
  'aa..N....u.....Gbb',
  'aa............bbbb',
  'aa.N........u.bbbb',
  'aaO.....EE....bbbb',
  'aaaa....EE.....Obb',
  'aaaa.u........N.bb',
  'aaaa............bb',
  'aaG.....u....N..bb',
  'aa..............bb',
  'aa..............bb',
  'aaR....Okg....R...',
  'aaaaaaaak.........',
  'aaaaaaaak.........',
];
const DEVIAN_KINDS = { R: 'rune', G: 'glace', N: 'monticule' };
const DEVIAN_DECOR = { k: 'decor-glacons', n: 'decor-neige' };
function lacGivre() {
  const obstacles = [], orbCells = [], decor = [], startZones = { A: [], B: [] };
  const props = [];
  DEVIAN_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    if (DEVIAN_KINDS[ch]) obstacles.push({ x, y, kind: DEVIAN_KINDS[ch] });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (DEVIAN_DECOR[ch]) decor.push({ x, y, tile: DEVIAN_DECOR[ch] });
    // L'épave : son coin arrière est la première case `E` rencontrée.
    else if (ch === 'E' && !props.length) props.push({ x, y, kind: 'epave', size: 2 });
  }));
  for (const p of props) {
    for (let dx = 0; dx < p.size; dx++) for (let dy = 0; dy < p.size; dy++) obstacles.push({ x: p.x + dx, y: p.y + dy, kind: p.kind, part: true });
  }
  return {
    id: 'devian', nom: 'Lac givré', faction: 'Dévian', width: DEVIAN_PLAN.length, height: DEVIAN_PLAN.length,
    obstacles, props, deploy: 'lac', startZones, orbCells, decor,
  };
}

/**
 * Désert aride (Kawap), 25 × 25, dessiné à la main dans l'éditeur de carte : un carré de 15 × 15 et, au milieu de
 * chaque côté, un bras de 5 × 5 qu'on aurait déplié ; au centre, un trou de 5 × 5 (une vasque de grès gravée, peinte
 * sur le plateau) où l'on ne va pas mais par-dessus lequel on voit et on tire. Les camps sont dans les bras gauche et
 * droit, bannière au bout ; une orbe au bout des deux autres bras. Symétrique par le centre ((x, y) → (24 - x, 24 - y)).
 * Une chaîne par rangée (y = 0 en premier) :
 *   ` ` hors plateau (angles de la croix) · `~` trou central (les deux : cases `void`) · `.` sable ·
 *   `a` / `b` case de départ du joueur 1 / 2 · `F` / `f` sa bannière · `O` orbe · `T` tipi · `M` totem ·
 *   `R` rocher de grès · `B` squelette de bison (2 × 2, bas : on voit par-dessus ses côtes) ·
 *   `c` cactus et `k` crâne de bison (petits décors franchissables) · `s` sable qui s'écoule (tuile animée).
 */
export const KAWAP_PLAN = [
  '          ..O..          ',
  '          .....          ',
  '          ...BB          ',
  '          ...BB          ',
  '          .....          ',
  '     O..............     ',
  '     .......c...k...     ',
  '     .......s.......     ',
  '     ..T.........R..     ',
  '     ....M.....M....     ',
  'aaa.......~~~~~.......bbb',
  'aaa.......~~~~~.......bbb',
  'Faa...c.s.~~~~~.s.c...bbf',
  'aaa.......~~~~~.......bbb',
  'aaa.......~~~~~.......bbb',
  '     ....M.....M....     ',
  '     ..R.........T..     ',
  '     .......s.......     ',
  '     ...k...c.......     ',
  '     ..............O     ',
  '          .....          ',
  '          BB...          ',
  '          BB...          ',
  '          .....          ',
  '          ..O..          ',
];
const KAWAP_KINDS = { T: 'tipi', M: 'totem', R: 'rocher' };
const KAWAP_DECOR = { c: 'decor-cactus', k: 'decor-squelette' };
function desertAride() {
  const obstacles = [], orbCells = [], decor = [], bases = [], props = [], startZones = { A: [], B: [] };
  KAWAP_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === ' ' || ch === '~') obstacles.push({ x, y, kind: 'vide', low: true, void: true });
    else if (KAWAP_KINDS[ch]) obstacles.push({ x, y, kind: KAWAP_KINDS[ch] });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (ch === 'F' || ch === 'f') bases.push({ x, y, team: ch === 'F' ? 'A' : 'B' });
    else if (KAWAP_DECOR[ch]) decor.push({ x, y, tile: KAWAP_DECOR[ch] });
    // Squelette de bison : son coin arrière est la case `B` sans autre `B` au-dessus ni à gauche.
    else if (ch === 'B' && KAWAP_PLAN[y - 1]?.[x] !== 'B' && row[x - 1] !== 'B') props.push({ x, y, kind: 'bison', size: 2 });
  }));
  for (const p of props) {
    for (let dx = 0; dx < p.size; dx++) for (let dy = 0; dy < p.size; dy++) obstacles.push({ x: p.x + dx, y: p.y + dy, kind: p.kind, part: true, low: true });
  }
  return {
    id: 'kawap', nom: 'Désert aride', faction: 'Kawap', width: KAWAP_PLAN.length, height: KAWAP_PLAN.length,
    obstacles, props, deploy: 'croix', startZones, orbCells, bases, decor,
  };
}

/**
 * Taille des arènes agrandies (côté en cases). Elles sont décrites en 12 × 12 plus haut (gabarits, plans), puis
 * agrandies par `enlarge`. L'aire des augures (16 × 16) garde son plan.
 */
export const ARENA_SIZES = { nain: 15, kawap: 25, elfe: 15, gnome: 15, drakko: 15, hexapoda: 15, nalga: 18, devian: 18, necro: 18 };

/**
 * Agrandit une arène décrite en 12 × 12 à `n` × `n` en insérant des rangées et des colonnes vides entre celles du
 * plan. Les insertions vont, par paires symétriques (et au milieu pour un nombre impair), là où elles séparent le
 * moins de choses qui se touchent (décors, cases de départ, orbes, diagonales comprises) : les formes dessinées
 * restent entières, les bords et les coins restent des bords et des coins, et la symétrie entre les deux camps est
 * gardée. Un grand décor (2 × 2) ne se coupe jamais : il suit sa case d'angle.
 */
export function enlarge(a, n) {
  const from = a.width;
  if (n === from) return a;
  const k = (x, y) => `${x},${y}`;
  const occupied = new Map();
  const mark = (c, w) => occupied.set(k(c.x, c.y), Math.max(occupied.get(k(c.x, c.y)) ?? 0, w));
  // Ce qu'il coûte de séparer : un décor de son voisin (3), une case de départ de la suivante (2), le reste (1).
  a.obstacles.filter((o) => !o.part).forEach((o) => mark(o, 3));
  [...a.startZones.A, ...a.startZones.B].forEach((c) => mark(c, 2));
  [...(a.orbCells ?? []), ...(a.bases ?? []), ...(a.portals ?? []), ...(a.decor ?? [])].forEach((c) => mark(c, 1));
  // Grands décors : posés sur leur case d'angle, d'un seul tenant (une coupure au milieu est interdite).
  const propCells = new Set(a.props.flatMap((p) => Array.from({ length: p.size * p.size }, (_, i) => k(p.x + (i % p.size), p.y + Math.floor(i / p.size)))));
  a.props.forEach((p) => mark(p, 3));
  // Coût d'une coupure entre la colonne (ou rangée) b et b + 1.
  const cut = (axis, b) => {
    let cost = 0;
    for (const key of occupied.keys()) {
      const [x, y] = key.split(',').map(Number);
      const v = axis === 'x' ? x : y;
      if (v !== b) continue;
      for (const d of [-1, 0, 1]) {
        const nk = axis === 'x' ? k(x + 1, y + d) : k(x + d, y + 1);
        if (occupied.has(nk)) cost += Math.min(occupied.get(key), occupied.get(nk));
      }
    }
    for (const p of a.props) if ((axis === 'x' ? p.x : p.y) <= b && b < (axis === 'x' ? p.x : p.y) + p.size - 1) cost += 1000;
    return cost;
  };
  // Répartition des rangées ajoutées sur un axe : gaps[b] = nombre de rangées insérées après la rangée b.
  const spread = (axis) => {
    const gaps = Array(from - 1).fill(0);
    let extra = n - from;
    const centre = (from - 2) / 2; // coupure du milieu (entre 5 et 6), son propre reflet
    if (extra % 2) { gaps[centre] += 1; extra -= 1; }
    const base = Array.from({ length: from - 1 }, (_, b) => cut(axis, b) + cut(axis, from - 2 - b));
    while (extra > 0) {
      let best = null;
      for (let b = 0; b < centre; b++) {
        // On évite d'empiler les rangées au même endroit, et de coller une rangée vide au bord du plateau.
        const score = base[b] + gaps[b] * 4 + (b === 0 ? 2 : 0);
        if (!best || score < best.score) best = { b, score };
      }
      gaps[best.b] += 1; gaps[from - 2 - best.b] += 1; extra -= 2;
    }
    const to = [0];
    for (let v = 1; v < from; v++) to.push(to[v - 1] + 1 + gaps[v - 1]);
    return to;
  };
  const gx = spread('x'), gy = spread('y');
  const move = (c) => ({ ...c, x: gx[c.x], y: gy[c.y] });
  /**
   * Étire un ensemble de cases (une zone de départ, un même décor) : une rangée insérée entre deux de ses cases est
   * remplie, la zone ou le mur s'allonge au lieu de se couper. `same` : les deux cases vont-elles ensemble ?
   */
  const stretch = (list, same = () => true) => {
    const at = new Map(list.map((c) => [k(c.x, c.y), c]));
    const out = new Map(list.map((c) => { const m = move(c); return [k(m.x, m.y), m]; }));
    for (const c of list) {
      for (const [dx, dy] of [[1, 0], [0, 1], [1, 1]]) {
        const group = [[0, 0], [dx, 0], [0, dy], [dx, dy]].map(([i, j]) => at.get(k(c.x + i, c.y + j)));
        if (group.some((g) => !g || !same(c, g))) continue;
        for (let x = gx[c.x]; x <= gx[c.x + dx]; x++) {
          for (let y = gy[c.y]; y <= gy[c.y + dy]; y++) if (!out.has(k(x, y))) out.set(k(x, y), { ...c, x, y });
        }
      }
    }
    return [...out.values()];
  };
  const props = a.props.map(move);
  // Décors d'une case : un mur de caisses ou de congères s'allonge ; deux décors différents laissent un passage.
  const obstacles = stretch(a.obstacles.filter((o) => !propCells.has(k(o.x, o.y))), (p, q) => p.kind === q.kind);
  for (const p of props) {
    for (let dx = 0; dx < p.size; dx++) for (let dy = 0; dy < p.size; dy++) obstacles.push({ x: p.x + dx, y: p.y + dy, kind: p.kind, part: true });
  }
  const sameZone = (p, q) => p.zone === q.zone;
  const out = {
    ...a, width: n, height: n, obstacles, props,
    startZones: { A: stretch(a.startZones.A, sameZone), B: stretch(a.startZones.B, sameZone) },
    orbCells: (a.orbCells ?? []).map(move),
  };
  if (a.bases) out.bases = a.bases.map(move);
  if (a.portals) out.portals = a.portals.map(move);
  if (a.decor) out.decor = a.decor.map(move);
  return out;
}

const BASE_ARENAS = [
  // Mines : une statue colossale au centre (4 cases), quatre statues en carré autour, deux gisements. Plateau
  // hexagonal ; un portail d'un coin libre à l'autre, les bannières dans les deux autres coins.
  {
    ...arena('nain', 'Mines de mithril', 'Nain', 'mines',
      [[3, 2, 'statue'], [8, 3, 'statue'], [2, 9, 'gisement']],
      [[5, 5, 'colosse', 2]]),
    bases: [{ x: 0, y: 11, team: 'A' }, { x: 11, y: 0, team: 'B' }],
    portals: [{ id: 'A', x: 0, y: 0, to: 'B' }, { id: 'B', x: 11, y: 11, to: 'A' }],
    orbCells: [{ x: 7, y: 4 }, { x: 4, y: 7 }],
  },
  // Désert aride : la croix dessinée dans l'éditeur (voir KAWAP_PLAN).
  desertAride(),
  // Lac givré : dessiné à la main dans l'éditeur (voir DEVIAN_PLAN).
  lacGivre(),
  // Clairière (10) : deux ruines en U (colonnes autour d'une statue, flanquées d'arbres), ouvertes vers le bord.
  arena('elfe', 'Clairière des anciens', 'Elfe', 'coins',
    [[4, 2, 'arbre'], [4, 3, 'colonne'], [5, 3, 'statue'], [6, 3, 'colonne'], [6, 2, 'arbre']]),
  // Atelier (10) : deux piles de caisses en L, deux machines au centre, deux lampadaires.
  arena('gnome', 'Atelier à vapeur', 'Gnome', 'postes',
    [[3, 4, 'caisse'], [3, 5, 'caisse'], [4, 5, 'caisse'], [5, 6, 'machine'], [5, 2, 'poteau']]),
  // Terres de lave (7) : le tracé de la bêta, des caisses en L au centre (ce L n'est pas symétrique), deux arbres
  // calcinés et deux poteaux.
  {
    ...arena('drakko', 'Terres de lave', 'Drakko', 'bord', []),
    obstacles: [
      { x: 5, y: 5, kind: 'caisse' }, { x: 5, y: 6, kind: 'caisse' }, { x: 6, y: 5, kind: 'caisse' },
      { x: 3, y: 8, kind: 'arbre' }, { x: 8, y: 3, kind: 'arbre' }, { x: 2, y: 2, kind: 'poteau' }, { x: 9, y: 9, kind: 'poteau' },
    ],
    orbCells: cornerOrbCells([]),
  },
  // Marécage des profondeurs (12 bloquants) : dessiné à la main (voir NALGA_PLAN).
  marecage(),
  // Aire des augures (12) : cinq pitons reliés par des ponts au-dessus des nuages (voir aireDesAugures()).
  // Les tas d'os sont bas : infranchissables, mais ils ne coupent pas la ligne de vue.
  aireDesAugures(),
  // Ossuaire des âmes : relevé sur le plateau peint (voir NECRO_PLAN).
  ossuaire(),
  // Ruche d'ambre (14) : une ruche dans deux coins opposés (4 cases chacune), un cocon dans les deux autres,
  // quatre obélisques brisés en carré autour du centre. Bases de drapeau au pied des ruches.
  {
    ...arena('hexapoda', "Ruche d'ambre", 'Hexapoda', 'ruche',
      [[0, 0, 'cocon'], [3, 8, 'obelisque'], [3, 3, 'obelisque']],
      [[0, 10, 'ruche', 2], [10, 0, 'ruche', 2]]),
    bases: [{ x: 0, y: 9, team: 'A' }, { x: 11, y: 2, team: 'B' }],
    // Les quatre coins sont pris par les ruches et les cocons : les cases à orbes sont juste à côté (provisoire).
    orbCells: [{ x: 2, y: 0 }, { x: 9, y: 11 }, { x: 3, y: 11 }, { x: 8, y: 0 }],
  },
];

export const ARENAS = BASE_ARENAS.map((a) => (ARENA_SIZES[a.id] ? enlarge(a, ARENA_SIZES[a.id]) : a));

export const arenaById = (id) => ARENAS.find((a) => a.id === id);

/** Arène tirée au sort (`rng` : nombre dans [0, 1[, Math.random par défaut). */
export function pickArena(rng = Math.random) {
  return ARENAS[Math.min(ARENAS.length - 1, Math.floor(rng() * ARENAS.length))];
}

/** Une autre arène que `currentId`, tirée au sort (changement d'arène par le vainqueur de l'initiative). */
export function pickOtherArena(currentId, rng = Math.random) {
  const others = ARENAS.filter((a) => a.id !== currentId);
  return others[Math.min(others.length - 1, Math.floor(rng() * others.length))];
}

/** Carte par défaut (tests, partie créée sans arène) : les Terres de lave. */
export const DEFAULT_MAP = arenaById('drakko');
