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
 * tirs, des sorts, des soins ni des compétences). Les tas d'os de l'aire des augures.
 */
export const LOW_KINDS = new Set(['ossements']);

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
// pour former un abri ou un couloir. Et sa disposition de déploiement : bord (lave, désert, ossuaire), coins (clairière, lac),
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

export const ARENAS = [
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
  // Désert (4) : presque nu, deux tipis et deux totems qui bouchent la vue.
  arena('kawap', 'Désert aride', 'Kawap', 'bord',
    [[4, 3, 'tipi'], [3, 8, 'totem']]),
  // Lac givré (9) : l'épave d'un drakkar prise dans la glace (4 cases), deux congères en L autour d'une pierre
  // runique, deux blocs de glace.
  arena('devian', 'Lac givré', 'Dévian', 'coins',
    [[3, 2, 'rune'], [3, 4, 'monticule'], [4, 3, 'monticule'], [2, 8, 'glace']],
    [[5, 5, 'epave', 2]]),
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
  // Marécage (6) : grandes algues, coraux, deux souches noyées au centre.
  arena('nalga', 'Marécage des profondeurs', 'Nalga', 'postes',
    [[3, 4, 'algue'], [4, 8, 'corail'], [5, 6, 'souche']]),
  // Aire des augures (12) : cinq pitons reliés par des ponts au-dessus des nuages (voir aireDesAugures()).
  // Les tas d'os sont bas : infranchissables, mais ils ne coupent pas la ligne de vue.
  aireDesAugures(),
  // Ossuaire (10) : un mausolée au centre (4 cases), deux paires de pierres tombales, deux cages de gibet.
  arena('necro', 'Ossuaire des âmes', 'Nécro', 'bord',
    [[3, 3, 'tombe'], [4, 3, 'tombe'], [2, 8, 'gibet']],
    [[5, 5, 'mausolee', 2]]),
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
