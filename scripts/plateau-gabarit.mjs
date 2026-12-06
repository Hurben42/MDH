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
for (const o of map.obstacles) {
  if (!kindColor.has(o.kind)) {
    const [nom, c] = KIND_PALETTE[kindColor.size % KIND_PALETTE.length];
    kindColor.set(o.kind, c);
    legend.push(`${nom} = ${o.kind}`);
  }
}
const special = new Map();
// Vue opposée : chaque case du jeu est dessinée à la place de la case symétrique par rapport au centre.
const at = (x, y) => (turned ? `${W - 1 - x},${H - 1 - y}` : `${x},${y}`);
for (const o of map.obstacles) special.set(at(o.x, o.y), kindColor.get(o.kind));
Object.entries(plan.anims ?? {}).forEach(([name, cells], i) => {
  const [nom, c] = ANIM_PALETTE[i % ANIM_PALETTE.length];
  legend.push(`${nom} = ${name}`);
  for (const [x, y] of cells) special.set(at(Math.round(x), Math.round(y)), c);
});

const px = new Uint8Array(SIZE * SIZE * 4);
const L = [TOP[0] - BOARD_W / 2, TOP[1] + (H * th) / 2], R = [TOP[0] + BOARD_W / 2, TOP[1] + (W * th) / 2];
const B = [TOP[0] + ((W - H) * tw) / 2, TOP[1] + ((W + H) * th) / 2];
const TIP = [B[0], 1380]; // pointe basse du socle
for (let Y = 0; Y < SIZE; Y++) {
  for (let X = 0; X < SIZE; X++) {
    let c = BG;
    const { x, y } = cellAt(X, Y);
    if (x >= 0 && y >= 0 && x < W && y < H) {
      const cx = Math.floor(x), cy = Math.floor(y);
      const fx = x - cx, fy = y - cy;
      const line = Math.min(fx, 1 - fx, fy, 1 - fy) < 0.035;
      c = line ? [60, 55, 50] : special.get(`${cx},${cy}`) ?? ((cx + cy) % 2 ? [150, 140, 128] : [132, 122, 112]);
    } else {
      // Épaisseur du plateau sous les deux bords avant, puis la silhouette du socle jusqu'à sa pointe.
      const { x: ex, y: ey } = cellAt(X, Y - EDGE);
      const onEdge = ex >= 0 && ey >= 0 && ex < W && ey < H;
      if (onEdge) c = X < B[0] ? [96, 88, 80] : [80, 72, 66];
      else if (Y > L[1] && Y <= TIP[1]) {
        // Triangle (L, R, TIP), un peu bombé, sous le plateau.
        const t = (Y - L[1]) / (TIP[1] - L[1]);
        const half = (BOARD_W / 2) * (1 - t) ** 0.8;
        if (Math.abs(X - TIP[0]) < half && Y > B[1] + EDGE - ((B[1] - L[1]) * Math.abs(X - B[0])) / (BOARD_W / 2)) c = [112, 112, 112];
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
console.log(`${out} : ${legend.join(', ')} ; losange ${BOARD_W}×${BOARD_W / 2}, coins haut ${TOP}, gauche ${L.map(Math.round)}, droite ${R.map(Math.round)}, bas ${B.map(Math.round)}`);
