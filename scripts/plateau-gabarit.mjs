#!/usr/bin/env node
/**
 * Gabarit d'un plateau peint (docs/prompts-arenes.md, « Plateau peint d'un seul tenant »).
 *
 *     node scripts/plateau-gabarit.mjs [--180] [--sans-socle] [--extension] [--sol] <arène>
 *     ex. node scripts/plateau-gabarit.mjs drakko
 *
 * --180 : gabarit de la VUE OPPOSÉE (plateau vu depuis le coin d'en face) : les cases marquées sont tournées d'un
 * demi-tour (la case x, y est dessinée à la place de 11-x, 11-y) ; écrit docs/gabarits/plateau-<arène>-180.png.
 *
 * Écrit docs/gabarits/plateau-<arène>.png (1536 × 1536) : le dessus du plateau 12 × 12 en vue isométrique exacte
 * (losange 2:1, celui du jeu), son épaisseur et la silhouette du socle, sur fond magenta (ou jaune). Code couleur :
 *   - damier gris-beige : sol normal ;
 *   - bleu, vert, blanc, violet, cyan : pied d'un décor que le jeu pose par-dessus (un type de décor par couleur,
 *     dans l'ordre d'apparition sur la carte) ;
 *   - orange, puis jaune (rouge sur fond jaune) : cases animées de src/data/plateaux.json, une couleur par animation,
 *     où le jeu joue ces animations.
 * La légende de l'arène est affichée à la fin.
 * On joint ce gabarit au générateur d'images avec le prompt : la peinture garde exactement sa géométrie.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { arenaById, liftObstacles, DRAFT_ARENAS } from '../src/engine/maps.js';
import PLATEAUX from '../src/data/plateaux.json' with { type: 'json' };

const HERE = dirname(fileURLToPath(import.meta.url));
// --vue=90|180|270 (ou --180) : gabarit du plateau vu sous un autre angle (le plateau a tourné d'autant de quarts de
// tour que dans le jeu, bouton « Tourner ») ; écrit plateau-<arène>-<angle>.png. 90 et 270 : plateau carré seulement.
const VIEW = Number(process.argv.find((a) => a.startsWith('--vue='))?.split('=')[1] ?? (process.argv.includes('--180') ? 180 : 0));
const TURN = Math.round(VIEW / 90) % 4;
const turned = TURN !== 0;
// --ebauche : au lieu des couleurs de consigne, une ébauche aux couleurs du rendu attendu (sol de sable, planches des
// ponts, roche des pitons), sans quadrillage ; les cases spéciales n'en gardent qu'une petite marque au centre. Pour
// un générateur qui redessine la forme du plateau au lieu de suivre le gabarit : il n'a plus qu'à habiller l'ébauche.
// Écrit plateau-<arène>-ebauche.png (arène à trous seulement : aire des augures).
const SKETCH = process.argv.includes('--ebauche');
// --bordure=0.5 : une bande de bordure (en cases) dessinée AUTOUR du quadrillage, en brun-rouge. Le dessus peint
// déborde alors de la grille ; découper ensuite avec la même option (plateau-sheet.py --bordure=0.5).
const RIM = Number((process.argv.find((a) => a.startsWith('--bordure=')) ?? '=0').split('=')[1]) || 0;
// --hexagone : le dessus est un grand hexagone (plat en haut et en bas, pointes à gauche et à droite) qui contient le
// quadrillage ; les zones hors grille sont en brun-rouge (décor non jouable). Découper avec plateau-sheet.py --hexagone.
const HEX = process.argv.includes('--hexagone');
// --sans-socle : le dessus et son épaisseur seulement, sans le cône de roche dessous (niveau -1 de Nalga, où le décor
// des profondeurs est une image à part en haut de l'écran). Écrit plateau-<arène>-sans-socle.png.
const NO_BASE = process.argv.includes('--sans-socle');
// --extension : le plateau est plus petit et plus bas dans l'image, et une grande zone bleu ardoise l'entoure par
// derrière (au-dessus de ses deux bords du haut, du coin gauche au coin droit) : l'EXTENSION, un décor peint
// d'un seul tenant avec le plateau (sanctuaire, ruines…), sans quadrillage et non jouable. Découper avec
// plateau-sheet.py --extension. Écrit plateau-<arène>-extension.png.
const EXT = process.argv.includes('--extension');
// --sol : sol seul. Aucune case de décor marquée (obstacles, petits décors) : la peinture ne montre que le sol, ses
// effets (animations, trou) et le fond ; le jeu pose lui-même tous les objets. Écrit plateau-<arène>[-extension]-sol.png.
const SOL = process.argv.includes('--sol');
// Arène à trous (cases `void` de la carte : les nuages de l'aire des augures) : le dessus du plateau suit les cases
// jouables, les trous sont laissés en magenta, comme le fond. Les ponts (`bridges`) sont en cyan, sans roche dessous ;
// chaque piton (groupe de cases reliées, hors ponts) a son propre éperon de roche.

const HEX_A = 740, HEX_H = 350; // demi-largeur et demi-hauteur de l'hexagone à l'écran, autour du centre du plateau
const arena = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!arena) { console.error('usage : node scripts/plateau-gabarit.mjs [--180] <arène>'); process.exit(1); }
// --etage=N : Atelier à vapeur, le plateau à l'étage N du monte-charge (0 : la plate-forme seule … 3 : la tour
// entière) ; les paliers absents sont des trous. Écrit plateau-<arène>-etage-N[…].png.
const FLOOR = process.argv.find((a) => a.startsWith('--etage='))?.split('=')[1];
const base = arenaById(arena) ?? DRAFT_ARENAS[arena];
const map = FLOOR != null && base.lift ? { ...base, obstacles: liftObstacles(base, Number(FLOOR)) } : base;
const plan = PLATEAUX[arena] ?? { anims: {} };

// Géométrie : losange de 1280 × 640 px, coin du haut en (768, 140). Mêmes formules que IsoBoard (toScreen).
export const SIZE = 1536, TOP = EXT ? [768, 520] : [768, 140], BOARD_W = EXT ? 1000 : 1280;
const W = map.width, H = map.height;
const tw = BOARD_W / ((W + H) / 2), th = tw / 2, EDGE = 26;
const cellAt = (X, Y) => {
  const u = (X - TOP[0]) / (tw / 2), v = (Y - TOP[1]) / (th / 2);
  return { x: (u + v) / 2, y: (v - u) / 2 };
};

// Fond magenta, ou jaune pour une arène aux teintes violettes (`"fond": "jaune"` dans plateaux.json).
const BG = plan.fond === 'jaune' ? [255, 230, 0] : [255, 0, 255];
// Couleurs des décors, par type dans l'ordre d'apparition sur la carte ; puis des animations, dans l'ordre du plan.
const KIND_PALETTE = [['bleu', [40, 90, 210]], ['vert', [30, 160, 70]], ['blanc', [240, 240, 240]], ['violet', [150, 60, 200]]];
const ANIM_PALETTE = [['orange', [255, 130, 0]], plan.fond === 'jaune' ? ['rouge', [220, 30, 30]] : ['jaune', [255, 225, 0]]];
const legend = [];
const kindColor = new Map();
const VOID = new Set(map.obstacles.filter((o) => o.void).map((o) => `${o.x},${o.y}`));
const ISLANDS = VOID.size > 0;
// Trou intérieur (vasque au centre du Désert aride) : cases `void` qui ne rejoignent pas le bord de la grille.
// Contrairement aux trous ouverts (magenta), il est peint avec le plateau : un dessin à plat, non jouable.
const HOLE = new Set();
{
  const open = new Set(), todo = [];
  // Le vide qui touche un pont (cases de lave encerclées par les passerelles des Terres de lave) reste ouvert lui aussi.
  const nearBridge = (x, y) => (map.bridges ?? []).some((c) => Math.abs(c.x - x) + Math.abs(c.y - y) === 1);
  for (const k of VOID) { const [x, y] = k.split(',').map(Number); if (x === 0 || y === 0 || x === W - 1 || y === H - 1 || nearBridge(x, y)) { open.add(k); todo.push([x, y]); } }
  while (todo.length) {
    const [x, y] = todo.pop();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const k = `${x + dx},${y + dy}`;
      if (VOID.has(k) && !open.has(k)) { open.add(k); todo.push([x + dx, y + dy]); }
    }
  }
  for (const k of VOID) if (!open.has(k)) HOLE.add(k);
}
const HOLE_COLOR = [90, 50, 30];
const BRIDGES = new Set((map.bridges ?? []).map((c) => `${c.x},${c.y}`));
const BRIDGE_COLOR = [0, 200, 220];
if (BRIDGES.size) legend.push(map.gate ? 'cyan = passerelles' : 'cyan = ponts de planches');
for (const o of map.obstacles) {
  if (o.void || SOL) continue;
  if (!kindColor.has(o.kind)) {
    const [nom, c] = KIND_PALETTE[kindColor.size % KIND_PALETTE.length];
    kindColor.set(o.kind, c);
    legend.push(`${nom} = ${o.kind}`);
  }
}
const special = new Map();
// Vue tournée : chaque case du jeu est dessinée là où le jeu l'affiche (mêmes formules que IsoBoard : toView, fromView).
if (TURN % 2 && W !== H) { console.error('--vue=90 et 270 : plateau carré seulement'); process.exit(1); }
const toView = (x, y) => (TURN === 1 ? [H - 1 - y, x] : TURN === 2 ? [W - 1 - x, H - 1 - y] : TURN === 3 ? [y, W - 1 - x] : [x, y]);
const fromView = (a, b) => (TURN === 1 ? [b, H - 1 - a] : TURN === 2 ? [W - 1 - a, H - 1 - b] : TURN === 3 ? [W - 1 - b, a] : [a, b]);
const at = (x, y) => toView(x, y).join(',');
const mapKey = (a, b) => fromView(a, b).join(',');
for (const o of SOL ? [] : map.obstacles) if (!o.void) special.set(at(o.x, o.y), kindColor.get(o.kind));
for (const k of BRIDGES) { const [x, y] = k.split(',').map(Number); special.set(at(x, y), BRIDGE_COLOR); }
// Petits décors du plan (glaçons, tas de neige…) : rose, puis marron, une couleur par tuile.
const DECOR_PALETTE = [['rose', [255, 150, 200]], ['marron', [140, 90, 40]]];
const decorColor = new Map();
for (const d of SOL ? [] : map.decor ?? []) {
  if (!decorColor.has(d.tile)) {
    const [nom, c] = DECOR_PALETTE[decorColor.size % DECOR_PALETTE.length];
    decorColor.set(d.tile, c);
    legend.push(`${nom} = ${d.tile}`);
  }
  special.set(at(d.x, d.y), decorColor.get(d.tile));
}
Object.entries(plan.anims ?? {}).forEach(([name, cells], i) => {
  const [nom, c] = ANIM_PALETTE[i % ANIM_PALETTE.length];
  legend.push(`${nom} = ${name}`);
  for (const [x, y] of cells) special.set(at(Math.round(x), Math.round(y)), c);
});

const px = new Uint8Array(SIZE * SIZE * 4);
// Coins du dessus, bordure comprise (sans bordure : ceux du quadrillage).
const scr = (x, y) => [TOP[0] + ((x - y) * tw) / 2, TOP[1] + ((x + y) * th) / 2];
const C0 = scr(W / 2, H / 2); // centre du plateau
// Hexagone tourné d'un quart de tour : pointes en haut et en bas, flancs verticaux (le même hexagone posé au sol).
const HEXQ = HEX && TURN % 2 === 1;
const L = HEXQ ? [C0[0] - 2 * HEX_H, C0[1] + HEX_A / 4] : HEX ? [C0[0] - HEX_A, C0[1]] : scr(-RIM, H + RIM);
const R = HEXQ ? [C0[0] + 2 * HEX_H, C0[1] + HEX_A / 4] : HEX ? [C0[0] + HEX_A, C0[1]] : scr(W + RIM, -RIM);
const B = HEXQ ? [C0[0], C0[1] + HEX_A / 2] : HEX ? [C0[0], C0[1] + HEX_H] : scr(W + RIM, H + RIM);
const HALF = (R[0] - L[0]) / 2;
const isHole = (x, y) => HOLE.has(mapKey(x, y));
const isVoid = (x, y) => !isHole(x, y) && VOID.has(mapKey(x, y));
const isBridge = (x, y) => BRIDGES.has(mapKey(x, y));
const inHex0 = (X, Y) => Math.abs(Y - C0[1]) <= HEX_H && Math.abs(X - C0[0]) <= HEX_A - (HEX_A / 2) * (Math.abs(Y - C0[1]) / HEX_H);
// Un point de l'écran en vue tournée, ramené à l'écran de la vue de face (rotation du sol autour du centre).
const inHex = (X, Y) => {
  const dX = X - C0[0], dY = Y - C0[1];
  const [bX, bY] = TURN === 1 ? [2 * dY, -dX / 2] : TURN === 2 ? [-dX, -dY] : TURN === 3 ? [-2 * dY, dX / 2] : [dX, dY];
  return inHex0(C0[0] + bX, C0[1] + bY);
};
/** Le pixel (X, Y) est-il sur le dessus du plateau (quadrillage, bordure ou hexagone) ? */
const onTop = (X, Y) => {
  if (HEX) return inHex(X, Y);
  const { x, y } = cellAt(X, Y);
  if (ISLANDS) return x >= 0 && y >= 0 && x < W && y < H && !isVoid(Math.floor(x), Math.floor(y));
  return x >= -RIM && y >= -RIM && x < W + RIM && y < H + RIM;
};
/** Bord avant du dessus à la colonne X (là où commence l'épaisseur), pour un plateau d'un seul tenant. */
const frontY = (X) => {
  const d = Math.abs(X - B[0]);
  if (HEX && !HEXQ) return d <= HEX_A / 2 ? B[1] : C0[1] + (HEX_H * (HEX_A - d)) / (HEX_A / 2);
  return B[1] - ((B[1] - L[1]) * d) / HALF;
};
const TIP = [B[0], 1380]; // pointe basse du socle

// Pitons : groupes de cases jouables reliées, ponts exclus. Chacun reçoit un éperon de roche sous son bord avant :
// un triangle un peu bombé, aussi large que le piton, d'une profondeur proportionnelle à sa largeur.
const spires = [];
if (ISLANDS) {
  const seen = new Set();
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) {
    if (isVoid(x, y) || isBridge(x, y) || seen.has(`${x},${y}`)) continue;
    const group = [], todo = [[x, y]]; seen.add(`${x},${y}`);
    while (todo.length) {
      const [cx, cy] = todo.pop(); group.push([cx, cy]);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy, k = `${nx},${ny}`;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen.has(k) || isVoid(nx, ny) || isBridge(nx, ny)) continue;
        seen.add(k); todo.push([nx, ny]);
      }
    }
    // Bord avant du piton, colonne par colonne (pixel le plus bas de ses cases).
    const cells = new Set(group.map(([a, b]) => `${a},${b}`));
    const front = new Map();
    for (const [cx, cy] of group) {
      const [X0, Y0] = scr(cx, cy);
      for (let X = Math.floor(X0 - tw / 2); X <= Math.ceil(X0 + tw / 2); X++) {
        for (let Y = Math.ceil(Y0 + th); Y >= Math.floor(Y0); Y--) {
          const c = cellAt(X, Y);
          if (cells.has(`${Math.floor(c.x)},${Math.floor(c.y)}`)) { if (Y > (front.get(X) ?? -1)) front.set(X, Y); break; }
        }
      }
    }
    const xs = [...front.keys()], x0 = Math.min(...xs), x1 = Math.max(...xs);
    const half = (x1 - x0) / 2, mid = (x0 + x1) / 2, top = Math.min(front.get(x0), front.get(x1));
    spires.push({ front, half, mid, top, tip: top + half * 1.1 });
  }
}
/** Sens d'un pont : l'axe le long duquel il relie deux pitons (du rocher au bout de ses planches, des deux côtés). */
const bridgeAxis = (x, y) => {
  const reaches = (dx) => { let i = x; while (isBridge(i, y)) i += dx; return i >= 0 && i < W && !isVoid(i, y); };
  return reaches(1) && reaches(-1) ? 'x' : 'y';
};
const inSpire = (X, Y) => spires.some((p) => {
  const f = p.front.get(X);
  if (f === undefined || Y <= f + EDGE || Y > p.tip) return false;
  const t = (Y - p.top) / (p.tip - p.top);
  return Math.abs(X - p.mid) < p.half * Math.max(0, 1 - t) ** 0.8;
});

// Extension : un dôme derrière le plateau, du coin gauche au coin droit, qui monte bien au-dessus du coin du haut ;
// seulement au-dessus des deux bords du haut (le devant du plateau et son socle restent dégagés).
const EXT_A = HALF + 60, EXT_B = L[1] - 150;
const inExtension = (X, Y) => {
  const dx = (X - C0[0]) / EXT_A;
  if (Math.abs(dx) >= 1 || Y > L[1]) return false;
  return Y >= L[1] - EXT_B * Math.sqrt(1 - dx * dx);
};

for (let Y = 0; Y < SIZE; Y++) {
  for (let X = 0; X < SIZE; X++) {
    let c = BG;
    const { x, y } = cellAt(X, Y);
    if (x >= 0 && y >= 0 && x < W && y < H && !isVoid(Math.floor(x), Math.floor(y))) {
      const cx = Math.floor(x), cy = Math.floor(y);
      const fx = x - cx, fy = y - cy;
      const line = Math.min(fx, 1 - fx, fy, 1 - fy) < 0.035;
      c = line ? [60, 55, 50] : special.get(`${cx},${cy}`) ?? ((cx + cy) % 2 ? [150, 140, 128] : [132, 122, 112]);
      if (isHole(cx, cy)) c = HOLE_COLOR; // trou intérieur : d'un seul aplat, sans quadrillage
      if (SKETCH) {
        if (isBridge(cx, cy)) {
          // Planches en travers du pont : joints sombres, deux par case, dans le sens du pont.
          const f = bridgeAxis(cx, cy) === 'x' ? fx : fy;
          c = (f * 2) % 1 < 0.1 ? [72, 44, 24] : (cx + cy) % 2 ? [128, 84, 48] : [120, 78, 44];
        } else {
          // Le grand décor (nid, 2 × 2) est marqué en entier, d'un seul tenant ; les autres d'une marque au centre.
          const big = map.props?.some((p) => cx >= p.x && cx < p.x + p.size && cy >= p.y && cy < p.y + p.size);
          const mark = special.has(`${cx},${cy}`) && (big || Math.min(fx, 1 - fx, fy, 1 - fy) > 0.22);
          c = mark ? special.get(`${cx},${cy}`) : (Math.floor(x * 2) + Math.floor(y * 2)) % 2 ? [214, 166, 98] : [208, 160, 92];
        }
      }
    } else if (onTop(X, Y)) {
      c = [150, 60, 45]; // dessus hors quadrillage (--bordure, --hexagone) : décor non jouable
    } else if (EXT && inExtension(X, Y)) {
      c = [70, 90, 140]; // extension : décor derrière le plateau, sans quadrillage
    } else if (ISLANDS) {
      // Épaisseur sous les bords avant (mince sous un pont), puis l'éperon de roche de chaque piton.
      const up = cellAt(X, Y - EDGE), upThin = cellAt(X, Y - EDGE / 3);
      const solid = (p) => p.x >= 0 && p.y >= 0 && p.x < W && p.y < H && !isVoid(Math.floor(p.x), Math.floor(p.y));
      if (solid(up) && !isBridge(Math.floor(up.x), Math.floor(up.y))) c = SKETCH ? (X < scr(up.x, up.y)[0] ? [176, 124, 66] : [146, 100, 54]) : X < scr(up.x, up.y)[0] ? [96, 88, 80] : [80, 72, 66];
      else if (solid(upThin)) c = SKETCH ? [88, 56, 30] : [96, 70, 50];
      else if (inSpire(X, Y)) c = SKETCH ? [128, 92, 56] : [112, 112, 112];
    } else {
      // Épaisseur du plateau sous les bords avant, puis la silhouette du socle jusqu'à sa pointe.
      if (onTop(X, Y - EDGE)) c = X < B[0] ? [96, 88, 80] : [80, 72, 66];
      else if (!NO_BASE && Y > L[1] && Y <= TIP[1]) {
        // Triangle (L, R, TIP), un peu bombé, sous le plateau.
        const t = (Y - L[1]) / (TIP[1] - L[1]);
        const half = HALF * (1 - t) ** 0.8;
        if (Math.abs(X - TIP[0]) < half && Y > frontY(X) + EDGE) c = [112, 112, 112];
      }
    }
    px.set([...c, 255], (Y * SIZE + X) * 4);
  }
}

function png(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) Buffer.from(rgba.buffer, y * w * 4, w * 4).copy(raw, y * (w * 4 + 1) + 1);
  const chunk = (t, d) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(d.length);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([Buffer.from(t), d])));
    return Buffer.concat([len, Buffer.from(t), d, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const out = join(HERE, '..', 'docs', 'gabarits', `plateau-${arena}${FLOOR != null ? `-etage-${FLOOR}` : ''}${turned ? `-${TURN * 90}` : ''}${SKETCH ? '-ebauche' : ''}${NO_BASE ? '-sans-socle' : ''}${EXT ? '-extension' : ''}${SOL ? '-sol' : ''}.png`);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png(SIZE, SIZE, px));
if (RIM && !HEX) legend.push(`brun-rouge = bordure de ${RIM} case autour du quadrillage`);
if (HEX) legend.push('brun-rouge = dessus de l\'hexagone hors quadrillage (décor non jouable)');
if (EXT) legend.push('bleu ardoise = extension derrière le plateau (décor peint, sans quadrillage)');
if (HOLE.size) legend.push(`brun foncé = trou central de ${HOLE.size} cases (dessin peint à plat, non jouable, sans quadrillage)`);
if (ISLANDS) legend.push(`${W} × ${H}, ${spires.length} pitons, nuages (trous) en magenta, roche grise sous chaque piton`);
console.log(`${out} : ${legend.join(', ')} ; losange ${BOARD_W}×${BOARD_W / 2}, coins haut ${(HEX ? [C0[0], C0[1] - HEX_H] : scr(-RIM, -RIM)).map(Math.round)}, gauche ${L.map(Math.round)}, droite ${R.map(Math.round)}, bas ${B.map(Math.round)}`);
