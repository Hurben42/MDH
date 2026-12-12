/**
 * Installe l'illustration d'un présage du Sanctuaire des augures (docs/prompts-arenes.md) : version Node (sharp).
 *
 *     node scripts/presage-sheet.mjs <image> <ibis|aigle|serpent|vautours>
 *
 * L'image, sur fond magenta, est détourée (les bords lumineux sont « décontaminés » : ils retrouvent leur couleur au
 * lieu de garder un liseré violet), recadrée au plus près et réduite à 640 px de côté au plus.
 * Écrit src/assets/tiles/scribs/presage-<id>.webp, que l'annonce du présage et le rouleau trouvent tout seuls.
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const IDS = ['ibis', 'aigle', 'serpent', 'vautours'];
const [src, id] = process.argv.slice(2);
if (!src || !IDS.includes(id)) { console.error(`usage : node scripts/presage-sheet.mjs <image> <${IDS.join('|')}>`); process.exit(1); }
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'tiles', 'scribs', `presage-${id}.webp`);

const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, rgba = Buffer.alloc(W * H * 4);
let x0 = W, x1 = -1, y0 = H, y1 = -1;
for (let i = 0; i < W * H; i++) {
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  let a = Math.min(1, Math.max(0, 1 - (Math.min(r, b) - g) / 250));
  if (a < 0.04) a = 0;
  const un = (v, m) => (a ? Math.max(0, Math.min(255, (v - (1 - a) * m) / a)) : 0);
  rgba[i * 4] = un(r, 255); rgba[i * 4 + 1] = un(g, 0); rgba[i * 4 + 2] = un(b, 255); rgba[i * 4 + 3] = Math.round(a * 255);
  if (a > 0.15) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
}
const pad = 8;
const left = Math.max(0, x0 - pad), top = Math.max(0, y0 - pad);
const width = Math.min(W, x1 + pad + 1) - left, height = Math.min(H, y1 + pad + 1) - top;
const res = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
  .extract({ left, top, width, height })
  .resize({ width: 640, height: 640, fit: 'inside', withoutEnlargement: true })
  .webp({ quality: 88, alphaQuality: 100 })
  .toFile(out);
console.log(`presage-${id} : ${res.width}×${res.height}`);
