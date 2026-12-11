/**
 * Remplace la porte d'un portail en gardant son tourbillon animé (docs/prompts-arenes.md) : version Node (sharp) de
 * scripts/portail-remplace.py, sans Pillow ni scipy.
 *
 *     node scripts/portail-remplace.mjs <nouvelle porte> <arène> [--saison=ete] [--vue=90] [--hauteur=460]
 *     ex. node scripts/portail-remplace.mjs portail-hiver.png elfe --saison=hiver
 *
 * La nouvelle porte est peinte sur fond magenta, son ouverture vide (magenta). Le script reprend les 5 images × 2
 * couleurs du tourbillon dans l'ouverture du portail actuel de l'arène (src/assets/tiles/<arène>/portail.png, cadre
 * `hole` de son entrée dans tiles/portails.json), les recale dans l'ouverture de la nouvelle porte, et écrit
 * portail.png (ou portail-<saison>.png) et son entrée `<arène>` (ou `<arène>-<saison>`) dans portails.json :
 * { frames, w, h, ax, ay, hole, plate }. Le fichier remplacé est rangé dans docs/archives/portails/.
 * Pour changer toutes les saisons, faire d'abord les saisons puis le printemps : le tourbillon est pris dans
 * portail.png.
 * --vue=90|180|270 : la porte vue sous un autre angle (de côté, de dos) : écrit portail[-<saison>]-<angle>.png et
 * l'entrée `<arène>[-<saison>]-<angle>`, que le jeu prend quand la vue est tournée.
 * --hauteur : hauteur de la porte dans la planche, en pixels (460 par défaut, comme les portails actuels).
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TILES = join(ROOT, 'src', 'assets', 'tiles');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const opt = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
if (args.length !== 2) { console.error('usage : node scripts/portail-remplace.mjs <porte> <arène> [--saison=ete] [--vue=90] [--hauteur=460]'); process.exit(1); }
const [gatePath, arena] = args;
const season = opt('saison'), view = opt('vue'), H_OUT = Number(opt('hauteur') ?? 460);
const suffix = `${season ? `-${season}` : ''}${view ? `-${view}` : ''}`;
const name = `portail${suffix}`, key = `${arena}${suffix}`;
const metaPath = join(TILES, 'portails.json');
const metas = JSON.parse(readFileSync(metaPath, 'utf8'));
const srcMeta = metas[arena], srcPath = join(TILES, arena, 'portail.png');

// 1) Porte : fond magenta retiré (aussi dans l'ouverture), bords décontaminés, recadrée puis mise à la hauteur voulue.
const raw = await sharp(gatePath).removeAlpha().raw().toBuffer({ resolveWithObject: true });
{
  const { width: W, height: H } = raw.info, d = raw.data;
  const rgba = Buffer.alloc(W * H * 4);
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let p = 0; p < W * H; p++) {
    const r = d[p * 3], g = d[p * 3 + 1], b = d[p * 3 + 2];
    let a = Math.min(1, Math.max(0, 1 - (Math.min(r, b) - g) / 250));
    if (a < 0.08) a = 0;
    const MAG = [255, 0, 255], px = [r, g, b];
    for (let c = 0; c < 3; c++) rgba[p * 4 + c] = Math.max(0, Math.min(255, Math.round((px[c] - (1 - a) * MAG[c]) / Math.max(a, 1e-3))));
    rgba[p * 4 + 3] = Math.round(a * 255);
    if (a > 0.5) { const x = p % W, y = (p - x) / W; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  raw.rgba = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .resize({ height: H_OUT, kernel: 'lanczos3' }).raw().toBuffer({ resolveWithObject: true });
}
const gate = raw.rgba.data, w = raw.rgba.info.width, h = raw.rgba.info.height;
const solid = new Uint8Array(w * h);
for (let p = 0; p < w * h; p++) solid[p] = gate[p * 4 + 3] > 128 ? 1 : 0;

// 2) Socle : sa largeur (la rangée la plus large du quart bas de l'image) et son point le plus bas. Vu en
// isométrique, un socle rond est une ellipse deux fois plus large que haute : son centre est à un quart de sa largeur
// au-dessus de son point le plus bas. C'est le point d'ancrage, posé au centre de la case : le même d'une vue à
// l'autre, même si des vignes ou de la neige débordent sur les côtés.
const span = (y) => { let a = -1, b = -1; for (let x = 0; x < w; x++) if (solid[y * w + x]) { if (a < 0) a = x; b = x; } return a < 0 ? [0, -1] : [a, b]; };
let wmax = 0, bot = 0, top = h - 1;
for (let y = Math.floor(h * 0.75); y < h; y++) { const [a, b] = span(y); if (b - a > wmax) { wmax = b - a; top = y; } if (b >= a) bot = y; }
const ay = Math.round(bot - wmax / 4);
const [rowA, rowB] = span(ay), ax = (rowA + rowB) / 2;

// 3) Ouverture : le vide enfermé par la porte (fermé en bas au niveau du socle), le plus grand, élargi de 2 px.
const closed = solid.slice();
for (let p = Math.min(ay, top) * w; p < w * h; p++) closed[p] = 1;
const outside = new Uint8Array(w * h), stack = [];
for (let x = 0; x < w; x++) for (const y of [0, h - 1]) if (!closed[y * w + x]) stack.push(y * w + x);
for (let y = 0; y < h; y++) for (const x of [0, w - 1]) if (!closed[y * w + x]) stack.push(y * w + x);
while (stack.length) {
  const p = stack.pop();
  if (outside[p] || closed[p]) continue;
  outside[p] = 1;
  const x = p % w, y = (p - x) / w;
  if (x > 0) stack.push(p - 1); if (x < w - 1) stack.push(p + 1); if (y > 0) stack.push(p - w); if (y < h - 1) stack.push(p + w);
}
const lab = new Int32Array(w * h), sizes = [0];
for (let s = 0; s < w * h; s++) {
  if (closed[s] || outside[s] || lab[s]) continue;
  const id = sizes.length, st = [s];
  let n = 0;
  lab[s] = id;
  while (st.length) {
    const p = st.pop(), x = p % w, y = (p - x) / w;
    n++;
    for (const q of [x > 0 && p - 1, x < w - 1 && p + 1, y > 0 && p - w, y < h - 1 && p + w]) {
      if (q !== false && !closed[q] && !outside[q] && !lab[q]) { lab[q] = id; st.push(q); }
    }
  }
  sizes.push(n);
}
if (sizes.length === 1) { console.error("Pas d'ouverture fermée dans la porte : vérifier que l'arche est vide (magenta) et fermée en haut."); process.exit(1); }
const big = sizes.indexOf(Math.max(...sizes.slice(1)));
let hole = new Uint8Array(w * h);
for (let p = 0; p < w * h; p++) hole[p] = lab[p] === big ? 1 : 0;
for (let it = 0; it < 2; it++) {
  const next = hole.slice();
  for (let p = 0; p < w * h; p++) if (hole[p]) { const x = p % w; if (x > 0) next[p - 1] = 1; if (x < w - 1) next[p + 1] = 1; if (p >= w) next[p - w] = 1; if (p + w < w * h) next[p + w] = 1; }
  hole = next;
}
let ox0 = w, oy0 = h, ox1 = -1, oy1 = -1;
for (let p = 0; p < w * h; p++) if (hole[p]) { const x = p % w, y = (p - x) / w; ox0 = Math.min(ox0, x); ox1 = Math.max(ox1, x); oy0 = Math.min(oy0, y); oy1 = Math.max(oy1, y); }
const ow = ox1 - ox0 + 1, oh = oy1 - oy0 + 1;

// 4) Tourbillon du portail actuel : le cadre `hole` de chaque image (5 × 2), recalé dans la nouvelle ouverture.
const { frames, w: fw, h: fh, hole: [hx0, hy0, hx1, hy1] } = srcMeta;
const sheet = Buffer.alloc(w * frames * h * 2 * 4);
const SW = w * frames;
for (let c = 0; c < 2; c++) for (let f = 0; f < frames; f++) {
  const v = await sharp(srcPath).extract({ left: f * fw + hx0, top: c * fh + hy0, width: hx1 - hx0, height: hy1 - hy0 })
    .resize(ow, oh, { fit: 'fill', kernel: 'lanczos3' }).raw().ensureAlpha().toBuffer();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = y * w + x, o = ((c * h + y) * SW + f * w + x) * 4;
    let r = 0, g = 0, b = 0, a = 0;
    if (hole[p] && x >= ox0 && x <= ox1 && y >= oy0 && y <= oy1) {
      const i = ((y - oy0) * ow + (x - ox0)) * 4;
      r = v[i]; g = v[i + 1]; b = v[i + 2]; a = v[i + 3] / 255;
    }
    // La porte par-dessus le tourbillon.
    const ga = gate[p * 4 + 3] / 255, oa = ga + a * (1 - ga);
    const mix = (gc, vc) => (oa ? Math.round((gc * ga + vc * a * (1 - ga)) / oa) : 0);
    sheet[o] = mix(gate[p * 4], r); sheet[o + 1] = mix(gate[p * 4 + 1], g); sheet[o + 2] = mix(gate[p * 4 + 2], b);
    sheet[o + 3] = Math.round(oa * 255);
  }
}

// 5) Archive du fichier remplacé, puis écriture.
const out = join(TILES, arena, `${name}.png`);
if (existsSync(out)) {
  const arch = join(ROOT, 'docs', 'archives', 'portails');
  mkdirSync(arch, { recursive: true });
  let dest = join(arch, `${arena}-${name}.png`), n = 2;
  while (existsSync(dest)) dest = join(arch, `${arena}-${name}-v${n++}.png`);
  copyFileSync(out, dest);
  console.log(`ancien : ${dest}`);
}
await sharp(sheet, { raw: { width: SW, height: h * 2, channels: 4 } }).png({ compressionLevel: 9 }).toFile(out);
metas[key] = {
  frames, w, h, ax: Math.round(ax * 10) / 10, ay, hole: [ox0, oy0, ox1, oy1],
  plate: { cx: Math.round((ax / w) * 1e4) / 1e4, cy: Math.round((ay / h) * 1e4) / 1e4, w: Math.round(((rowB - rowA) / w) * 1e4) / 1e4 },
  // Agrandissement réglé à la main (le jeu multiplie la taille du portail) : gardé d'une porte à la suivante.
  ...(metas[key]?.scale ? { scale: metas[key].scale } : {}),
};
writeFileSync(metaPath, JSON.stringify(metas, null, 1));
console.log(key, JSON.stringify(metas[key]));
