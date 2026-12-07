#!/usr/bin/env node
/**
 * Gabarit d'un plateau peint (docs/prompts-arenes.md, « Plateau peint d'un seul tenant »).
 *
 *     node scripts/plateau-gabarit.mjs [--180] <arène>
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
import { arenaById } from '../src/engine/maps.js';
import PLATEAUX from '../src/data/plateaux.json' with { type: 'json' };

const HERE = dirname(fileURLToPath(import.meta.url));
const turned = process.argv.includes('--180');
// --bordure=0.5 : une bande de bordure (en cases) dessinée AUTOUR du quadrillage, en brun-rouge. Le dessus peint
// déborde alors de la grille ; découper ensuite avec la même option (plateau-sheet.py --bordure=0.5).
const RIM = Number((process.argv.find((a) => a.startsWith('--bordure=')) ?? '=0').split('=')[1]) || 0;
// --hexagone : le dessus est un grand hexagone (plat en haut et en bas, pointes à gauche et à droite) qui contient le
// quadrillage ; les zones hors grille sont en brun-rouge (décor non jouable). Découper avec plateau-sheet.py --hexagone.
const HEX = process.argv.includes('--hexagone');
// Arène en croix (cases `void` de la carte) : le dessus du plateau suit la croix (bordure --bordure comprise) ; les
// angles vides sont laissés en magenta, comme le fond.

const HEX_A = 740, HEX_H = 350; // demi-largeur et demi-hauteur de l'hexagone à l'écran, autour du centre du plateau
const arena = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!arena) { console.error('usage : node scripts/plateau-gabarit.mjs [--180] <arène>'); process.exit(1); }
const map = arenaById(arena);
const plan = PLATEAUX[arena] ?? { anims: {} };

// Géométrie : losange de 1280 × 640 px, coin du haut en (768, 140). Mêmes formules que IsoBoard (toScreen).
export const SIZE = 1536, TOP = [768, 140], BOARD_W = 1280;
const W = map.width, H = map.height;
const tw = BOARD_W / ((W + H) / 2), th = tw / 2, EDGE = 26;
const cellAt = (X, Y) => {
  const u = (X - TOP[0]) / (tw / 2), v = (Y - TOP[1]) / (th / 2);
  return { x: (u + v) / 2, y: (v - u) / 2 };
};

// Fond magenta, ou jaune pour une arène aux teintes violettes (`"fond": "jaune"` dans plateaux.json).
const BG = plan.fond === 'jaune' ? [255, 230, 0] : [255, 0, 255];
// Couleurs des décors, par type dans l'ordre d'apparition sur la carte ; puis des animations, dans l'ordre du plan.
const KIND_PALETTE = [['bleu', [40, 90, 210]], ['vert', [30, 160, 70]], ['blanc', [240, 240, 240]], ['violet', [150, 60, 200]], ['cyan', [0, 200, 220]]];
const ANIM_PALETTE = [['orange', [255, 130, 0]], plan.fond === 'jaune' ? ['rouge', [220, 30, 30]] : ['jaune', [255, 225, 0]]];
const legend = [];
const kindColor = new Map();
const VOID = new Set(map.obstacles.filter((o) => o.void).map((o) => `${o.x},${o.y}`));
const CROSS = VOID.size > 0;
for (const o of map.obstacles) {
  if (o.void) continue;
  if (!kindColor.has(o.kind)) {
    const [nom, c] = KIND_PALETTE[kindColor.size % KIND_PALETTE.length];
    kindColor.set(o.kind, c);
    legend.push(`${nom} = ${o.kind}`);
  }
}
const special = new Map();
// Vue opposée : chaque case du jeu est dessinée à la place de la case symétrique par rapport au centre.
const at = (x, y) => (turned ? `${W - 1 - x},${H - 1 - y}` : `${x},${y}`);
for (const o of map.obstacles) if (!o.void) special.set(at(o.x, o.y), kindColor.get(o.kind));
Object.entries(plan.anims ?? {}).forEach(([name, cells], i) => {
  const [nom, c] = ANIM_PALETTE[i % ANIM_PALETTE.length];
  legend.push(`${nom} = ${name}`);
  for (const [x, y] of cells) special.set(at(Math.round(x), Math.round(y)), c);
});

const px = new Uint8Array(SIZE * SIZE * 4);
// Coins du dessus, bordure comprise (sans bordure : ceux du quadrillage).
const scr = (x, y) => [TOP[0] + ((x - y) * tw) / 2, TOP[1] + ((x + y) * th) / 2];
const C0 = scr(W / 2, H / 2); // centre du plateau
const L = HEX ? [C0[0] - HEX_A, C0[1]] : scr(-RIM, H + RIM), R = HEX ? [C0[0] + HEX_A, C0[1]] : scr(W + RIM, -RIM);
const B = HEX ? [C0[0], C0[1] + HEX_H] : scr(W + RIM, H + RIM);
const HALF = (R[0] - L[0]) / 2;
let ARM = 0;
if (CROSS) { while (VOID.has(`${ARM},0`)) ARM++; }
const inHex = (X, Y) => Math.abs(Y - C0[1]) <= HEX_H && Math.abs(X - C0[0]) <= HEX_A - (HEX_A / 2) * (Math.abs(Y - C0[1]) / HEX_H);
/** Le pixel (X, Y) est-il sur le dessus du plateau (quadrillage, bordure ou hexagone) ? */
const onTop = (X, Y) => {
  if (HEX) return inHex(X, Y);
  const { x, y } = cellAt(X, Y);
  if (CROSS) {
    // Croix : un bras horizontal et un bras vertical, chacun élargi de la bordure.
    const a = ARM;
    return (x >= -RIM && x < W + RIM && y >= a - RIM && y < H - a + RIM) || (y >= -RIM && y < H + RIM && x >= a - RIM && x < W - a + RIM);
  }
  return x >= -RIM && y >= -RIM && x < W + RIM && y < H + RIM;
};
// Bord avant réel de chaque colonne (dernier pixel du dessus) : le socle part de là, même quand le dessus est découpé.
const FRONT = new Float64Array(SIZE);
for (let X = 0; X < SIZE; X++) { FRONT[X] = -1; for (let Y = SIZE - 1; Y >= 0; Y--) if (onTop(X, Y)) { FRONT[X] = Y; break; } }
/** Bord avant du dessus à la colonne X (là où commence l'épaisseur). */
const frontY = (X) => {
  if (CROSS) return FRONT[X] >= 0 ? FRONT[X] : B[1];
  const d = Math.abs(X - B[0]);
  if (HEX) return d <= HEX_A / 2 ? B[1] : C0[1] + (HEX_H * (HEX_A - d)) / (HEX_A / 2);
  return B[1] - ((B[1] - L[1]) * d) / HALF;
};
const TIP = [B[0], 1380]; // pointe basse du socle
let MASS_Y = L[1], MASS_HALF = HALF;
if (CROSS) {
  let x0 = 0; while (FRONT[x0] < 0) x0++;
  let x1 = SIZE - 1; while (FRONT[x1] < 0) x1--;
  MASS_HALF = (x1 - x0) / 2; MASS_Y = FRONT[x0 + 2];
}
for (let Y = 0; Y < SIZE; Y++) {
  for (let X = 0; X < SIZE; X++) {
    let c = BG;
    const { x, y } = cellAt(X, Y);
    if (x >= 0 && y >= 0 && x < W && y < H && !VOID.has(`${Math.floor(x)},${Math.floor(y)}`)) {
      const cx = Math.floor(x), cy = Math.floor(y);
      const fx = x - cx, fy = y - cy;
      const line = Math.min(fx, 1 - fx, fy, 1 - fy) < 0.035;
      c = line ? [60, 55, 50] : special.get(`${cx},${cy}`) ?? ((cx + cy) % 2 ? [150, 140, 128] : [132, 122, 112]);
    } else if (onTop(X, Y)) {
      c = [150, 60, 45]; // dessus hors quadrillage (--bordure, --hexagone) : décor non jouable
    } else {
      // Épaisseur du plateau sous les bords avant, puis la silhouette du socle jusqu'à sa pointe.
      if (onTop(X, Y - EDGE)) c = X < B[0] ? [96, 88, 80] : [80, 72, 66];
      else if (Y > MASS_Y && Y <= TIP[1]) {
        // Triangle (L, R, TIP), un peu bombé, sous le plateau (sous une croix : entre les pointes de ses bras).
        const t = (Y - MASS_Y) / (TIP[1] - MASS_Y);
        const half = MASS_HALF * (1 - t) ** 0.8;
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

const out = join(HERE, '..', 'docs', 'gabarits', `plateau-${arena}${turned ? '-180' : ''}.png`);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png(SIZE, SIZE, px));
if (RIM && !HEX) legend.push(`brun-rouge = bordure de ${RIM} case autour du quadrillage`);
if (HEX) legend.push('brun-rouge = dessus de l\'hexagone hors quadrillage (décor non jouable)');
if (CROSS) legend.push(`croix de ${W} × ${H}, bras de ${ARM} ; angles vides en magenta`);
console.log(`${out} : ${legend.join(', ')} ; losange ${BOARD_W}×${BOARD_W / 2}, coins haut ${(HEX ? [C0[0], C0[1] - HEX_H] : scr(-RIM, -RIM)).map(Math.round)}, gauche ${L.map(Math.round)}, droite ${R.map(Math.round)}, bas ${B.map(Math.round)}`);
