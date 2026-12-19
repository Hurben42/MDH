/**
 * Habillage des arènes (src/engine/maps.js) : ce que le plateau dessine pour chacune.
 * Les images viennent de src/assets/tiles/<arène>/ (docs/prompts-arenes.md) ;
 * tant qu'une image manque, le plateau dessine l'élément à la main avec les couleurs du thème.
 *
 * Un thème :
 *  - backdrop  : fond de l'écran autour du plateau (CSS), sobre pour que le plateau ressorte ;
 *  - floorMix  : étendue des taches du sol, si les réglages par défaut ne conviennent pas (voir buildTerrain) ;
 *  - floorTone : { sat, light } pour adoucir un sol trop chargé (saturation et luminosité, 1 = inchangé) ;
 *  - ground, alt : les deux couleurs du sol courant et celles de ses taches (damier discret) ; grid : traits de la grille ;
 *  - bridge    : couleurs des cases de pont (`bridges` de la carte) tant que l'image `pont` manque ;
 *  - move, path, moveEdge : surlignage des cases de déplacement, du chemin survolé, et contour de la zone atteignable,
 *                quand le jaune habituel se perd dans le sol (désert) ; tones : { « r, g, b » → « r, g, b » }, la même
 *                substitution pour les teintes d'action (portée d'un bond, d'une fuite…) ;
 *  - obstacles : décor de chaque `kind` de la carte : { tile, width, maxHeight, base } pour l'image (voir IsoBoard),
 *                { shape, colors, height } pour le rendu dessiné, et `anim` s'il porte une animation (arbre en feu) ;
 *  - decor     : petits décors au sol, sans effet de jeu : { tile, chance } ;
 *  - animated  : LES TUILES ANIMÉES de l'arène (voir ci-dessous) ;
 *  - ambient   : particules sur tout l'écran (neige, braises, sable…) ;
 *  - mist      : nappe qui apparaît quelques secondes sur une zone du plateau, disparaît, puis revient ailleurs.
 *
 * Tuiles animées. C'est une classe à part, reconnaissable partout au préfixe `anim-` :
 *  - ici, dans `animated` : { name: 'anim-…', on, chance, fallback, loop?, every?, width? } ;
 *  - dans les fichiers : src/assets/tiles/<arène>/anim-….png (bande d'images) et anim.json, écrits par
 *    `scripts/fx-sheet.py --tuiles <arène>` ;
 *  - sur le plateau : la case porte `cell.anim` (voir buildTerrain dans IsoBoard).
 * `on` : où la tuile peut apparaître ('alt' = dans les taches du sol, 'ground' = sur le sol courant, 'any').
 * `chance` : part des cases concernées. `loop` : animation continue (eau, flammes) ; sinon elle se joue une fois
 * toutes les `every` secondes environ (fissure, bulle), chaque case à son rythme.
 * `idle: false` : rien n'est dessiné au repos (sinon la première image reste affichée entre deux animations).
 * `fallback` : animation dessinée à la main tant que la bande manque ('glint', 'bubble', 'crack', 'flame', 'ripple').
 */

const block = (colors, height = 1.8) => ({ shape: 'block', colors, height });
const tall = (colors, height = 2.8) => ({ shape: 'block', colors, height, inset: 0.22 });
const tree = (colors) => ({ shape: 'tree', colors });
const mound = (colors, height = 1.2) => ({ shape: 'mound', colors, height });
/** Réglages d'image par défaut d'un obstacle : largeur visible et hauteur max en cases, bas du socle. */
const img = (tile, width = 0.95, maxHeight = 1.6, base = 0.8) => ({ tile, width, maxHeight, base });

export const ARENA_THEMES = {
  nain: {
    backdrop: 'radial-gradient(ellipse at 50% 40%, #4a4038, #17120f 75%)',
    ground: ['#7d7468', '#746b60'], alt: ['#5f5a56', '#57524e'], grid: 'rgba(20, 16, 12, 0.3)',
    // Sol chargé et de la même teinte que les statues : taches de mithril rares, sol éteint pour que le décor ressorte.
    floorMix: { core: 0.24, edge: 0.31, stray: 0.97 },
    floorTone: { sat: 0.5, light: 0.78 },
    obstacles: {
      statue: { ...img('statue', 0.83, 1.98, 0.83), ...tall(['#d8b25a', '#8f8475', '#6e6558']) },
      // Le gisement brille : éclat dessiné par le jeu (la bande `anim-eclat` montre un cristal entier, posé au sol).
      gisement: { ...img('gisement', 0.98, 1.3, 0.9), ...mound(['#9fd8e8', '#6c7a86', '#4d5861']), anim: { name: 'anim-scintille', fallback: 'glint', every: 3, at: [0.04, -0.62] } },
      colosse: { ...img('colosse', 0.78, 1.92, 0.45), ...tall(['#e3bd62', '#8f8475', '#6e6558'], 4.2) },
    },
    decor: [{ tile: 'decor-outils', chance: 0.03, width: 0.5 }, { tile: 'decor-chariot', chance: 0.025, width: 0.55 }],
    animated: [
      { name: 'anim-mithril', on: 'alt', chance: 0.12, fallback: 'glint', every: 5, width: 0.6 },
      { name: 'anim-eclat', on: 'ground', chance: 0.015, fallback: 'glint', every: 6, width: 0.42 },
    ],
    ambient: { move: 'float', count: 26, colors: ['#ffe9a8', '#bfeeff'], size: 1.6, speed: 0.5 },
    mist: { color: '150, 130, 105', every: 16, lasts: 6, radius: 2.2 },
  },
  kawap: {
    backdrop: 'linear-gradient(180deg, #e8b46a 0%, #d99a52 45%, #a8683a 100%)',
    ground: ['#e2bf82', '#dab678'], alt: ['#cfa468', '#c69b60'], grid: 'rgba(90, 55, 20, 0.25)',
    // Sable jaune et orange : le jaune des déplacements y disparaît. Ici ils sont turquoise, avec un contour.
    move: 'rgba(20, 184, 196, 0.5)', path: 'rgba(190, 250, 255, 0.92)', moveEdge: '#0e7490',
    tones: { '250, 204, 21': '20, 184, 196' },
    obstacles: {
      // Barrière basse du toréador (Arène du bison) : planches et pisé, à hauteur de hanche. Image à venir.
      // Barrière basse de 2 × 1 cases (un seul décor) : son image couvre toute l'emprise, vue en long.
      barriere: { ...img('barriere', 1, 1, 1), shape: 'fence', colors: ['#e2c79a', '#b78a55', '#8a6238'], height: 0.32, low: true },
      tipi: { ...img('tipi', 1.3, 2, 1.12), ...tall(['#f0dcb4', '#c9a36c', '#a57f4c'], 3) },
      // Le totem est mesuré ailes comprises : sa largeur dépasse la case, son socle n'en occupe que les deux tiers.
      totem: { ...img('totem', 1.15, 2.2, 0.72), ...tall(['#c0462e', '#8a5a2b', '#6e4520'], 3.2) },
      // Rocher de grès : image du jeu (rocher.png, jamais peint sur le plateau, docs/prompts-arenes.md) ; monticule
      // au trait tant qu'elle manque.
      rocher: { ...img('rocher', 0.8, 1.2, 0.86), ...mound(['#d08a52', '#b0683a', '#8a4f2a'], 1.6) },
    },
    decor: [{ tile: 'decor-squelette', chance: 0.04, width: 0.6 }, { tile: 'decor-cactus', chance: 0.06, width: 0.45 }],
    // Plateau peint (sol seul) : touffes d'herbe sèche et cailloux semés sur le sable libre.
    scatter: [
      { tile: 'decor-herbe-1', chance: 0.05, width: 0.45 },
      { tile: 'decor-herbe-2', chance: 0.06, width: 0.4 },
      { tile: 'decor-cailloux', chance: 0.04, width: 0.34 },
    ],
    animated: [{ name: 'anim-sable', on: 'alt', chance: 0.14, fallback: 'ripple', every: 7, width: 0.6, idle: false }],
    ambient: { move: 'drift', count: 34, colors: ['#f6dfae', '#e9c98c'], size: 1.4, speed: 1.6, shape: 'streak' },
    mist: { color: '226, 190, 130', every: 13, lasts: 5, radius: 2.4 },
  },
  devian: {
    backdrop: 'linear-gradient(180deg, #9db8d0 0%, #6f8fae 50%, #33475e 100%)',
    ground: ['#e8f1f7', '#dde9f1'], alt: ['#a9d3ea', '#9dcbe4'], grid: 'rgba(40, 70, 100, 0.25)',
    // Glace bleue : le bleu clair du joueur 1 s'y perd. Ses zones (déploiement) passent en bleu nuit, le rouge fonce aussi.
    zoneA: 'rgba(16, 32, 120, 0.72)', zoneB: 'rgba(170, 20, 30, 0.68)',
    // Une seule peinture (le lac, sol seul, rive en étoile) : le jeu pose tous les décors, en 4 vues
    // (rune-90.png… : docs/prompts-arenes.md, « Lac givré »).
    obstacles: {
      monticule: { ...img('monticule', 0.98, 1.2, 0.8) },
      glace: { ...img('glace', 0.92, 1.5, 0.82) },
      rune: { ...img('rune', 0.9, 1.8, 0.8) },
      epave: { ...img('epave', 1, 1.6, 0.9) },
    },
    decor: [{ tile: 'decor-neige', chance: 0.08, width: 0.45 }, { tile: 'decor-glacons', chance: 0.06, width: 0.4 }],
    animated: [
      { name: 'anim-glace', on: 'alt', chance: 0.16, fallback: 'crack', every: 9, width: 0.66 },
      { name: 'anim-bulle', on: 'alt', chance: 0.1, fallback: 'bubble', every: 6, width: 0.6 },
    ],
    ambient: { move: 'fall', count: 70, colors: ['#ffffff', '#e6f3ff'], size: 2.2, speed: 0.7 },
    mist: { color: '225, 240, 255', every: 12, lasts: 6, radius: 2.6 },
  },
  elfe: {
    backdrop: 'radial-gradient(ellipse at 50% 35%, #7fae62, #1d3a24 80%)',
    ground: ['#86b35a', '#7daa52'], alt: ['#a9c46a', '#a0bc62'], grid: 'rgba(30, 45, 15, 0.28)',
    obstacles: {
      arbre: { ...img('arbre', 1.3, 2.4, 0.9), ...tree(['#5b3a1e', '#6fbf4e', '#2f6b26']) },
      colonne: { ...img('colonne', 0.8, 2.4, 0.9), ...tall(['#f2efe6', '#cfcabb', '#aaa594'], 3) },
      statue: { ...img('statue', 0.98, 2.3, 0.9), ...tall(['#b9c7a6', '#8f9a86', '#6f7a68'], 2.8) },
      // Buisson (bas : on voit et on tire par-dessus), dessiné par le jeu tant qu'il n'a pas d'image.
      buisson: { ...img('buisson', 0.45, 0.5, 0.5), ...mound(['#5f9a44', '#447a30', '#2f5a22'], 0.75) },
      // Chêne ancestral (2 × 2, au centre de l'îlot) : 4 saisons × 4 vues (chene-ete-90.png…).
      chene: { ...img('chene', 1.45, 2.8, 0.9) },
      // Rocher moussu, dessiné par le jeu tant qu'il n'a pas d'image.
      rocher: { ...img('rocher', 0.81, 1.17, 0.7), ...mound(['#9aa08a', '#7a8070', '#5c6254'], 0.7) },
    },
    decor: [{ tile: 'decor-fleurs', chance: 0.1, width: 0.5 }, { tile: 'decor-champignons', chance: 0.05, width: 0.45 }],
    animated: [{ name: 'anim-fleurs', on: 'any', chance: 0.06, fallback: 'glint', every: 7, width: 0.6 }],
    ambient: { move: 'fall', count: 30, colors: ['#ffd3e2', '#fff3b0', '#d8f0a8'], size: 2.6, speed: 0.35, shape: 'petal' },
    mist: { color: '255, 246, 190', every: 15, lasts: 6, radius: 2.2 },
    // Clairière des saisons : ce qui change d'une saison à l'autre (le printemps est le thème ci-dessus).
    // Les plateaux peints de chaque saison viendront remplacer le sol (docs/prompts-arenes.md).
    seasons: {
      ete: {
        backdrop: 'radial-gradient(ellipse at 50% 35%, #d8c46a, #3a3a1c 80%)',
        ambient: { move: 'rise', count: 26, colors: ['#fff3b0', '#ffe08a'], size: 1.6, speed: 0.3 },
        mist: { color: '255, 236, 160', every: 12, lasts: 6, radius: 2.6 },
      },
      automne: {
        backdrop: 'radial-gradient(ellipse at 50% 35%, #c8843a, #3a2414 80%)',
        ambient: { move: 'fall', count: 40, colors: ['#f59e0b', '#d8742a', '#b8401e', '#e8b84a'], size: 3, speed: 0.4, shape: 'petal' },
        mist: { color: '255, 200, 140', every: 15, lasts: 6, radius: 2.2 },
      },
      hiver: {
        backdrop: 'radial-gradient(ellipse at 50% 35%, #b8cfe0, #1e2a34 80%)',
        ambient: { move: 'fall', count: 70, colors: ['#ffffff', '#e6f3ff'], size: 2.2, speed: 0.6 },
        mist: { color: '230, 244, 255', every: 10, lasts: 6, radius: 2.4 },
      },
    },
  },
  gnome: {
    backdrop: 'radial-gradient(ellipse at 50% 40%, #6b5a48, #1c1713 78%)',
    ground: ['#8b7f72', '#82766a'], alt: ['#a0764a', '#976e44'], grid: 'rgba(20, 14, 8, 0.32)',
    // Dalles, caisses et machines sont toutes cuivrées : sol éteint et peu de plaques à grille.
    floorMix: { core: 0.24, edge: 0.31, stray: 0.97 },
    floorTone: { sat: 0.5, light: 0.8 },
    obstacles: {
      poteau: { ...img('poteau', 0.5, 2.3, 0.85), ...tall(['#f3c969', '#5b5148', '#463e37'], 3.2) },
      caisse: { ...img('caisse', 0.92, 1.4, 0.88), ...block(['#a8713a', '#8a5a2b', '#6e4520'], 1.6) },
      machine: { ...img('machine', 1, 2, 0.92), ...block(['#b98a4e', '#6f6a66', '#55504c'], 2.4), anim: { name: 'anim-vapeur', fallback: 'bubble', loop: true, width: 0.26, at: [0.02, -0.89] } },
      // Tuyaux au sol : bas, on voit et on tire par-dessus (image à venir).
      tuyaux: { ...img('tuyaux', 0.9, 0.8, 0.85), ...mound(['#b98a4e', '#8a6232', '#5e4020'], 0.5) },
    },
    decor: [{ tile: 'decor-rouages', chance: 0.03, width: 0.5 }, { tile: 'decor-boulons', chance: 0.025, width: 0.45 }],
    // Grilles à vapeur : seulement sur les cases du plan (`map.vents`), pas semées au hasard.
    animated: [{ name: 'anim-grille', on: 'vent', chance: 1, fallback: 'bubble', every: 6, width: 0.63 }],
    ambient: { move: 'rise', count: 22, colors: ['#e8e2d6', '#cfc6b6'], size: 3.4, speed: 0.35 },
    mist: { color: '230, 224, 212', every: 10, lasts: 4, radius: 1.8 },
  },
  // Hangar à vapeur (Gnomes, en préparation) : une peinture (le sol et ses trappes), le jeu pose les décors en 4 vues
  // (docs/prompts-hangar.md) ; en attendant leurs images, des blocs aux couleurs du hangar.
  hangar: {
    backdrop: 'radial-gradient(ellipse at 50% 40%, #6b5a48, #1c1713 78%)',
    ground: ['#8b7f72', '#82766a'], alt: ['#a0764a', '#976e44'], grid: 'rgba(20, 14, 8, 0.32)',
    obstacles: {
      chaudiere: { ...img('chaudiere', 1, 2.2, 0.9), ...block(['#c9a25a', '#5a4e44', '#40372f'], 2.6), anim: { name: 'anim-vapeur', fallback: 'bubble', loop: true, width: 0.3, at: [0.02, -1.1] } },
      machine: { ...img('machine', 1.05, 2.1, 0.9), ...block(['#b98a4e', '#6f6a66', '#55504c'], 2.2) },
      pilier: { ...img('pilier', 0.8, 2.9, 0.88), ...tall(['#7c7470', '#4f4843', '#3a3430'], 3.4) },
      pile: { ...img('pile', 1.0, 1.7, 0.9), ...block(['#a8713a', '#8a5a2b', '#6e4520'], 1.7) },
      etabli: { ...img('etabli', 0.95, 0.9, 0.86), ...mound(['#a0764a', '#7a5532', '#553a22'], 0.6) },
      tuyaux: { ...img('tuyaux', 0.9, 0.8, 0.85), ...mound(['#b98a4e', '#8a6232', '#5e4020'], 0.5) },
      // Caisse de matériel larguée par la chaîne de montage (crates.js) : on l'ouvre au contact.
      materiel: { ...img('caisse', 0.8, 1.2, 0.86), ...block(['#d9a85a', '#9a6a32', '#6e4a22'], 1.3) },
    },
    decor: [],
    animated: [],
    ambient: { move: 'rise', count: 22, colors: ['#e8e2d6', '#cfc6b6'], size: 3.4, speed: 0.35 },
    mist: { color: '230, 224, 212', every: 10, lasts: 4, radius: 1.8 },
  },
  drakko: {
    backdrop: 'radial-gradient(ellipse at 50% 40%, #5a2a1c, #170c09 78%)',
    ground: ['#6a5a52', '#62534b'], alt: ['#8a3a22', '#7e3520'], grid: 'rgba(20, 10, 8, 0.3)',
    // Longues passerelles du champ de lave, en attendant leur image (passerelle-droite, passerelle-gauche) : fer noir.
    bridge: ['#3e3532', '#352d2a'],
    obstacles: {
      poteau: { ...img('poteau', 0.434, 1.4, 0.4), ...tall(['#6e4a2e', '#4e3420', '#3a2618'], 2.6) },
      // Terres de lave à plateformes : pics de fer (bas : on voit et on tire par-dessus), tas de ferraille rouillée,
      // poteau calciné enchaîné. Des images du jeu (docs/prompts-arenes.md), jamais peintes sur le plateau.
      // Pics : une dalle 2:1 posée comme le socle d'orbe, son centre (`plate`, en parts de l'image) sur celui de la
      // case et sa largeur (`plate.w` de l'image) sur celle de la case (docs/gabarits/pics-drakko.png).
      pics: { ...img('pics', 1, 1, 1), plate: { cx: 0.4992, cy: 0.6902, w: 0.9984 }, ...mound(['#3a3330', '#24201e', '#7a2a16'], 0.9) },
      ferraille: { ...img('ferraille', 0.49, 0.7, 0.44), ...block(['#7a4a2a', '#4e3020', '#2e2018'], 1.3) },
      chaines: { ...img('chaines', 0.85, 2.4, 0.9), ...tall(['#2e2a28', '#1c1918', '#7a2a16'], 2.6) },
    },
    // Pics du centre abaissés (le centre est ouvert) : leur image au ras du sol, si elle existe.
    gateDecor: { tile: 'pics-bas', width: 1, plate: { cx: 0.4992, cy: 0.4906, w: 0.9984 } }, // même dalle, pics rentrés
    decor: [{ tile: 'decor-os', chance: 0.05, width: 0.55 }],
    animated: [
      { name: 'anim-lave', on: 'alt', chance: 0.2, fallback: 'bubble', every: 5, width: 0.6 },
      { name: 'anim-flammes', on: 'ground', chance: 0.03, fallback: 'flame', loop: true, width: 0.5 },
    ],
    ambient: { move: 'rise', count: 40, colors: ['#ffb24a', '#ff7a2a', '#ffe08a'], size: 1.8, speed: 0.6 },
    mist: { color: '60, 44, 40', every: 14, lasts: 5, radius: 2.2 },
  },
  nalga: {
    backdrop: 'radial-gradient(ellipse at 50% 40%, #2f4a44, #0f1716 78%)',
    ground: ['#5f7350', '#586c4a'], alt: ['#3f6f73', '#39686c'], grid: 'rgba(10, 30, 25, 0.32)',
    obstacles: {
      algue: { ...img('algue', 0.95, 2.2, 0.9), ...tree(['#2f4a3a', '#6fae7a', '#6a4a8a']) },
      corail: { ...img('corail', 1, 1.7, 0.9), ...mound(['#a070c0', '#7a5296', '#5c3e74'], 1.8) },
      souche: { ...img('souche', 1.05, 1.6, 0.9), ...block(['#6a5a48', '#4e4234', '#3c3328'], 1.6) },
      // Marécage des profondeurs (11 décembre) : chaque décor a son visage d'en bas (<image>-bas), voir IsoBoard.
      paletuvier: { ...img('paletuvier', 1, 2.2, 0.9), ...tree(['#3b2f22', '#4f7a3a', '#2f4a2a']) },
      roseaux: { ...img('roseaux', 0.9, 2, 0.88), ...tall(['#7f9a3c', '#5f7a2c', '#45591f'], 2.4) },
      // Décor en L de 3 cases (barrière de bois pourri · colonnes d'acropole) : une image par orientation à l'écran
      // (colonnade-haut, -droite, -bas, -gauche : le coin vide de son carré de 2 × 2) ; en attendant, des murs.
      colonnade: { tile: 'colonnade', width: 1, maxHeight: 1.5, base: 1, lShape: true, ...block(['#8a8f7c', '#6a6f5e', '#4f5346'], 2.6) },
    },
    decor: [{ tile: 'decor-nenuphar', chance: 0.08, width: 0.55 }, { tile: 'decor-coquillage', chance: 0.05, width: 0.45 }],
    animated: [
      { name: 'anim-eau', on: 'alt', chance: 0.25, fallback: 'ripple', loop: true, width: 0.82 },
      { name: 'anim-vase', on: 'ground', chance: 0.05, fallback: 'bubble', every: 6, width: 0.7 },
    ],
    ambient: { move: 'float', count: 30, colors: ['#b6ffb0', '#d7b6ff'], size: 2, speed: 0.4 },
    mist: { color: '150, 200, 150', every: 11, lasts: 6, radius: 2.6 },
  },
  // Sanctuaire des augures (et l'ancienne Aire des augures : pitons de grès ocre reliés par des ponts). Nids, perchoirs, pierres levées couvertes de runes vertes griffonnées, tas d'os et crânes d'oiseaux.
  scribs: {
    backdrop: 'radial-gradient(ellipse at 50% 38%, #6d7f95, #2a3446 62%, #121823 100%)',
    ground: ['#c9a676', '#c19e6e'], alt: ['#a98457', '#a17c50'], grid: 'rgba(60, 36, 16, 0.3)',
    // Sable ocre : le jaune des déplacements s'y perd, comme au désert. Ici ils sont turquoise, avec un contour.
    move: 'rgba(20, 184, 196, 0.5)', path: 'rgba(190, 250, 255, 0.92)', moveEdge: '#0e7490',
    tones: { '250, 204, 21': '20, 184, 196' },
    // Ponts (cases `bridges` de la carte) : planches, tant que l'image `pont` manque.
    bridge: ['#8a5f36', '#7c5430'],
    obstacles: {
      menhir: { ...img('menhir', 0.72, 2, 0.86), foot: true, ...tall(['#b9ab92', '#8d806b', '#6b604f'], 2.6) },
      perchoir: { ...img('perchoir', 0.7, 2.4, 0.88), ...tall(['#8a5f36', '#6b4626', '#4f331b'], 3) },
      ossements: { ...img('ossements', 0.85, 0.9, 0.86), ...mound(['#efe6d2', '#cfc3a8', '#a89b80'], 0.7) },
      // Le Grand nid : une couronne de branches de 2 × 2 cases, son œuf au milieu.
      nid: { ...img('nid', 0.8, 1.5, 0.74), ...mound(['#9b7447', '#755532', '#553b22'], 2.2) },
      // Sanctuaire des augures : le Grand nid au centre (nid-totem) et les pylônes (mâts à l'aigle), en 4 vues.
      'nid-totem': { ...img('nid-totem', 1, 1.6, 0.86), foot: true, ...mound(['#9b7447', '#755532', '#553b22'], 1.6) },
      pylone: { ...img('pylone', 0.95, 2.8, 0.86), foot: true, ...tall(['#d0a45a', '#a77d3c', '#7a5a2a'], 2.6) },
    },
    decor: [{ tile: 'decor-plumes', chance: 0.05, width: 0.45 }, { tile: 'decor-crane', chance: 0.03, width: 0.4 }],
    // Pas d'animation au sol : les glyphes et les brasiers se confondaient avec les cases à orbes (archivés dans
    // docs/archives/scribs-anim-sol/).
    animated: [],
    // Plumes qui tombent en tournoyant, et un banc de nuages qui traverse le plateau de temps en temps.
    ambient: { move: 'fall', count: 22, colors: ['#f4efe4', '#d9c6a4', '#8c6a4a'], size: 2.6, speed: 0.3, shape: 'petal' },
    mist: { color: '235, 240, 248', every: 14, lasts: 6, radius: 2.6 },
  },
  necro: {
    backdrop: 'radial-gradient(ellipse at 50% 40%, #243a3a, #0a1012 78%)',
    ground: ['#5d5a63', '#56535c'], alt: ['#3d5552', '#384f4c'], grid: 'rgba(8, 20, 20, 0.32)',
    obstacles: {
      tombe: { ...img('tombe', 0.85, 1.6, 0.86), ...tall(['#a9a6b0', '#7c7985', '#5e5b66'], 2.2) },
      gibet: { ...img('gibet', 0.9, 2.3, 0.88), ...tall(['#5a4636', '#3e3026', '#2c221b'], 3) },
      mausolee: { ...img('mausolee', 1, 2.3, 0.96), ...block(['#8e8a98', '#66626f', '#4c4955'], 3.4) },
      // Nécropole : statue d'ange (haute) et crypte (trappe au ras du sol, basse), en 4 vues (scripts/necro-sheets.py).
      ange: { ...img('ange', 0.8, 2.1, 0.88), ...tall(['#cfc9bb', '#a39d90', '#7d786d'], 2.6) },
      crypte: { ...img('crypte', 1, 0.9, 0.95), ...block(['#5b5566', '#433e4d', '#322e3a'], 0.6) },
      // Tas d'os (bas) : le petit décor d'ossements, en plus grand, en attendant le plateau repeint.
      ossements: { ...img('decor-ossements', 0.8, 0.8, 0.8), ...mound(['#efe6d2', '#cfc3a8', '#a89b80'], 0.7) },
      // Orbite du crâne : la fosse à crâne est peinte sur le plateau ; le jeu n'y dessine que des âmes (feux follets
      // qui montent de la fosse, sans image : voir 'souls' dans IsoBoard).
      // Chaîne scellée au sol (Ossuaire) : peinte sur le plateau, basse ; rien à dessiner.
      chaine: { shape: 'none' },
      orbite: { shape: 'none', anim: { name: 'ames-fosse', fallback: 'souls', loop: true, loopMs: 6000, at: [0, -0.12] } },
    },
    decor: [{ tile: 'decor-ossements', chance: 0.05, width: 0.5 }, { tile: 'decor-bougies', chance: 0.04, width: 0.4 }],
    // Une dalle fendue d'où une âme s'échappe de temps en temps, puis y retourne.
    animated: [{ name: 'anim-ames', on: 'alt', chance: 0.07, fallback: 'flame', every: 7, width: 0.75 }],
    ambient: { move: 'rise', count: 30, colors: ['#7ff5e0', '#c9fff4'], size: 1.8, speed: 0.35 },
    mist: { color: '120, 220, 200', every: 12, lasts: 6, radius: 2.4 },
  },
  // Ruche d'ambre : cour de grès ensablée, colonisée par la ruche. Plateau peint hexagonal (le quadrillage au centre).
  hexapoda: {
    backdrop: 'radial-gradient(ellipse at 50% 40%, #6b4420, #1c1108 78%)',
    ground: ['#e0b56e', '#d9ad66'], alt: ['#c98f4a', '#c18744'], grid: 'rgba(80, 45, 10, 0.3)',
    // Sable doré : le jaune des déplacements s'y perd, comme au désert. Ici ils sont turquoise, avec un contour.
    move: 'rgba(20, 184, 196, 0.5)', path: 'rgba(190, 250, 255, 0.92)', moveEdge: '#0e7490',
    tones: { '250, 204, 21': '20, 184, 196' },
    obstacles: {
      cocon: { ...img('cocon', 0.8, 1.7, 0.9), ...tall(['#f1e6cf', '#d2bf9a', '#a8926b'], 2.2) },
      obelisque: { ...img('obelisque', 0.85, 2.2, 0.8), ...tall(['#e0b56e', '#b98a48', '#8a6330'], 3) },
      // La ruche est un monticule rond : son pied tient dans le losange de ses 2 × 2 cases (largeur et base réduites),
      // sans déborder sur la bordure du plateau.
      ruche: { ...img('ruche', 0.74, 1.8, 0.72), ...block(['#d9a85c', '#b07f3c', '#825a26'], 3.2) },
    },
    decor: [{ tile: 'decor-mue', chance: 0.04, width: 0.5 }, { tile: 'decor-lanterne', chance: 0.03, width: 0.35 }],
    // Une alvéole du sol dont la résine fait une bulle de temps en temps.
    animated: [{ name: 'anim-resine', on: 'alt', chance: 0.06, fallback: 'bubble', every: 6, width: 0.8 }],
    ambient: { move: 'drift', count: 26, colors: ['#f6d58a', '#f59e0b'], size: 1.4, speed: 1.1, shape: 'streak' },
    mist: { color: '245, 190, 90', every: 14, lasts: 5, radius: 2.4 },
  },
  // Verrière des constellations (Kosmo, en préparation) : un sol de verre bleu nuit, quadrillé comme une carte du ciel.
  kosmo: {
    backdrop: 'radial-gradient(ellipse at 50% 40%, #1b2a5c 0%, #0b1230 55%, #04060f 100%)',
    ground: ['#16224a', '#131d42'], alt: ['#1c2c5e', '#192856'], grid: 'rgba(214, 226, 255, 0.28)',
    obstacles: {
      cristal: { ...img('cristal', 0.7, 2.1, 0.86), foot: true, ...tall(['#eef2ff', '#aebcf0', '#5d6fc0'], 2.2) },
      lunette: { ...img('lunette', 0.475, 0.95, 0.86), foot: true, ...tall(['#f1d27a', '#c99a3a', '#7d5a1c'], 2.6) },
    },
    decor: [],
    animated: [],
    ambient: { move: 'drift', count: 30, colors: ['#ffffff', '#f1d27a', '#9fc4ff'], size: 1.2, speed: 0.5, shape: 'streak' },
  },
  // Savane du grand acacia (Zamba, en préparation) : herbe verte du Kenya, plaques de terre rouge, soleil couchant.
  zamba: {
    backdrop: 'linear-gradient(180deg, #f0a45a 0%, #c9703e 38%, #4f6a2a 70%, #2c3f1c 100%)',
    ground: ['#7fae4a', '#77a644'], alt: ['#b8663a', '#b05f34'], grid: 'rgba(30, 45, 15, 0.3)',
    obstacles: {
      // Grand acacia parasol (2 × 2, au centre), en 4 vues.
      acacia: { ...img('acacia', 1.5, 2.9, 0.9) },
      kopje: { ...img('kopje', 0.95, 1.25, 0.8), ...mound(['#b98a78', '#94695c', '#6e4c44'], 1.1) },
      termitiere: { ...img('termitiere', 0.8, 1.9, 0.86), foot: true, ...tall(['#d9703a', '#b4532a', '#84391c'], 2.4) },
      // Hautes herbes (basses : on voit et on tire par-dessus).
      herbes: { ...img('herbes', 0.9, 0.85, 0.8), ...mound(['#9fc24a', '#6f9a34', '#4a6f24'], 0.7) },
    },
    decor: [],
    animated: [],
  },
  // Citadelle du Soleil (Qomirs, en préparation) : esplanade de pierre blanche inca au-dessus des nuages, au lever du
  // soleil. Décors bas : on voit et on tire par-dessus.
  qomirs: {
    backdrop: 'linear-gradient(180deg, #f3c98a 0%, #b9c8e6 40%, #8fa3c8 100%)',
    ground: ['#d9cdb8', '#d2c5af'], alt: ['#cbbd9f', '#c4b597'], grid: 'rgba(70, 60, 40, 0.28)',
    obstacles: {
      // Grosse perle de jade, en 4 vues.
      perle: { ...img('perle', 0.8, 0.9, 0.82), ...mound(['#5fc98a', '#2f9e62', '#1b6e42'], 0.8) },
      // Pavé herbu, en 4 vues.
      pave: { ...img('pave', 0.9, 0.7, 0.8), ...mound(['#e6dccb', '#c8bba3', '#9d8f78'], 0.55) },
    },
    decor: [],
    animated: [],
  },
};

/** Thème d'une carte (celui des Terres de lave pour une carte inconnue). */
const SEASON_THEMES = new Map();
/** Thème d'une arène ; `season` (Clairière des saisons) : avec ce qui change à cette saison. */
export function arenaTheme(map, season = null) {
  const base = ARENA_THEMES[map?.id] ?? ARENA_THEMES.drakko;
  const over = season && base.seasons?.[season];
  if (!over) return base;
  const k = `${map.id}/${season}`;
  if (!SEASON_THEMES.has(k)) SEASON_THEMES.set(k, { ...base, ...over });
  return SEASON_THEMES.get(k);
}

/** Durée d'une animation de tuile jouée une fois (ms), et durée d'un tour de boucle pour les animations continues. */
export const TILE_ANIM_MS = 1300, TILE_LOOP_MS = 900;

/**
 * Où en est une tuile animée : avancement de 0 à 1 dans son animation, ou null si elle est au repos.
 * `seed` (0 à 1, propre à la case) décale chaque case : elles ne s'animent jamais toutes ensemble.
 */
export function tileAnimProgress(anim, now, seed) {
  if (anim.loop) {
    const ms = anim.loopMs ?? TILE_LOOP_MS;
    return ((now + seed * ms * 7) % ms) / ms;
  }
  const period = (anim.every ?? 6) * 1000 * (0.7 + seed * 0.6);
  const t = (now + seed * period) % period;
  return t < TILE_ANIM_MS ? t / TILE_ANIM_MS : null;
}

/**
 * Nappe d'ambiance (brouillard givrant, vapeur…) à l'instant `now` : { x, y, alpha } en cases, ou null entre deux
 * apparitions. Elle surgit sur une zone tirée au sort, tient quelques secondes, s'efface, puis revient ailleurs.
 */
export function mistAt(mist, now, map) {
  if (!mist) return null;
  const period = mist.every * 1000, cycle = Math.floor(now / period), t = (now % period) / 1000;
  if (t >= mist.lasts) return null;
  const rnd = (s) => { const n = Math.sin(cycle * 91.7 + s * 47.3) * 43758.5453; return n - Math.floor(n); };
  const fade = Math.min(1, t / 1.2, (mist.lasts - t) / 1.5);
  return { x: 1 + rnd(1) * (map.width - 3), y: 1 + rnd(2) * (map.height - 3), alpha: Math.max(0, fade), cycle };
}
