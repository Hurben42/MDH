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
export const LOW_KINDS = new Set(['ossements', 'souche', 'buisson', 'tuyaux', 'barriere', 'crypte']);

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
export function aireDesAugures() {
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
 * Le Sanctuaire des augures (Scribs), qui remplace l'Aire des augures
 * (docs/prompts-arenes.md, « Sanctuaire des augures »). Un plateau carré de 17 × 17, flottant au-dessus des nuages,
 * en miroir parfait : les camps dans les coins gauche et droit de l'écran, sans bannière ni orbe ni portail.
 * L'enjeu, c'est l'AUGURE : un esprit d'aigle qui plane au-dessus de la voie des augures, la diagonale d'un camp à
 * l'autre (7 positions, de -3 côté bleu à +3 côté rouge, 0 au Grand nid du centre). Cinq pylônes en « 5 » de dé : le
 * Grand nid au centre, deux pylônes du côté de chaque camp (en X à l'écran, hors de la voie). En activer un
 * pousse l'augure d'un cran vers le camp de son choix ; le présage du tour frappe le camp où il se trouve.
 * Vu de dessus, une chaîne par rangée (y = 0 en premier) ; le joueur 1 (bleu) dans le coin (0, 16), à gauche à l'écran :
 *   `.` grès · `a` / `b` camp du joueur 1 / 2 · `P` pylône · `N` Grand nid (pylône du centre, position 0 de l'augure) ·
 *   `g` glyphe de la voie des augures (peint à plat sur le plateau, franchissable) · `M` pierre levée · `o` tas d'os (bas : on voit par-dessus).
 * Le joueur 2 a le reflet de tout ce qu'a le joueur 1 : (x, y) → (16 - x, 16 - y).
 */
export const AUGURES_PLAN = [
  '............bbbbb',
  '.............bbbb',
  '..............bbb',
  '.......o.......bb',
  '....M...P...M...b',
  '...........g.....',
  '..........g......',
  '...o.....g.......',
  '....P...N...P....',
  '.......g.....o...',
  '......g..........',
  '.....g...........',
  'a...M...P...M....',
  'aa.......o.......',
  'aaa..............',
  'aaaa.............',
  'aaaaa............',
];
const AUGURES_KINDS = { M: 'menhir', P: 'pylone', N: 'nid-totem', o: 'ossements' };
/** Les pylônes du sanctuaire, ce qu'on active pour pousser l'augure : `pierre` levée, `mat` à l'aigle, `oeuf` du Grand nid. */
const PYLON_KINDS = { M: 'pierre', P: 'mat', N: 'oeuf' };
/** La voie des augures, du camp bleu (-3) au camp rouge (+3) : la case au-dessus de laquelle plane l'augure. */
export const AUGURE_TRACK = [-3, -2, -1, 0, 1, 2, 3].map((k) => ({ pos: k, x: 8 + k, y: 8 - k }));
export function sanctuaireDesAugures() {
  const N = AUGURES_PLAN.length;
  const obstacles = [], pylons = [], startZones = { A: [], B: [] };
  AUGURES_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = AUGURES_KINDS[ch];
    // Pylônes : chaque aigle regarde vers l'extérieur du plateau, vu de face (`face`, en quarts de tour : la vue
    // <image>-90, -180 ou -270). En bas à droite (12,8) la vue -90, qui regarde à droite ; en bas à gauche (8,12) la vue
    // -270, qui regarde à gauche ; les deux du haut, (4,8) et (8,4), de dos (-180), vers le fond.
    const face = ch === 'P' ? (x > 8 ? 1 : y > 8 ? 3 : 2) : undefined;
    // Mâts et pierres levées portent les bandeaux de leur camp : bleus dans la moitié du joueur 1 (à gauche à l'écran,
    // y > x), rouges dans celle du joueur 2. Les deux pierres de la diagonale : celle du bas en bleu, celle du haut en rouge.
    const tint = (ch === 'P' || ch === 'M') && (y > x || (y === x && y > 8)) ? 'bleu' : undefined;
    if (kind) obstacles.push({ x, y, kind, ...(LOW_KINDS.has(kind) ? { low: true } : {}), ...(face ? { face } : {}), ...(tint ? { tint } : {}) });
    // Ce qu'on active pour pousser l'augure : les quatre pierres levées, les quatre mâts à l'aigle et l'œuf du Grand nid.
    if (PYLON_KINDS[ch]) pylons.push({ x, y, kind: PYLON_KINDS[ch] });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
  }));
  return {
    id: 'scribs', nom: 'Sanctuaire des augures', faction: 'Scribs', width: N, height: N, obstacles, props: [],
    deploy: 'augures', startZones, orbCells: [], augure: { track: AUGURE_TRACK, pylons },
  };
}
/** Arènes en préparation (gabarits de plateau peint), hors tirage au sort : nom de gabarit → arène. */
export const DRAFT_ARENAS = {};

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
export function marecage() {
  const obstacles = [], orbCells = [], decor = [], startZones = { A: [], B: [] };
  NALGA_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = NALGA_KINDS[ch];
    // Pylônes : chaque aigle regarde vers l'extérieur du plateau, vu de face (`face`, en quarts de tour : la vue
    // <image>-90, -180 ou -270). En bas à droite (12,8) la vue -90, qui regarde à droite ; en bas à gauche (8,12) la vue
    // -270, qui regarde à gauche ; les deux du haut, (4,8) et (8,4), de dos (-180), vers le fond.
    const face = ch === 'P' ? (x > 8 ? 1 : y > 8 ? 3 : 2) : undefined;
    if (kind) obstacles.push({ x, y, kind, ...(LOW_KINDS.has(kind) ? { low: true } : {}), ...(face ? { face } : {}) });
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
export function ossuaire() {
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
 * Nécropole (Nécro), 18 × 18, tracée dans l'éditeur de carte : un cimetière clos de grilles rouillées, sur un enclos à
 * dix côtés (plateau carré au centre, fossé tout autour, sol décoratif au-delà). Sans bannière : on s'y affronte à mort.
 * Quatre zones de 3 × 3 cases marquées au sol (NECROPOLE_HANDS) : A et B dans la moitié du joueur 1, C et D dans celle
 * du joueur 2. Dès le tour 2, une zone de chaque moitié s'éveille : des mains de morts-vivants sortent de terre et
 * immobilisent pour le tour les héros qui s'y trouvent (Étreinte des Trépassés, voir game.js).
 * Reflet face à face : (x, y) → (17 - y, 17 - x), le joueur 1 en haut. Vu de dessus, une chaîne par rangée :
 *   `.` sol · `a` / `b` départ du joueur 1 / 2 · `O` orbe · `M` mausolée (2 × 2) · `T` tombe · `G` gibet ·
 *   `S` statue d'ange · `C` crypte (basse) · `o` ossements (bas) · `c` bougies (petit décor franchissable).
 */
export const NECROPOLE_PLAN = [
  'aaaaa............O',
  'aaaaa.............',
  'aaaa........T.....',
  'aaac..T.......G...',
  'aa................',
  'a..............T..',
  '...T..S...o.......',
  '...........o......',
  '........MM........',
  '.....T..MM........',
  '......o...........',
  '.......o...S..T...',
  '..T.....T.........',
  '................bb',
  '...G.......T..cbbb',
  '.....T........bbbb',
  '.............bbbbb',
  'O...........bbbbbb',
];
/** Zones des mains : coin haut (x, y) de chaque carré de 3 × 3 ; A et B d'un côté, C et D de l'autre. */
export const NECROPOLE_HANDS = { A: [2, 8], B: [8, 2], C: [13, 7], D: [7, 13] };
/** Les deux moitiés : à chaque réveil, une zone de chacune. */
export const HAND_PAIRS = [['A', 'B'], ['C', 'D']];
const NECROPOLE_KINDS = { T: 'tombe', G: 'gibet', S: 'ange', C: 'crypte', o: 'ossements' };
function necropole() {
  const obstacles = [], orbCells = [], decor = [], startZones = { A: [], B: [] };
  NECROPOLE_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = NECROPOLE_KINDS[ch];
    // Pylônes : chaque aigle regarde vers l'extérieur du plateau, vu de face (`face`, en quarts de tour : la vue
    // <image>-90, -180 ou -270). En bas à droite (12,8) la vue -90, qui regarde à droite ; en bas à gauche (8,12) la vue
    // -270, qui regarde à gauche ; les deux du haut, (4,8) et (8,4), de dos (-180), vers le fond.
    const face = ch === 'P' ? (x > 8 ? 1 : y > 8 ? 3 : 2) : undefined;
    if (kind) obstacles.push({ x, y, kind, ...(LOW_KINDS.has(kind) ? { low: true } : {}), ...(face ? { face } : {}) });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (ch === 'c') decor.push({ x, y, tile: 'decor-bougies' });
  }));
  // Mausolée : un décor de 2 × 2, posé sur le coin haut de son bloc de `M`.
  const props = [];
  NECROPOLE_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch !== 'M' || NECROPOLE_PLAN[y - 1]?.[x] === 'M' || row[x - 1] === 'M') return;
    props.push({ x, y, kind: 'mausolee', size: 2 });
    for (let dx = 0; dx < 2; dx++) for (let dy = 0; dy < 2; dy++) obstacles.push({ x: x + dx, y: y + dy, kind: 'mausolee', part: true });
  }));
  const hands = Object.fromEntries(Object.entries(NECROPOLE_HANDS).map(([z, [zx, zy]]) => [z,
    Array.from({ length: 9 }, (_, i) => ({ x: zx + (i % 3), y: zy + Math.floor(i / 3) }))]));
  return {
    id: 'necro', nom: 'Nécropole', faction: 'Nécro', width: NECROPOLE_PLAN.length, height: NECROPOLE_PLAN.length,
    // Reflet face à face (haut-bas à l'écran), comme l'Ossuaire.
    obstacles, props, deploy: 'arene', startZones, orbCells, decor, hands, mirror: 'lr',
    // Plateau peint (tiles/necro/plateau.webp) : île carrée dans l'enclos à dix côtés, un seul pour les quatre vues.
  };
}

/**
 * Marécage des profondeurs (Nalga), 18 × 18, tracé dans l'éditeur de carte (11 décembre) : une île carrée au milieu
 * d'un chenal, sur deux niveaux qui alternent (la surface les tours impairs, les profondeurs les tours pairs, voir
 * depthOf dans game.js). Mêmes cases aux deux niveaux ; chaque décor a deux visages (surface · profondeurs) :
 *   `L` barrière haute en bois pourri · colonnes d'acropole engloutie : un décor en L de 3 cases, qui cache la vue ;
 *   `R` palétuvier · corail branchu · `A` roseaux géants · algue géante · `S` souche · rocher de corail (bas) ;
 *   `n` nénuphars · anémones, `q` coquillages (petits décors franchissables) ; `a` / `b` départs, `O` orbe.
 * Les quatre L entourent le centre, la pointe tournée vers lui : on s'abrite dans leur creux en arrivant des côtés,
 * et le passage libre entre eux dessine un +. Reflet face à face : (x, y) → (17 - y, 17 - x), le joueur 1 en haut.
 */
export const MARAIS_PLAN = [
  'aaaaaaR....A.....O',
  'aaaaa.............',
  'aaaa......q....S..',
  'aaaS..............',
  'aa................',
  'a.....L....L......',
  'R....LL....LL....A',
  '...............q..',
  '..................',
  '..................',
  '..................',
  'A....LL....LL....R',
  '......L....L.....b',
  '................bb',
  '..............Sbbb',
  '..S...........bbbb',
  '.............bbbbb',
  'O.....A....Rbbbbbb',
];
const MARAIS_KINDS = { R: 'paletuvier', A: 'roseaux', S: 'souche' };
const MARAIS_DECOR = { n: 'decor-nenuphar', q: 'decor-coquillage' };
/** Les L du plan : chaque groupe de 3 cases `L` voisines, rangé dans son carré de 2 × 2 (coin haut x, y). */
function lShapes(plan) {
  const seen = new Set(), out = [];
  plan.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch !== 'L' || seen.has(`${x},${y}`)) return;
    const cells = [], todo = [[x, y]];
    while (todo.length) {
      const [a, b] = todo.pop(), k = `${a},${b}`;
      if (seen.has(k) || plan[b]?.[a] !== 'L') continue;
      seen.add(k); cells.push({ x: a, y: b });
      todo.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]);
    }
    out.push({ x: Math.min(...cells.map((c) => c.x)), y: Math.min(...cells.map((c) => c.y)), cells });
  }));
  return out;
}
function maraisProfond() {
  const obstacles = [], orbCells = [], decor = [], startZones = { A: [], B: [] };
  MARAIS_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = MARAIS_KINDS[ch];
    // Pylônes : chaque aigle regarde vers l'extérieur du plateau, vu de face (`face`, en quarts de tour : la vue
    // <image>-90, -180 ou -270). En bas à droite (12,8) la vue -90, qui regarde à droite ; en bas à gauche (8,12) la vue
    // -270, qui regarde à gauche ; les deux du haut, (4,8) et (8,4), de dos (-180), vers le fond.
    const face = ch === 'P' ? (x > 8 ? 1 : y > 8 ? 3 : 2) : undefined;
    if (kind) obstacles.push({ x, y, kind, ...(LOW_KINDS.has(kind) ? { low: true } : {}), ...(face ? { face } : {}) });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (MARAIS_DECOR[ch]) decor.push({ x, y, tile: MARAIS_DECOR[ch] });
  }));
  // Un L = un seul décor, dans son carré de 2 × 2 (la case vide du carré reste libre) ; il cache la vue.
  const props = lShapes(MARAIS_PLAN).map(({ x, y, cells }) => {
    for (const c of cells) obstacles.push({ ...c, kind: 'colonnade', part: true });
    return { x, y, kind: 'colonnade', w: 2, h: 2, size: 2, shape: 'L' };
  });
  return {
    id: 'nalga', nom: 'Marécage des profondeurs', faction: 'Nalga', width: MARAIS_PLAN.length, height: MARAIS_PLAN.length,
    obstacles, props, deploy: 'arene', startZones, orbCells, decor, depths: true, mirror: 'lr',
    // Plateaux peints : tiles/nalga/plateau.webp (surface) et plateau-bas.webp (profondeurs), un par niveau pour
    // les quatre vues.
  };
}

/**
 * Lac givré (Dévian), 18 × 18, dessiné à la main dans l'éditeur de carte : l'épave d'un drakkar prise dans la glace
 * au centre, quatre pierres runiques, deux blocs de glace, quatre congères. Disposition revue le 11 décembre : les pierres
 * en carré autour du centre, les blocs de glace de part et d'autre de l'épave, les congères en anneau. Symétrique par le centre ; le joueur 1
 * a le bord gauche et le bas, le joueur 2 le coin d'en face. Une chaîne par rangée (y = 0 en premier) :
 *   `.` sol · `a` / `b` case de départ du joueur 1 / 2 · `O` orbe · `E` épave (2 × 2) · `R` pierre runique ·
 *   `G` bloc de glace · `N` congère · `k` glaçons et `n` tas de neige (petits décors franchissables) ·
 *   `g` glace qui se fissure et `u` bulles sous la glace (tuiles animées, franchissables, voir plateaux.json).
 */
export const DEVIAN_PLAN = [
  '.........kbbbbbbbb',
  '.........kbbbbbbbb',
  '........gkO.....bb',
  'aa..............bb',
  'aa..R........R..bb',
  'aa......Nu......bb',
  'aa.........G..bbbb',
  'aa..........u.bbbb',
  'aaO.....EE..N.bbbb',
  'aaaa.N..EE.....Obb',
  'aaaa.u..........bb',
  'aaaa..G.........bb',
  'aa......uN......bb',
  'aa..R........R..bb',
  'aa..............bb',
  'aa.....Okg........',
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
    // Tempête des glaces : dès le tour 2, des pics de glace s'abattent sur deux zones de 5 × 5 (voir game.js).
    obstacles, props, deploy: 'lac', startZones, orbCells, decor, iceStorm: true,
  };
}

/**
 * Désert aride (Kawap), 25 × 25, dessiné à la main dans l'éditeur de carte : un carré de 15 × 15 et, au milieu de
 * deux côtés opposés, un bras de 5 × 5 qu'on aurait déplié ; au centre, un trou de 5 × 5 (une vasque de grès gravée,
 * peinte sur le plateau) où l'on ne va pas mais par-dessus lequel on voit et on tire. Les camps sont dans les bras,
 * bannière au bout. Les deux autres bras de la croix peinte (orbe au bout) ont été retirés du jeu, la carte était trop
 * grande : ce sont des cases `void`, le plateau peint les montre encore. Symétrique par le centre
 * ((x, y) → (24 - x, 24 - y)).
 * Une chaîne par rangée (y = 0 en premier) :
 *   ` ` hors plateau (angles de la croix) · `~` trou central (les deux : cases `void`) · `.` sable ·
 *   `a` / `b` case de départ du joueur 1 / 2 · `F` / `f` sa bannière · `O` orbe · `T` tipi · `M` totem ·
 *   `R` rocher de grès ·
 *   `c` cactus et `k` crâne de bison (petits décors franchissables) · `s` sable qui s'écoule (tuile animée).
 */
export const KAWAP_PLAN = [
  '                         ',
  '                         ',
  '                         ',
  '                         ',
  '                         ',
  '     O..............     ',
  '     .......c...k.R.     ',
  '     .......s.......     ',
  '     ..T............     ',
  '     ..........M....     ',
  '..aaa.....~~~~~.....bbb..',
  '..aaa.....~~~~~.....bbb..',
  'F.aaa.c.s.~~~~~.s.c.bbb.f',
  '..aaa.....~~~~~.....bbb..',
  '..aaa.....~~~~~.....bbb..',
  '     ....M..........     ',
  '     ............T..     ',
  '     .......s.......     ',
  '     .R.k...c.......     ',
  '     ..............O     ',
  '                         ',
  '                         ',
  '                         ',
  '                         ',
  '                         ',
];
/**
 * Terres de lave (Drakko), 17 × 17 : cinq plateformes de 5 × 5 au-dessus de la lave, disposées comme le 5 d'un dé,
 * reliées par des passerelles fixes. Les camps dans deux coins opposés (les héros se placent sur la diagonale, la base
 * de bannière dans l'angle), deux plateformes à orbes dans les deux autres coins, et le centre, où les deux bannières
 * attendent derrière une couronne de pics.
 *  - Passerelles (toujours là) : chaque coin est relié au centre, le camp du joueur 1 à la plateforme à orbes de droite
 *    (à l'écran), le camp du joueur 2 à celle de gauche.
 *  - Portes (en paires) : le camp du joueur 1 ↔ la plateforme à orbes du bas (à gauche à l'écran), le camp du joueur 2
 *    ↔ celle du haut : chacun rejoint par la porte le coin que ses passerelles n'atteignent pas.
 *  - Le centre s'ouvre un tour de jeu sur deux (les pairs) : ses pics s'abaissent ; le reste du temps ils sont levés
 *    et ferment le centre (voir `gate` et lavaGate dans game.js).
 * Vue de dessus, une chaîne par rangée (y = 0 en premier), le joueur 1 en haut à gauche :
 *   ` ` lave (vide) · `.` sol · `=` passerelle · `a` / `b` case de départ · `A` / `B` base de bannière · `X` / `Y`
 *   bannière du joueur 1 / 2 au départ · `O` orbe · `1` ↔ `2` et `3` ↔ `4` portes · `^` pic du centre (s'abaisse) ·
 *   `v` pic isolé qui monte et descend avec ceux du centre · `i` pics fixes · `f` ferraille · `p` poteau calciné ·
 *   `c` poteau à chaînes.
 * Le joueur 2 a le reflet de tout ce qu'a le joueur 1 (x, y) → (16 - x, 16 - y).
 */
export const DRAKKO_PLAN = [
  '....1       ....v',
  '.a.a.       .....',
  '.va..=======... .',
  '.a a.       .....',
  'a....=     =....4',
  '    ===   ===    ',
  '     =^^^^^=     ',
  '      ^...^      ',
  '      ^.O.^      ',
  '      ^...^      ',
  '     =^^^^^=     ',
  '    ===   ===    ',
  '2....=     =....b',
  '.....       .b b.',
  '. ...=======..bv.',
  '.....       .b.b.',
  'v....       3....',
];
/**
 * Où les pics du centre projettent un héros qui se tient dessus quand ils remontent (voir lavaGate) : seize pics en
 * quatre groupes, chacun vers une case d'une île. À l'écran (vue normale) : les pics du haut → l'île du haut, ceux de
 * droite → l'île de droite, ceux du bas → l'île du bas, ceux de gauche → l'île de gauche.
 */
const DRAKKO_THROWS = [
  { to: { x: 3, y: 3 }, from: [[6, 6], [6, 7], [6, 8], [7, 6], [8, 6]] },
  { to: { x: 13, y: 3 }, from: [[9, 6], [10, 6], [10, 7]] },
  { to: { x: 13, y: 13 }, from: [[8, 10], [9, 10], [10, 10], [10, 9], [10, 8]] },
  { to: { x: 3, y: 13 }, from: [[6, 9], [6, 10], [7, 10]] },
].map((t) => ({ to: t.to, from: t.from.map(([x, y]) => ({ x, y })) }));

const DRAKKO_KINDS = { i: 'pics', f: 'ferraille', p: 'poteau', c: 'chaines' };
// Portes : 1 ↔ 2 (camp du joueur 1 ↔ orbes du bas), 3 ↔ 4 (camp du joueur 2 ↔ orbes du haut).
const DRAKKO_DOORS = { 1: ['A', 'B'], 2: ['B', 'A'], 3: ['C', 'D'], 4: ['D', 'C'] };
function terresDeLave() {
  const obstacles = [], orbCells = [], bases = [], banners = [], portals = [], spikes = [], bridges = [], startZones = { A: [], B: [] };
  DRAKKO_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = DRAKKO_KINDS[ch];
    if (ch === ' ') obstacles.push({ x, y, kind: 'vide', low: true, void: true });
    else if (ch === '=') {
      // Longue passerelle (7 cases d'une île à l'autre) : posée par le jeu sur le plateau peint ; les croix (3 cases au
      // plus dans chaque sens) sont peintes.
      const run = (dx, dy) => { let n = 0; for (let k = 1; DRAKKO_PLAN[y + k * dy]?.[x + k * dx] === '='; k++) n++; return n; };
      bridges.push({ x, y, ...(run(1, 0) + run(-1, 0) >= 4 || run(0, 1) + run(0, -1) >= 4 ? { long: true } : {}) });
    }
    // Pics du centre levés : hauts, ils coupent la vue (on ne vise pas un héros à l'intérieur).
    else if (ch === '^') { spikes.push({ x, y }); obstacles.push({ x, y, kind: 'pics', gate: true }); }
    // Pic isolé (sur une île) : il suit ceux du centre ; levé, il bloque comme eux.
    else if (ch === 'v') { spikes.push({ x, y, lone: true }); obstacles.push({ x, y, kind: 'pics', gate: true }); }
    else if (kind) obstacles.push({ x, y, kind, ...(kind === 'pics' ? { low: true } : {}) });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (ch === 'A' || ch === 'B') bases.push({ x, y, team: ch });
    else if (ch === 'X' || ch === 'Y') banners.push({ x, y, team: ch === 'X' ? 'A' : 'B' });
    else if (DRAKKO_DOORS[ch]) portals.push({ id: DRAKKO_DOORS[ch][0], x, y, to: DRAKKO_DOORS[ch][1] });
  }));
  return {
    id: 'drakko', nom: 'Terres de lave', faction: 'Drakko', width: DRAKKO_PLAN.length, height: DRAKKO_PLAN.length,
    obstacles, props: [], deploy: 'lave', startZones, orbCells, ...(bases.length ? { bases, banners } : {}), portals, bridges,
    // Portes sans désorientation (c'est le passage ordinaire vers le coin d'en face), mais une seule par héros et par
    // tour de jeu, pour 2 PE ; et chaque porte ne sert qu'une fois par tour de jeu, puis se ferme.
    portalsCalm: true, portalsPerTurn: 1, portalCost: 2, portalOncePerTurn: true,
    // Pics qui remontent sous un héros : chaque groupe le projette sur une île (repère à l'écran, vue normale).
    gate: { open: false, spikes, throws: DRAKKO_THROWS },
  };
}

/**
 * Clairière des saisons (Elfes), 18 × 18, refaite le 11 décembre : une clairière au milieu d'un bois circulaire (peint
 * autour du plateau), un ruisseau en anneau autour d'un îlot où pousse le chêne ancestral (2 × 2), quatre gués de
 * pierres plates pour y passer. Une seule peinture par saison sert aux quatre vues : le ruisseau et le bois sont
 * identiques d'un quart de tour à l'autre ; tout ce qui se dresse (chêne, arbres, rochers, statue, buissons) est posé
 * par le jeu, en 4 vues. Elle suit les saisons, une par tour de jeu (voir SEASONS, game.js).
 * Vue de dessus, une chaîne par rangée (y = 0 en premier) :
 *   `.` herbe · `~` ruisseau (on ne le traverse qu'aux gués, mais on voit et on tire par-dessus) ·
 *   `a` / `b` case de départ du joueur 1 / 2 · `A` / `B` base de dépôt (la bannière y est au départ) ·
 *   `O` orbe · `E` chêne ancestral (2 × 2) · `T` arbre · `R` rocher moussu ·
 *   `S` statue elfique · `h` buisson (bas : on voit et on tire par-dessus).
 * Le joueur 2 a le reflet de tout ce qu'a le joueur 1 (x, y) → (17 - x, 17 - y). Le ruisseau, lui, est aussi le même
 * d'un quart de tour à l'autre (x, y) → (y, 17 - x) : c'est ce qui permet une seule peinture pour les quatre vues.
 */
export const ELFE_PLAN = [
  'O..........T...bbB',
  '......R........bbb',
  '........h...OR.bbb',
  '................bb',
  '......~~..~~...Tbb',
  '.....~~....~~...bb',
  '....~~......~~..bb',
  '..T.~.....O..~..bb',
  '.h....S.EE....h...',
  '...h....EE.S....h.',
  'aa..~..O.....~.T..',
  'aa..~~......~~....',
  'aa...~~....~~.....',
  'aaT...~~..~~......',
  'aa................',
  'aaa.RO...h........',
  'aaa........R......',
  'Aaa...T..........O',
];
const ELFE_KINDS = { T: 'arbre', R: 'rocher', S: 'statue', h: 'buisson' };
function clairiere() {
  const obstacles = [], orbCells = [], bases = [], banners = [], props = [], startZones = { A: [], B: [] };
  ELFE_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = ELFE_KINDS[ch];
    if (kind) obstacles.push({ x, y, kind, ...(kind === 'buisson' ? { low: true } : {}) });
    // Le ruisseau : peint sur le plateau, infranchissable, mais bas (on voit et on tire par-dessus).
    else if (ch === '~') obstacles.push({ x, y, kind: 'ruisseau', low: true, void: true });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (ch === 'A' || ch === 'B') bases.push({ x, y, team: ch });
    else if (ch === 'X' || ch === 'Y') banners.push({ x, y, team: ch === 'X' ? 'A' : 'B' });
    // Le chêne ancestral : son coin arrière est la première case `E` rencontrée.
    else if (ch === 'E' && !props.length) props.push({ x, y, kind: 'chene', size: 2 });
  }));
  for (const p of props) {
    for (let dx = 0; dx < p.size; dx++) for (let dy = 0; dy < p.size; dy++) obstacles.push({ x: p.x + dx, y: p.y + dy, kind: p.kind, part: true });
  }
  return {
    id: 'elfe', nom: 'Clairière des saisons', faction: 'Elfe', width: ELFE_PLAN.length, height: ELFE_PLAN.length,
    obstacles, props, deploy: 'clairiere', startZones, orbCells, bases, banners, portals: [],
    // Une saison par tour de jeu, du printemps à l'hiver, puis de nouveau le printemps (voir SEASONS).
    seasons: true,
  };
}

const KAWAP_KINDS = { T: 'tipi', M: 'totem', R: 'rocher' };
const KAWAP_DECOR = { c: 'decor-cactus', k: 'decor-squelette' };
export function desertAride() {
  const obstacles = [], orbCells = [], decor = [], bases = [], props = [], startZones = { A: [], B: [] };
  KAWAP_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === ' ' || ch === '~') obstacles.push({ x, y, kind: 'vide', low: true, void: true });
    else if (KAWAP_KINDS[ch]) obstacles.push({ x, y, kind: KAWAP_KINDS[ch] });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (ch === 'F' || ch === 'f') bases.push({ x, y, team: ch === 'F' ? 'A' : 'B' });
    else if (KAWAP_DECOR[ch]) decor.push({ x, y, tile: KAWAP_DECOR[ch] });
  }));
  return {
    id: 'kawap', nom: 'Désert aride', faction: 'Kawap', width: KAWAP_PLAN.length, height: KAWAP_PLAN.length,
    obstacles, props, deploy: 'croix', startZones, orbCells, bases, decor,
  };
}

/**
 * Arène du bison (Kawap), 18 × 18 : une arène ronde de toréador au cœur des plaines, la grille au centre de la piste.
 * Pas de bannière : on y vient pour la mise à mort. Quatre totems en carré autour du centre, deux barrières basses
 * (abris du toréador : on ne passe pas, on voit et on tire par-dessus) au milieu des deux côtés libres, les camps
 * face à face à gauche et à droite.
 * Quatre portes du toril, hors grille, au milieu de chaque bord : à chaque tour (dès le tour 2), le bison esprit
 * jaillit de l'une d'elles et traverse l'arène par le centre jusqu'à la porte d'en face (voir bisonCharge, game.js).
 * Une chaîne par rangée (y = 0 en premier) :
 *   `.` sable · `a` / `b` case de départ du joueur 1 / 2 · `O` orbe · `M` totem · `x` barrière basse (deux `x` côte à côte
 *   font une seule barrière de 2 × 1).
 */
export const BISON_PLAN = [
  '..................',
  '..................',
  '........xx........',
  '...O..........O...',
  '..................',
  '.....M......M.....',
  'aaa............bbb',
  'aaa............bbb',
  'aaa............bbb',
  'aaa............bbb',
  'aaa............bbb',
  'aaa............bbb',
  '.....M......M.....',
  '..................',
  '...O..........O...',
  '........xx........',
  '..................',
  '..................',
];
const BISON_KINDS = { M: 'totem', x: 'barriere' };
/** Portes du toril : le côté d'où part la charge, et le côté où elle finit. */
export const BISON_GATES = { N: 'S', S: 'N', W: 'E', E: 'W' };
/** Cases frappées par une charge partie de la porte `gate` : la bande des 2 cases du milieu, d'un bord à l'autre. */
export function bisonBand(map, gate) {
  const n = map.width, mid = [n / 2 - 1, n / 2], out = [];
  for (let i = 0; i < n; i++) {
    for (const m of mid) out.push(gate === 'N' || gate === 'S' ? { x: m, y: i } : { x: i, y: m });
  }
  return out;
}
function areneBison() {
  const obstacles = [], props = [], orbCells = [], startZones = { A: [], B: [] };
  BISON_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = BISON_KINDS[ch];
    // Barrière basse : un seul décor de 2 × 1 cases (en longueur), posé sur ses deux cases.
    if (kind === 'barriere') {
      obstacles.push({ x, y, kind, low: true, part: true });
      if (row[x - 1] !== ch) {
        let w = 1;
        while (row[x + w] === ch) w += 1;
        props.push({ x, y, kind, w, h: 1, size: 1 });
      }
    } else if (kind) {
      // Totems : chacun regarde vers son coin du plateau, dos au centre (`face`, en quarts de tour : la vue
      // <image>-90, -180 ou -270). Celui du bas (12,12) de face ; à droite (12,5) la vue -270 ; en haut (5,5) de dos
      // (-180) ; à gauche (5,12) la vue -90 (ces vues du totem regardent à l'inverse de celles du mât des Scribs).
      const mid = (BISON_PLAN.length - 1) / 2;
      const face = kind === 'totem' ? (x > mid ? (y > mid ? 0 : 3) : (y > mid ? 1 : 2)) : 0;
      obstacles.push({ x, y, kind, ...(LOW_KINDS.has(kind) ? { low: true } : {}), ...(face ? { face } : {}) });
    }
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
  }));
  return {
    id: 'kawap', nom: 'Arène du bison', faction: 'Kawap', width: BISON_PLAN.length, height: BISON_PLAN.length,
    // Plateau peint rond (tiles/kawap/plateau.webp) : le même sous les quatre angles, un seul suffit.
    obstacles, props, deploy: 'arene', startZones, orbCells, bison: true,
  };
}

/**
 * Atelier à vapeur (Gnomes), 17 × 17, tracé dans l'éditeur : la plate-forme d'un monte-charge dans une tour de fer
 * riveté (steampunk, poutrelles façon tour Eiffel). Un étage par tour de jeu, 0 → 1 → 2 → 3 → 2 → 1 → 0… (LIFT_CYCLE),
 * et l'arène grandit en montant :
 *  - la plate-forme (x et y de 3 à 13) est toujours là : camps, machine du centre ;
 *  - étage 1 : les ailes x < 3 et x > 13 ; étage 2 : en plus les ailes y < 3 et y > 13 ; étage 3 : les coins aussi.
 * Une case absente à cet étage est du vide (la cage du monte-charge) : infranchissable, on voit par-dessus. Un héros
 * resté sur un palier qui s'en va saute sur la plate-forme (voir liftTo dans game.js). À l'étage 0, les grilles à vapeur
 * soufflent en fin de tour de jeu.
 * Vu de dessus, une chaîne par rangée (y = 0 en premier), le joueur 1 en bas à gauche :
 *   `.` sol · `a` / `b` case de départ du joueur 1 / 2 · `O` orbe · `c` caisses · `M` machine à vapeur · `p` lampadaire ·
 *   `u` tuyaux au sol (bas : on voit par-dessus) · `g` grille à vapeur (au sol, on peut s'y tenir).
 */
export const GNOME_PLAN = [
  '.................',
  '.O.........M...g.',
  '..p..............',
  '...........bbb...',
  '....p.......bb...',
  '.c....g..u...b...',
  '.c.......O.......',
  '.................',
  '.O......M......O.',
  '.................',
  '.......O.......c.',
  '...a...u..g....c.',
  '...aa.......p....',
  '...aaa...........',
  '..............p..',
  '.g...M.........O.',
  '.................',
];
const GNOME_KINDS = { c: 'caisse', M: 'machine', p: 'poteau', u: 'tuyaux' };
/** Étage du monte-charge au tour de jeu n (1, 2, 3…). */
export const LIFT_CYCLE = [0, 1, 2, 3, 2, 1];
export const liftFloor = (tdj) => LIFT_CYCLE[(Math.max(1, tdj) - 1) % LIFT_CYCLE.length];
/** À partir de quel étage la case existe : 0 plate-forme, 1 ailes x, 2 ailes y, 3 coins. */
export function liftZone(x, y, n = GNOME_PLAN.length) {
  const inX = x >= 3 && x <= n - 4, inY = y >= 3 && y <= n - 4;
  return inX && inY ? 0 : inY ? 1 : inX ? 2 : 3;
}
/** Obstacles de l'Atelier à l'étage `floor` : ceux du plan sur les cases présentes, du vide ailleurs. */
export function liftObstacles(map, floor) {
  const n = map.width, out = map.lift.base.filter((o) => liftZone(o.x, o.y, n) <= floor);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) if (liftZone(x, y, n) > floor) out.push({ x, y, kind: 'vide', low: true, void: true, lift: true });
  }
  return out;
}
function atelier() {
  const base = [], orbCells = [], vents = [], startZones = { A: [], B: [] };
  GNOME_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = GNOME_KINDS[ch];
    if (kind) base.push({ x, y, kind, ...(kind === 'tuyaux' ? { low: true } : {}) });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'g') vents.push({ x, y });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
  }));
  const map = {
    id: 'gnome', nom: 'Atelier à vapeur', faction: 'Gnome', width: GNOME_PLAN.length, height: GNOME_PLAN.length,
    props: [], deploy: 'atelier', startZones, orbCells, vents,
    lift: { floor: 0, base },
  };
  return { ...map, obstacles: liftObstacles(map, 0) };
}

/**
 * Taille des arènes agrandies (côté en cases). Elles sont décrites en 12 × 12 plus haut (gabarits, plans), puis
 * agrandies par `enlarge`. L'aire des augures (16 × 16) garde son plan.
 */
export const ARENA_SIZES = { nain: 15, kawap: 18, elfe: 18, gnome: 17, hangar: 18, drakko: 17, hexapoda: 15, nalga: 18, devian: 18, necro: 18 };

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

/**
 * Hangar à vapeur (Gnome), 18 × 18 (16 décembre) : remplace l'Atelier à vapeur. Un hangar de machinerie steampunk : chaudières, machines, établis, et la
 * chaîne de montage au plafond qui largue des caisses de matériel (voir crates.js) sur trois points de chute, un près
 * de chaque camp et un au centre, chacun avec trois trappes possibles (en haut, au milieu, en bas), peintes sur le plateau. Le joueur 1 à gauche, le joueur 2 à droite. Symétrique par le
 * centre ((x, y) → (17 - x, 17 - y)). Une chaîne par rangée (y = 0 en premier) :
 *   `.` sol · `a` / `b` case de départ du joueur 1 / 2 · `A` / `B` base de bannière · `O` orbe · `x` trappe de largage
 *   (sol) · `K` chaudière (2 × 2) · `M` machine à vapeur · `p` pilier de fer · `c` pile de caisses (`pile`) · `E` établi (bas :
 *   on voit et on tire par-dessus) · `u` tuyaux au sol (bas).
 */
export const HANGAR_PLAN = [
  'KK................',
  'KK.....O...M....O.',
  '..................',
  '....x....x...x..p.',
  '..................',
  '..................',
  'aa.......u.p..u.bb',
  'aaa............bbb',
  'Aa..x...x..O....bb',
  'aa....O......x..bB',
  'aaa............bbb',
  'aa.u..p.u.......bb',
  '..................',
  '..................',
  '.p..x...x....x....',
  '..................',
  '.O....M...O.....KK',
  '................KK',
];
const HANGAR_KINDS = { M: 'machine', p: 'pilier', c: 'pile', E: 'etabli', u: 'tuyaux' };
const HANGAR_LOW = new Set(['etabli', 'tuyaux']);
function hangarGnome() {
  const obstacles = [], orbCells = [], bases = [], drops = [], props = [], startZones = { A: [], B: [] };
  HANGAR_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = HANGAR_KINDS[ch];
    if (kind) obstacles.push({ x, y, kind, ...(HANGAR_LOW.has(kind) ? { low: true } : {}) });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'A' || ch === 'B') bases.push({ x, y, team: ch });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
    else if (ch === 'x') drops.push({ x, y });
    // Chaudière 2 × 2 : son coin arrière est la première case `K` rencontrée (deux chaudières, une par moitié).
    else if (ch === 'K' && !props.some((p) => Math.abs(p.x - x) <= 1 && Math.abs(p.y - y) <= 1)) props.push({ x, y, kind: 'chaudiere', size: 2 });
  }));
  for (const p of props) {
    for (let dx = 0; dx < p.size; dx++) for (let dy = 0; dy < p.size; dy++) obstacles.push({ x: p.x + dx, y: p.y + dy, kind: p.kind, part: true });
  }
  // Les trois points de chute, de la gauche (camp du joueur 1) à la droite : chacun a ses trappes possibles.
  const zone = (c) => (c.x <= 5 ? 0 : c.x >= 12 ? 2 : 1);
  const dropZones = [0, 1, 2].map((z) => drops.filter((c) => zone(c) === z));
  return {
    id: 'hangar', nom: 'Hangar à vapeur', faction: 'Gnome', width: HANGAR_PLAN.length, height: HANGAR_PLAN.length,
    // Chaîne de montage : aux tours 2, 5, 8 et 11, trois caisses de matériel tombent, une par point de chute.
    obstacles, props, deploy: 'arene', startZones, orbCells, bases, dropZones, crates: true,
  };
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
  // Arène du bison : piste ronde, grille 18 × 18, le bison esprit charge à chaque tour (voir BISON_PLAN).
  // Le Désert aride (KAWAP_PLAN, desertAride) reste dans le code, hors du tirage.
  areneBison(),
  // Lac givré : dessiné à la main dans l'éditeur (voir DEVIAN_PLAN).
  lacGivre(),
  // Clairière des saisons : tracée dans l'éditeur (voir ELFE_PLAN), une saison par tour de jeu.
  clairiere(),
  // Hangar à vapeur (16 décembre) : la chaîne de montage et ses caisses de matériel (voir HANGAR_PLAN). L'ancien
  // Atelier à vapeur (le monte-charge, GNOME_PLAN) reste dans le code, hors du tirage (DRAFT_ARENAS.gnome).
  hangarGnome(),
  // Terres de lave : cinq plateformes au-dessus de la lave (voir DRAKKO_PLAN).
  terresDeLave(),
  // Marécage des profondeurs (12 bloquants) : dessiné à la main (voir NALGA_PLAN).
  maraisProfond(),
  // Sanctuaire des augures : carré en miroir, cinq pylônes et la voie de l'augure (voir AUGURES_PLAN). L'ancienne
  // Aire des augures (AIRE_PLAN, aireDesAugures) reste dans le code, hors du tirage.
  sanctuaireDesAugures(),
  // Ossuaire des âmes : relevé sur le plateau peint (voir NECRO_PLAN).
  // Nécropole : tracée dans l'éditeur (voir NECROPOLE_PLAN). L'Ossuaire des âmes (NECRO_PLAN, ossuaire) reste dans le
  // code, hors du tirage.
  necropole(),
  // Ruche d'ambre (14) : une ruche dans deux coins opposés (4 cases chacune), un cocon dans les deux autres,
  // quatre obélisques brisés en carré autour du centre. Bases de drapeau au pied des ruches.
  {
    ...arena('hexapoda', "Ruche d'ambre", 'Hexapoda', 'ruche',
      [[0, 0, 'cocon'], [3, 8, 'obelisque'], [3, 3, 'obelisque']],
      [[0, 10, 'ruche', 2], [10, 0, 'ruche', 2]]),
    // L'éveil de la ruche : dès le tour 2, Coulée de miel ou Éclosion d'un cocon, au hasard (game.js, hiveWake).
    hive: true,
    bases: [{ x: 0, y: 9, team: 'A' }, { x: 11, y: 2, team: 'B' }],
    // Les quatre coins sont pris par les ruches et les cocons : les cases à orbes sont juste à côté (provisoire).
    orbCells: [{ x: 2, y: 0 }, { x: 9, y: 11 }, { x: 3, y: 11 }, { x: 8, y: 0 }],
  },
];

/**
 * Rien de haut sur le bord du plateau : avec les quatre vues, chaque bord passe un jour au premier plan, et un
 * portail ou un décor haut posé dessus cacherait le rebord. Un portail, ou un décor haut isolé (pas un mur de
 * plusieurs cases), posé sur une case du bord recule d'une case vers le centre, si la case est libre.
 * Les bases restent où elles sont (leur bannière s'efface au premier plan, voir IsoBoard).
 */
export function insetFromRim(a) {
  if (a.lift) return a;
  const k = (x, y) => `${x},${y}`;
  const voids = new Set(a.obstacles.filter((o) => o.void).map((o) => k(o.x, o.y)));
  const inside = (x, y) => x >= 0 && y >= 0 && x < a.width && y < a.height && !voids.has(k(x, y));
  const onRim = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => !inside(x + dx, y + dy));
  const taken = new Set([...a.obstacles, ...(a.portals ?? []), ...(a.bases ?? []), ...(a.orbCells ?? []),
    ...(a.startZones?.A ?? []), ...(a.startZones?.B ?? []), ...(a.decor ?? [])].map((c) => k(c.x, c.y)));
  const cx = (a.width - 1) / 2, cy = (a.height - 1) / 2;
  const step = (c) => {
    if (!onRim(c.x, c.y)) return c;
    const sx = Math.sign(Math.round(cx - c.x)), sy = Math.sign(Math.round(cy - c.y));
    for (const [dx, dy] of [[sx, sy], [sx, 0], [0, sy]]) {
      const x = c.x + dx, y = c.y + dy;
      if ((dx || dy) && inside(x, y) && !onRim(x, y) && !taken.has(k(x, y))) {
        taken.delete(k(c.x, c.y)); taken.add(k(x, y));
        return { ...c, x, y };
      }
    }
    return c;
  };
  const alone = (o) => !a.obstacles.some((p) => p !== o && p.kind === o.kind && Math.abs(p.x - o.x) <= 1 && Math.abs(p.y - o.y) <= 1);
  const obstacles = a.obstacles.map((o) => (!o.low && !o.void && !o.part && alone(o) ? step(o) : o));
  return { ...a, obstacles, ...(a.portals ? { portals: a.portals.map(step) } : {}) };
}

/**
 * Savane des Zamba, 20 × 20, EN PRÉPARATION (13 décembre) : pas encore dans ARENAS, seulement dans DRAFT_ARENAS pour
 * le gabarit du plateau peint (node scripts/plateau-gabarit.mjs zamba). Une grande plaine de terre rouge et de touffes
 * d'herbe au soleil couchant, classique et ouverte. Une chaîne par rangée (y = 0 en premier) :
 *   `.` sol · `a` / `b` case de départ du joueur 1 / 2 · `O` orbe · `A` / `B` base de bannière du joueur 1 / 2 · `G` grand acacia parasol du centre (2 × 2) ·
 *   `R` rocher de granit (kopje) · `T` termitière · `h` touffe de hautes herbes (basse : on voit et on tire par-dessus).
 */
export const ZAMBA_PLAN = [
  'aaa..............bbb',
  'aaa..............bbb',
  'a.....hh.....R.....b',
  'a.h.......O........b',
  'a..............T...b',
  'a...R.............Bb',
  'a.......T..........b',
  'a...........h......b',
  'a..................b',
  'a........GG..O.....b',
  'a.....O..GG........b',
  'a..................b',
  'a......h...........b',
  'a..........T.......b',
  'aA.............R...b',
  'a...T..............b',
  'a........O.......h.b',
  'a.....R.....hh.....b',
  'aaa..............bbb',
  'aaa..............bbb',
];
const ZAMBA_KINDS = { R: 'kopje', T: 'termitiere', h: 'herbes' };
function savaneZamba() {
  const obstacles = [], props = [], orbCells = [], bases = [], startZones = { A: [], B: [] };
  ZAMBA_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    const kind = ZAMBA_KINDS[ch];
    if (ch === 'G') {
      obstacles.push({ x, y, kind: 'acacia', part: true });
      if (!props.length) props.push({ x, y, kind: 'acacia', size: 2 });
    } else if (kind) obstacles.push({ x, y, kind, ...(kind === 'herbes' ? { low: true } : {}) });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'A' || ch === 'B') bases.push({ x, y, team: ch });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
  }));
  return {
    id: 'zamba', nom: 'Savane du grand acacia', faction: 'Zamba', width: ZAMBA_PLAN.length, height: ZAMBA_PLAN.length,
    // Pas de portail : une bannière par camp (capture de bannière).
    obstacles, props, deploy: 'arene', startZones, orbCells, bases, migration: true,
  };
}
DRAFT_ARENAS.zamba = savaneZamba();

/**
 * Verrière des constellations (Kosmo), 18 × 18, EN PRÉPARATION (14 décembre) : seulement dans DRAFT_ARENAS, elle se
 * joue par ?arene=kosmo. Un plateau carré de verre posé sur le ciel ; c'est le décor peint autour (le socle) qui
 * dessine une étoile, symétrique autour du plateau. Symétrique par le centre ((x, y) → (17 - x, 17 - y)).
 * Une chaîne par rangée (y = 0 en premier) :
 *   `.` sol · `a` / `b` case de départ du joueur 1 / 2 · `O` orbe · `A` / `B` base de bannière du joueur 1 / 2 ·
 *   `C` cristal d'étoile · `T` lunette d'or (télescope).
 */
export const KOSMO_PLAN = [
  '..................',
  '.a..............T.',
  'aa.......b......b.',
  '.aaO.........C..bb',
  'aa...C.........bb.',
  '...a......T.....bb',
  '...a....b.....b...',
  'aa............b...',
  'Aaa......O.C....bb',
  'aa....C.O......bbB',
  '...a............bb',
  '...a.....a....b...',
  'aa.....T......b...',
  '.aa.........C...bb',
  'aa..C.........Obb.',
  '.a......a.......bb',
  '.T..............b.',
  '..................',
];
const KOSMO_KINDS = { C: 'cristal', T: 'lunette' };
function verriereKosmo() {
  const obstacles = [], orbCells = [], bases = [], startZones = { A: [], B: [] };
  KOSMO_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    if (KOSMO_KINDS[ch]) obstacles.push({ x, y, kind: KOSMO_KINDS[ch] });
    else if (ch === 'O') orbCells.push({ x, y });
    else if (ch === 'A' || ch === 'B') bases.push({ x, y, team: ch });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
  }));
  return {
    id: 'kosmo', nom: 'Verrière des constellations', faction: 'Kosmo', width: KOSMO_PLAN.length, height: KOSMO_PLAN.length,
    // Pluie de météorites : dès le tour 2, trois météorites frappent chacune une zone de 3 × 3 (voir game.js).
    obstacles, props: [], deploy: 'arene', startZones, orbCells, bases, meteors: true,
  };
}
DRAFT_ARENAS.kosmo = verriereKosmo();

/**
 * Citadelle du Soleil (Qomirs), 16 × 16, EN PRÉPARATION (19 décembre) : seulement dans DRAFT_ARENAS, pour le gabarit du
 * plateau peint (node scripts/plateau-gabarit.mjs --bordure=2 qomirs) ; elle se joue par ?arene=qomirs. Une esplanade
 * de pierre blanche au sommet d'une cité inca, bordée de piliers de jade et de cordelettes à nœuds. Ni bannière, ni
 * portail, ni orbe : la partie se joue aux points. Tous les décors sont bas (on voit et on tire par-dessus).
 * Symétrique par le centre ((x, y) → (15 - x, 15 - y)). Une chaîne par rangée (y = 0 en premier) :
 *   `.` sol · `a` / `b` case de départ du joueur 1 / 2 · `P` grosse perle de jade · `p` pavé herbu.
 */
export const QOMIRS_PLAN = [
  'aa............bb',
  'a.....p.....P..b',
  'a..P.......p...b',
  'a.......P......b',
  'a.p.........p..b',
  'a.....pP.......b',
  'a..........P...b',
  'a...P...p......b',
  'a......p...P...b',
  'a...P..........b',
  'a.......Pp.....b',
  'a..p.........p.b',
  'a......P.......b',
  'a...p.......P..b',
  'a..P.....p.....b',
  'aa............bb',
];
const QOMIRS_KINDS = { P: 'perle', p: 'pave' };
function citadelleQomirs() {
  const obstacles = [], startZones = { A: [], B: [] };
  QOMIRS_PLAN.forEach((row, y) => [...row].forEach((ch, x) => {
    if (QOMIRS_KINDS[ch]) obstacles.push({ x, y, kind: QOMIRS_KINDS[ch], low: true });
    else if (ch === 'a' || ch === 'b') startZones[ch.toUpperCase()].push({ x, y });
  }));
  return {
    id: 'qomirs', nom: 'Citadelle du Soleil', faction: 'Qomirs', width: QOMIRS_PLAN.length, height: QOMIRS_PLAN.length,
    // Offrande au Soleil : à chaque fin de tour, chaque camp offre le sang ou l'énergie d'un héros (voir game.js).
    obstacles, props: [], deploy: 'arene', startZones, orbCells: [], bases: [], offrande: true,
  };
}
DRAFT_ARENAS.qomirs = citadelleQomirs();

// L'ancien Atelier à vapeur, hors du tirage (le Hangar à vapeur l'a remplacé) : il se joue par « ?arene=atelier »
// (« ?arene=gnome » ouvre le Hangar, voir drawArena).
DRAFT_ARENAS.gnome = atelier();
DRAFT_ARENAS.atelier = DRAFT_ARENAS.gnome;

export const ARENAS = BASE_ARENAS.map((a) => insetFromRim(ARENA_SIZES[a.id] ? enlarge(a, ARENA_SIZES[a.id]) : a));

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
