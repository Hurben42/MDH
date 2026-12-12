/**
 * Découpe la planche de l'augure (Sanctuaire des augures, docs/prompts-arenes.md) : version Node (sharp), sans Pillow.
 *
 *     node scripts/augure-sheet.mjs <planche>
 *
 * La planche, sur fond magenta : rangée 1, 8 images de vol en boucle ; rangée 2, 4 images du cri.
 * Écrit src/assets/tiles/scribs/augure-vol.webp (8 images côte à côte, même case), augure-cri.webp (4 images),
 * augure-annonce.webp (l'apogée du cri, pour la fenêtre d'annonce) et augure-anim.json (taille des cases).
 * Le fond est retiré en « décontaminant » les bords : la lueur verte posée sur le magenta retrouve sa couleur au lieu
 * de garder un liseré violet.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'tiles', 'scribs');
const sheet = process.argv[2];
if (!sheet) { console.error('usage : node scripts/augure-sheet.mjs <planche>'); process.exit(1); }

const { data, info } = await sharp(sheet).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
// Fond retiré : alpha d'après l'écart au magenta, couleur décontaminée (on retire la part de magenta mélangée).
const rgba = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  let a = Math.min(1, Math.max(0, 1 - (Math.min(r, b) - g) / 250));
  if (a < 0.04) a = 0;
  const un = (v, m) => (a ? Math.max(0, Math.min(255, (v - (1 - a) * m) / a)) : 0);
  rgba[i * 4] = un(r, 255); rgba[i * 4 + 1] = un(g, 0); rgba[i * 4 + 2] = un(b, 255); rgba[i * 4 + 3] = Math.round(a * 255);
}
const solid = (x, y) => rgba[(y * W + x) * 4 + 3] > 40;

// Bandes pleines le long d'un axe (lignes ou colonnes contenant au moins `min` pixels pleins), fusionnées si proches.
function bands(len, count, min, gap) {
  const out = [];
  for (let i = 0; i < len; i++) {
    if (count(i) < min) continue;
    const last = out.at(-1);
    if (last && i - last[1] <= gap) last[1] = i; else out.push([i, i]);
  }
  return out;
}
const rowCount = (y) => { let n = 0; for (let x = 0; x < W; x++) n += solid(x, y); return n; };
const rows = bands(H, rowCount, 3, 40).filter(([a, b]) => b - a > 40);
if (rows.length !== 2) { console.error(`2 rangées attendues, ${rows.length} trouvées`); process.exit(1); }

// Dans une rangée, n images : on coupe dans les colonnes vides les plus proches du quadrillage régulier.
function frames([y0, y1], n) {
  const col = (x) => { let k = 0; for (let y = y0; y <= y1; y++) k += solid(x, y); return k; };
  const filled = [];
  for (let x = 0; x < W; x++) if (col(x) > 2) filled.push(x);
  const left = filled[0], right = filled.at(-1), step = (right - left) / n;
  const cuts = [left];
  for (let i = 1; i < n; i++) {
    const target = Math.round(left + step * i);
    let best = target, bestK = Infinity;
    for (let x = Math.round(target - step * 0.3); x <= Math.round(target + step * 0.3); x++) {
      const k = col(x);
      if (k < bestK || (k === bestK && Math.abs(x - target) < Math.abs(best - target))) { best = x; bestK = k; }
    }
    cuts.push(best);
  }
  cuts.push(right + 1);
  // Boîte serrée de chaque image.
  return cuts.slice(0, -1).map((x0, i) => {
    const x1 = cuts[i + 1] - 1;
    let bx0 = x1, bx1 = x0, by0 = y1, by1 = y0;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (solid(x, y)) {
      if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y;
    }
    return { x0: bx0, x1: bx1, y0: by0, y1: by1, cx: (x0 + x1) / 2, from: x0, to: x1 };
  });
}

const PAD = 6;
async function strip(boxes, name) {
  // Même case pour toutes : la plus grande largeur et hauteur ; chaque image centrée sur sa colonne de la planche, calée
  // en haut sur le haut de sa rangée, pour que l'oiseau ne saute pas d'une image à l'autre.
  const top = Math.min(...boxes.map((b) => b.y0)), bottom = Math.max(...boxes.map((b) => b.y1));
  const halfW = Math.max(...boxes.map((b) => Math.max(b.cx - b.x0, b.x1 - b.cx))) + PAD;
  const cw = Math.ceil(halfW * 2), ch = bottom - top + 1 + PAD * 2;
  const cells = boxes.map((b) => {
    const buf = Buffer.alloc(cw * ch * 4);
    const ox = Math.round(b.cx - halfW);
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const sx = ox + x, sy = top - PAD + y;
      if (sx < b.from || sx > b.to || sy < 0 || sy >= H) continue; // seulement la colonne de cette image
      rgba.copy(buf, (y * cw + x) * 4, (sy * W + sx) * 4, (sy * W + sx) * 4 + 4);
    }
    return buf;
  });
  const out = Buffer.alloc(cw * boxes.length * ch * 4);
  cells.forEach((buf, i) => { for (let y = 0; y < ch; y++) buf.copy(out, (y * cw * boxes.length + i * cw) * 4, y * cw * 4, (y + 1) * cw * 4); });
  await sharp(out, { raw: { width: cw * boxes.length, height: ch, channels: 4 } }).webp({ quality: 88, alphaQuality: 100 }).toFile(join(OUT, `${name}.webp`));
  return { frames: boxes.length, w: cw, h: ch, cells };
}

mkdirSync(OUT, { recursive: true });
const vol = await strip(frames(rows[0], 8), 'augure-vol');
const cri = await strip(frames(rows[1], 4), 'augure-cri');
// Annonce : la troisième image du cri (l'apogée, ailes levées et glyphes autour).
await sharp(cri.cells[2], { raw: { width: cri.w, height: cri.h, channels: 4 } }).webp({ quality: 90, alphaQuality: 100 }).toFile(join(OUT, 'augure-annonce.webp'));
// Les autres clés (le rouleau, mesuré à la main) sont gardées.
const prev = existsSync(join(OUT, 'augure-anim.json')) ? JSON.parse(readFileSync(join(OUT, 'augure-anim.json'), 'utf8')) : {};
const meta = { ...prev, vol: { frames: vol.frames, w: vol.w, h: vol.h }, cri: { frames: cri.frames, w: cri.w, h: cri.h } };
writeFileSync(join(OUT, 'augure-anim.json'), `${JSON.stringify(meta, null, 1)}\n`);
console.log('augure :', JSON.stringify(meta));
