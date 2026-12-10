#!/usr/bin/env node
/**
 * Gabarit d'un décor en 4 vues (docs/prompts-vues.md, « Décors en 4 vues »).
 *
 *     node scripts/decor-gabarit.mjs [--taille=2]
 *
 * Écrit docs/gabarits/decor-1x1-vues.png (ou decor-2x2-vues.png) : 2048 × 1024, fond magenta, 4 colonnes de 512 px.
 * Dans chaque colonne, l'emprise exacte du décor au sol : un losange 2:1 (une case, ou 2 × 2 cases) vu sous l'angle du
 * jeu, en vert, et le volume où le dessiner (arêtes verticales et dessus de la boîte, vert vif). Ordre des colonnes :
 *   1) de face (comme l'image actuelle), 2) tourné d'un quart de tour : face vers la gauche de l'image, 3) de dos,
 *   4) face vers la droite de l'image — ce que le jeu montre en vue 0, 90, 180 et 270.
 * Le vert (#00C800 / #00FF00) est retiré à la découpe avec le magenta (scripts/vues-sheet.py).
 */
import { writeFileSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const big = process.argv.includes('--taille=2');
const W = 2048, H = 1024, COL = 512;
const DW = big ? 440 : 300, DH = DW / 2; // losange d'emprise (largeur, hauteur)
const BOX = big ? 520 : 560; // hauteur du volume au-dessus de l'emprise
const BOTTOM = 960; // pointe basse de l'emprise
const px = new Uint8Array(W * H * 4);
const put = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) px.set([...c, 255], (y * W + x) * 4); };
for (let i = 0; i < W * H; i++) px.set([255, 0, 255, 255], i * 4);
const line = (x0, y0, x1, y1, c, w = 3, dash = 0) => {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0));
  for (let i = 0; i <= n; i++) {
    if (dash && Math.floor(i / dash) % 2) continue;
    const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n;
    for (let a = -w / 2; a <= w / 2; a++) for (let b = -w / 2; b <= w / 2; b++) put(x + a, y + b, c);
  }
};
const FILL = [0, 200, 0], EDGE = [0, 255, 0];
for (let c = 0; c < 4; c++) {
  const cx = c * COL + COL / 2;
  const B = [cx, BOTTOM], L = [cx - DW / 2, BOTTOM - DH / 2], R = [cx + DW / 2, BOTTOM - DH / 2], T = [cx, BOTTOM - DH];
  // Emprise : losange plein.
  for (let y = T[1]; y <= B[1]; y++) {
    const half = (DW / 2) * (1 - Math.abs(y - (BOTTOM - DH / 2)) / (DH / 2));
    for (let x = cx - half; x <= cx + half; x++) put(x, y, FILL);
  }
  for (const [p, q] of [[T, R], [R, B], [B, L], [L, T]]) line(...p, ...q, EDGE, 4);
  // Volume : arêtes verticales (pointillés) et dessus de la boîte.
  for (const p of [L, B, R]) line(p[0], p[1], p[0], p[1] - BOX, EDGE, 2, 10);
  const up = (p) => [p[0], p[1] - BOX];
  for (const [p, q] of [[T, R], [R, B], [B, L], [L, T]]) line(...up(p), ...up(q), EDGE, 2, 10);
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
const out = join(HERE, '..', 'docs', 'gabarits', `decor-${big ? '2x2' : '1x1'}-vues.png`);
writeFileSync(out, png(W, H, px));
console.log(out);
