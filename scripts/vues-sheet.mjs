/**
 * Découpe la planche des vues d'un décor (docs/prompts-vues.md, « Décors en 4 vues ») : version Node (sharp) de
 * scripts/vues-sheet.py, sans Pillow ni scipy.
 *
 *     node scripts/vues-sheet.mjs <planche> <arène> <image> [--face] [--colonnes=4]
 *     ex. node scripts/vues-sheet.mjs chene-hiver.png elfe chene-hiver --face
 *
 * La planche, sur fond magenta, a 4 colonnes : 1) le décor de face, 2) tourné d'un quart de tour vers la gauche de
 * l'image, 3) de dos, 4) tourné vers la droite. Écrit src/assets/tiles/<arène>/<image>-90.png, -180.png et -270.png,
 * détourés, à la MÊME échelle de pixels que l'image de face (<image>.png ou .webp) : la colonne 1 sert d'étalon.
 * --face : écrit aussi l'image de face (la colonne 1). Si elle existait, l'ancienne est rangée dans
 * docs/archives/decors/<arène>-<image>.<ext> et la nouvelle prend la même hauteur. Sans image de face existante,
 * --face est obligatoire, et les vues gardent la taille de la planche.
 * Le vert des gabarits (scripts/decor-gabarit.mjs : emprise #00C800, arêtes #00FF00) est retiré comme le fond.
 */
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (args.length !== 3) {
  console.error('usage : node scripts/vues-sheet.mjs <planche> <arène> <image> [--face] [--colonnes=4]');
  process.exit(1);
}
const [sheet, arena, name] = args;
const cols = Number(process.argv.find((a) => a.startsWith('--colonnes='))?.split('=')[1] ?? 4);
const withFace = process.argv.includes('--face');
const folder = join(ROOT, 'src', 'assets', 'tiles', arena);
const front = ['.png', '.webp'].map((e) => join(folder, name + e)).find(existsSync);
if (!front && !withFace) { console.error(`image de face introuvable : ${folder}/${name}.png (ajouter --face)`); process.exit(1); }

/**
 * Fond magenta retiré, et le vert vif des gabarits : RGBA. La couleur du fond est mesurée dans les coins. Chaque pixel
 * est vu comme un mélange du dessin et du fond : sa part de fond (l'excès de rouge et de bleu sur le vert) devient de
 * la transparence, et elle est retirée de sa couleur. Les pixels entre deux branches, à moitié roses, ne laissent
 * donc pas de liseré violet.
 */
function unmagenta({ data, info }) {
  const { width: W, height: H, channels: C } = info;
  const at = (x, y) => [0, 1, 2].map((c) => data[(y * W + x) * C + c]);
  const corners = [at(2, 2), at(W - 3, 2), at(2, H - 3), at(W - 3, H - 3)];
  const bg = [0, 1, 2].map((c) => corners.reduce((s, p) => s + p[c], 0) / 4);
  const bgE = Math.min(bg[0], bg[2]) - bg[1];
  // Excès de magenta : jusqu'à LO, le pixel est opaque (fleurs roses, reflets) ; à partir de HI, c'est le fond.
  const LO = 0.22 * bgE, HI = 0.9 * bgE;
  const out = Buffer.alloc(W * H * 4);
  for (let p = 0; p < W * H; p++) {
    const r = data[p * C], g = data[p * C + 1], b = data[p * C + 2];
    const e = Math.min(r, b) - g;
    let a = e <= LO ? 1 : e >= HI ? 0 : 1 - (e - LO) / (HI - LO);
    if (g > 170 && r < 90 && b < 90 && g - Math.max(r, b) > 120) a = 0;
    const px = [r, g, b];
    for (let c = 0; c < 3; c++) {
      // Couleur du dessin seul : pixel = a·dessin + (1 − a)·fond.
      const v = a > 0.02 ? (px[c] - (1 - a) * bg[c]) / a : px[c];
      out[p * 4 + c] = Math.max(0, Math.min(255, Math.round(v)));
    }
    // Reste de violet sur un bord à demi transparent : ramené vers le gris du pixel.
    if (a < 1) {
      const o = p * 4, ex = Math.min(out[o], out[o + 2]) - out[o + 1];
      if (ex > 0) { out[o] -= ex * (1 - a); out[o + 2] -= ex * (1 - a); }
    }
    out[p * 4 + 3] = Math.round(a * 255);
  }
  return { data: out, W, H };
}

/** Colonne [x0, x1) recadrée au plus près, sans les éclats isolés (moins de 2 % du plus grand morceau). */
function tight({ data, W, H }, x0, x1) {
  const w = x1 - x0, lab = new Int32Array(w * H), sizes = [0];
  const on = (x, y) => data[(y * W + x0 + x) * 4 + 3] > 128;
  for (let s = 0; s < w * H; s++) {
    if (lab[s] || !on(s % w, Math.floor(s / w))) continue;
    const id = sizes.length, stack = [s];
    let n = 0;
    lab[s] = id;
    while (stack.length) {
      const q = stack.pop(), x = q % w, y = (q - x) / w;
      n++;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= H) continue;
        const t = ny * w + nx;
        if (!lab[t] && on(nx, ny)) { lab[t] = id; stack.push(t); }
      }
    }
    sizes.push(n);
  }
  if (sizes.length === 1) return null;
  const max = Math.max(...sizes), keep = sizes.map((n) => n > max * 0.02);
  let ax = w, ay = H, bx = -1, by = -1;
  for (let s = 0; s < w * H; s++) {
    if (!keep[lab[s]] || !lab[s]) continue;
    const x = s % w, y = (s - x) / w;
    ax = Math.min(ax, x); bx = Math.max(bx, x); ay = Math.min(ay, y); by = Math.max(by, y);
  }
  const cw = bx - ax + 1, ch = by - ay + 1, out = Buffer.alloc(cw * ch * 4);
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
    const s = (ay + y) * w + ax + x, o = (y * cw + x) * 4, i = ((ay + y) * W + x0 + ax + x) * 4;
    if (!keep[lab[s]] && data[i + 3] > 128) continue; // éclat isolé : transparent
    data.copy(out, o, i, i + 4);
  }
  return { data: out, w: cw, h: ch };
}

const raw = await sharp(sheet).raw().toBuffer({ resolveWithObject: true });
const S = unmagenta(raw);
const views = Array.from({ length: cols }, (_, i) => tight(S, Math.round((i * S.W) / cols), Math.round(((i + 1) * S.W) / cols)));
if (!views[0]) { console.error('colonne 1 (face) vide'); process.exit(1); }
const refH = front ? (await sharp(front).trim().metadata()).height : views[0].h;
const k = refH / views[0].h;
const save = async (v, out) => {
  const w = Math.max(1, Math.round(v.w * k)), h = Math.max(1, Math.round(v.h * k));
  await sharp(v.data, { raw: { width: v.w, height: v.h, channels: 4 } }).resize(w, h, { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(out);
  console.log(`${out} : ${w}×${h} (échelle ×${k.toFixed(2)})`);
};
mkdirSync(folder, { recursive: true });
if (withFace) {
  if (front) {
    const arch = join(ROOT, 'docs', 'archives', 'decors');
    mkdirSync(arch, { recursive: true });
    // Sans écraser une archive du même nom : -v2, -v3…
    const ext = front.slice(front.lastIndexOf('.')), stem = `${arena}-${basename(front, ext)}`;
    let dest = join(arch, stem + ext), n = 2;
    while (existsSync(dest)) dest = join(arch, `${stem}-v${n++}${ext}`);
    copyFileSync(front, dest);
  }
  await save(views[0], front?.endsWith('.png') ? front : join(folder, `${name}.png`));
}
for (const [i, angle] of [90, 180, 270].entries()) {
  const v = views[i + 1];
  if (!v) { console.log(`${angle} : colonne vide, sautée`); continue; }
  await save(v, join(folder, `${name}-${angle}.png`));
}
